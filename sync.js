// Sincronización con Supabase (sin dependencias, solo fetch).
// La clave publicable es pública por diseño: la seguridad la da RLS (cada usuario solo ve sus filas).
const SB_URL = 'https://sfwfbycfptdpqasgjtyq.supabase.co';
const SB_KEY = 'sb_publishable_W8cP1LhVHXlP3GTYzDSrGA_Wc2d6DJ3';

const Sync = {
  status: 'idle', // idle | syncing | ok | offline | error
  lastError: '',

  loggedIn() { return !!(state.auth && state.auth.refresh_token); },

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
      expires_at: Date.now() + (d.expires_in || 3600) * 1000, email: d.user?.email || state.auth?.email,
    };
    save();
  },
  async signIn(email, password) {
    this.setSession(await this.authCall('token?grant_type=password', { email, password }));
    // Sube todo lo que ya estaba en el teléfono
    state.workouts.forEach(w => this.queue('upsert', w.id));
    await this.run();
  },
  async signUp(email, password) {
    const d = await this.authCall('signup', { email, password });
    if (d.access_token) { this.setSession(d); await this.run(); return 'ok'; }
    return 'confirm'; // requiere confirmar email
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
      id: w.id, name: w.name || null, exercises: w.exercises, source: w.source || 'app', routine: w.routine || null, block: w.block || null,
      started_at: new Date(w.start).toISOString(), ended_at: w.end ? new Date(w.end).toISOString() : null,
      updated_at: new Date().toISOString(),
    };
  },
  fromRow(r) {
    return { id: r.id, name: r.name || '', start: Date.parse(r.started_at), end: r.ended_at ? Date.parse(r.ended_at) : null,
      exercises: r.exercises, source: r.source, routine: r.routine, block: r.block };
  },

  async run() {
    if (!this.loggedIn() || this.status === 'syncing') return;
    if (!navigator.onLine) { this.set('offline'); return; }
    this.set('syncing');
    try {
      // 1) Subir cambios pendientes
      while ((state.pending || []).length) {
        const p = state.pending[0];
        if (p.op === 'upsert') {
          const w = state.workouts.find(x => x.id === p.id);
          if (w) await this.rest('POST', 'workouts?on_conflict=id', this.toRow(w));
        } else if (p.op === 'delete') {
          await this.rest('DELETE', `workouts?id=eq.${encodeURIComponent(p.id)}`);
        }
        state.pending.shift(); save();
      }
      // 2) Bajar todo (la nube manda)
      const rows = await this.rest('GET', 'workouts?select=*&source=eq.app&order=started_at.asc');
      state.workouts = rows.map(r => this.fromRow(r));
      save();
      this.set('ok');
    } catch (e) {
      this.lastError = e.message;
      this.set(navigator.onLine ? 'error' : 'offline');
    }
  },
  set(s) { this.status = s; if (typeof onSyncStatus === 'function') onSyncStatus(); },
};

window.addEventListener('online', () => Sync.run());
