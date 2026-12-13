// Sincronización con Supabase (sin dependencias, solo fetch).
// La clave publicable es pública por diseño: la seguridad la da RLS (cada usuario solo ve sus filas).
// Proyecto nuevo (13 dic 2026): el anterior quedó en una cuenta a la que ya no hay acceso.
const SB_URL = 'https://jqfbmkwsenjcgkaciuql.supabase.co';
const SB_KEY = 'sb_publishable_Iurzj-JK-Nl6nRO5fJACAw_97HRtcun';

// Copia local de desarrollo (localhost, 127.0.0.1, ::1, *.localhost): nunca sincroniza con la cuenta real.
// Así una copia vieja abierta para probar no puede pisar entrenamientos (incidente del 12 dic 2026).
const LOCAL_COPY = /^(localhost|127\.0\.0\.1|\[::1\]|.+\.localhost)$/.test(location.hostname);

const Sync = {
  status: 'idle', // idle | syncing | ok | offline | error
  lastError: '',

  // Una sesión de otro proyecto (el anterior) no vale: se pide entrar de nuevo, sin tocar los datos del teléfono.
  loggedIn() { return !!(state.auth && state.auth.refresh_token && state.auth.url === SB_URL); },

  async authCall(path, body) {
    const res = await fetch(`${SB_URL}/auth/v1/${path}`, {
      method: 'POST',
      headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.msg || data.error_description || data.message || `Error ${res.status}`);
    return data;
  },
  setSession(d) {
    state.auth = {
      access_token: d.access_token, refresh_token: d.refresh_token,
      expires_at: Date.now() + (d.expires_in || 3600) * 1000, email: d.user?.email || state.auth?.email, url: SB_URL,
    };
    save();
  },
  async signIn(email, password) {
    if (LOCAL_COPY) throw new Error('En una copia local no se puede iniciar sesión.');
    this.setSession(await this.authCall('token?grant_type=password', { email, password }));
    this.uploadAll();
    await this.run();
  },
  async signUp(email, password) {
    if (LOCAL_COPY) throw new Error('En una copia local no se puede crear cuenta.');
    const d = await this.authCall('signup', { email, password });
    if (d.access_token) { this.setSession(d); this.uploadAll(); await this.run(); return 'ok'; }
    return 'confirm'; // requiere confirmar email
  },
  // Sube todo lo que ya estaba en el teléfono (y el plan), para que una cuenta nueva o vacía no lo borre al bajar.
  uploadAll() {
    state.workouts.forEach(w => this.queue('upsert', w.id));
    if (state.active) this.queue('upsert', state.active.id);
    state.programSaved = null; save();
  },
  signOut() { state.auth = null; save(); },

  async token() {
    if (Date.now() > state.auth.expires_at - 60000) {
      this.setSession(await this.authCall('token?grant_type=refresh_token', { refresh_token: state.auth.refresh_token }));
    }
    return state.auth.access_token;
  },
  async rest(method, path, body) {
    const res = await fetch(`${SB_URL}/rest/v1/${path}`, {
      method,
      headers: {
        apikey: SB_KEY, Authorization: `Bearer ${await this.token()}`, 'Content-Type': 'application/json',
        Prefer: method === 'POST' ? 'resolution=merge-duplicates,return=minimal' : 'return=minimal',
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!res.ok) throw new Error((await res.text()) || `Error ${res.status}`);
    return method === 'GET' ? res.json() : null;
  },

  queue(op, id) {
    state.pending = (state.pending || []).filter(p => p.id !== id);
    state.pending.push({ op, id });
    save();
  },
  toRow(w) {
    return {
      id: w.id, name: w.name || null, exercises: w.exercises, source: w.source || 'app', in_progress: !!(state.active && state.active.id === w.id), routine: w.routine || null, block: w.block || null, plan: w.plan || null,
      started_at: new Date(w.start).toISOString(), ended_at: w.end ? new Date(w.end).toISOString() : null,
      updated_at: new Date().toISOString(),
    };
  },
  fromRow(r) {
    return { id: r.id, name: r.name || '', start: Date.parse(r.started_at), end: r.ended_at ? Date.parse(r.ended_at) : null,
      exercises: r.exercises, source: r.source, routine: r.routine, block: r.block, plan: r.plan || null };
  },

  async run() {
    if (LOCAL_COPY) { if (this.loggedIn()) this.set('local'); return; }
    if (!this.loggedIn() || this.status === 'syncing') return;
    if (!navigator.onLine) { this.set('offline'); return; }
    this.set('syncing');
    try {
      // 1) Subir cambios pendientes
      while ((state.pending || []).length) {
        const p = state.pending[0];
        if (p.op === 'upsert') {
          const w = (state.active && state.active.id === p.id) ? state.active : state.workouts.find(x => x.id === p.id);
          if (w) await this.rest('POST', 'workouts?on_conflict=id', this.toRow(w));
        } else if (p.op === 'delete') {
          await this.rest('DELETE', `workouts?id=eq.${encodeURIComponent(p.id)}`);
        }
        state.pending.shift(); save();
      }
      // 1b) Plan completo del bloque: se sube cuando cambia
      const prog = programSnapshot(), progJson = JSON.stringify(prog);
      if (state.programSaved !== progJson) {
        try {   // si falla, no bloquea la sincronización de entrenamientos; se reintenta en la próxima
          await this.rest('POST', 'programs?on_conflict=user_id,id', { id: prog.block, name: 'PPL · bloque 1', definition: prog, updated_at: new Date().toISOString() });
          state.programSaved = progJson; save();
        } catch (e) { this.lastError = 'plan: ' + e.message; }
      }
      // 2) Bajar todo (la nube manda)
      const rows = await this.rest('GET', 'workouts?select=*&source=in.(app,fitbod)&order=started_at.asc');
      // Lo que cambió en el teléfono mientras se descargaba no se pisa: sigue pendiente y manda lo local.
      const pend = new Set((state.pending || []).map(p => p.id));
      const localKeep = state.workouts.filter(w => pend.has(w.id));
      // Si el entrenamiento en curso de este teléfono ya figura terminado en la nube (se terminó en otro lado),
      // se suelta: la versión terminada manda y este teléfono deja de intentar subir su copia vieja.
      let dropped = false;
      if (state.active && rows.some(r => r.id === state.active.id && r.ended_at && !r.in_progress)) { state.active = null; dropped = true; }
      const activeId = state.active && state.active.id;
      state.workouts = rows.filter(r => !r.in_progress && !pend.has(r.id) && r.id !== activeId).map(r => this.fromRow(r))
        .concat(localKeep).sort((a, b) => a.start - b.start);
      // Recuperación: si el teléfono no tiene entrenamiento en curso pero la nube sí tiene un borrador, se restaura.
      const draft = rows.filter(r => r.in_progress && !pend.has(r.id)).pop();
      let restored = false;
      const emptyDraft = draft && !(draft.exercises || []).length && draft.id !== activeId;
      if (emptyDraft) this.queue('delete', draft.id);   // un borrador sin ejercicios no se restaura: se borra
      else if (!state.active && draft) { const d = this.fromRow(draft); d.end = null; state.active = d; restored = true; }
      save();
      this.set('ok');
      if ((restored || dropped) && typeof render === 'function') render();
      if ((state.pending || []).length) setTimeout(() => this.run(), 500);
    } catch (e) {
      this.lastError = e.message;
      this.set(navigator.onLine ? 'error' : 'offline');
    }
  },
  set(s) { this.status = s; if (typeof onSyncStatus === 'function') onSyncStatus(); },
};

window.addEventListener('online', () => Sync.run());
