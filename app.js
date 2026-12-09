const APP_VERSION = 'v2';
const KEY = 'gymtracker.v1';

// ---------- Estado ----------
const defaults = { workouts: [], active: null, settings: { rest: 90, unit: 'kg' }, auth: null, pending: [] };
let state = load();
function load() {
  try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch { return structuredClone(defaults); }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmtDate = ts => new Date(ts).toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' });
const fmtDur = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`; };
const e1rm = (w, r) => (w && r) ? w * (1 + r / 30) : 0; // Epley
const unit = () => state.settings.unit;

const DEFAULT_EXERCISES = [
  'Press banca', 'Press inclinado mancuernas', 'Sentadilla', 'Peso muerto', 'Peso muerto rumano',
  'Press militar', 'Dominadas', 'Remo con barra', 'Remo con mancuerna', 'Jalón al pecho',
  'Curl bíceps', 'Curl martillo', 'Extensión tríceps polea', 'Fondos', 'Elevaciones laterales',
  'Prensa', 'Zancadas', 'Extensión cuádriceps', 'Curl femoral', 'Hip thrust', 'Pantorrillas', 'Plancha'
];
function allExerciseNames() {
  const set = new Set();
  state.workouts.forEach(w => w.exercises.forEach(e => set.add(e.name)));
  DEFAULT_EXERCISES.forEach(n => set.add(n));
  return [...set];
}
function lastPerformance(name) {
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const ex = state.workouts[i].exercises.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (ex && ex.sets.some(s => s.done)) return ex.sets.filter(s => s.done);
  }
  return null;
}

// ---------- Navegación ----------
let tab = 'workout';
document.querySelectorAll('nav button').forEach(b => b.onclick = () => {
  tab = b.dataset.tab;
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('active', x === b));
  render();
Sync.run();
});
const TITLES = { workout: 'Entrenar', history: 'Historial', progress: 'Progreso', settings: 'Ajustes' };
function render() {
  $('#title').textContent = TITLES[tab];
  onSyncStatus();
  ({ workout: renderWorkout, history: renderHistory, progress: renderProgress, settings: renderSettings })[tab]();
}

// ---------- Entrenar ----------
function renderWorkout() {
  const v = $('#view');
  const w = state.active;
  if (!w) {
    const last = state.workouts[state.workouts.length - 1];
    v.innerHTML = `
      <div class="card">
        <h2>¿Listo para entrenar?</h2>
        <p class="muted">${last ? `Último: ${fmtDate(last.start)} · ${last.exercises.map(e => esc(e.name)).join(', ')}` : 'Aún no hay entrenamientos.'}</p>
        <button class="btn primary block" id="start">Empezar entrenamiento</button>
        ${last ? '<button class="btn block" id="repeat" style="margin-top:8px">Repetir el último</button>' : ''}
      </div>`;
    $('#start').onclick = () => startWorkout();
    if (last) $('#repeat').onclick = () => startWorkout(last.exercises.map(e => e.name));
    return;
  }
  v.innerHTML = `
    <div class="card row between">
      <div><h2>${esc(w.name || 'Entrenamiento')}</h2><div class="muted" id="elapsed"></div></div>
      <button class="btn primary small" id="finish">Terminar</button>
    </div>
    ${w.exercises.map((ex, i) => exerciseCard(ex, i)).join('')}
    <button class="btn block" id="add-ex">+ Agregar ejercicio</button>
    <button class="btn danger block" id="discard" style="margin-top:8px">Descartar entrenamiento</button>`;
  updateElapsed();
  $('#finish').onclick = finishWorkout;
  $('#add-ex').onclick = () => pickExercise(name => { w.exercises.push(newExercise(name)); save(); render(); });
  $('#discard').onclick = () => { if (confirm('¿Descartar este entrenamiento?')) { state.active = null; save(); render(); } };
  bindExerciseInputs();
}
function newExercise(name) {
  const prev = lastPerformance(name);
  const sets = prev ? prev.map(s => ({ w: s.w, r: s.r, done: false })) : [{ w: '', r: '', done: false }];
  return { name, sets };
}
function exerciseCard(ex, i) {
  const prev = lastPerformance(ex.name) || [];
  return `<div class="card" data-ex="${i}">
    <div class="ex-head"><h2>${esc(ex.name)}</h2>
      <button class="btn small danger" data-act="del-ex">✕</button></div>
    <table class="sets">
      <tr><th>#</th><th>Anterior</th><th>${unit()}</th><th>Reps</th><th></th></tr>
      ${ex.sets.map((s, j) => `<tr class="${s.done ? 'done' : ''}" data-set="${j}">
        <td class="n">${j + 1}</td>
        <td class="prev">${prev[j] ? `${prev[j].w}×${prev[j].r}` : '—'}</td>
        <td><input inputmode="decimal" data-f="w" value="${esc(s.w)}" placeholder="0"></td>
        <td><input inputmode="numeric" data-f="r" value="${esc(s.r)}" placeholder="0"></td>
        <td><button class="check" data-act="done">✓</button></td></tr>`).join('')}
    </table>
    <div class="row" style="margin-top:8px">
      <button class="btn small" data-act="add-set">+ Serie</button>
      <button class="btn small" data-act="del-set">− Serie</button>
    </div></div>`;
}
function bindExerciseInputs() {
  const w = state.active;
  document.querySelectorAll('[data-ex]').forEach(card => {
    const ex = w.exercises[+card.dataset.ex];
    card.querySelectorAll('input').forEach(inp => {
      inp.oninput = () => {
        const s = ex.sets[+inp.closest('tr').dataset.set];
        s[inp.dataset.f] = inp.value === '' ? '' : Number(inp.value.replace(',', '.'));
        save();
      };
    });
    card.querySelectorAll('[data-act]').forEach(btn => btn.onclick = () => {
      const act = btn.dataset.act;
      if (act === 'done') {
        const s = ex.sets[+btn.closest('tr').dataset.set];
        s.done = !s.done;
        if (s.done) startTimer();
      } else if (act === 'add-set') {
        const l = ex.sets[ex.sets.length - 1];
        ex.sets.push({ w: l ? l.w : '', r: l ? l.r : '', done: false });
      } else if (act === 'del-set') {
        if (ex.sets.length > 1) ex.sets.pop();
      } else if (act === 'del-ex') {
        if (!confirm(`¿Quitar ${ex.name}?`)) return;
        w.exercises.splice(+card.dataset.ex, 1);
      }
      save(); render();
Sync.run();
    });
  });
}
function startWorkout(names = []) {
  state.active = { id: uid(), start: Date.now(), name: '', exercises: names.map(newExercise) };
  save(); render();
Sync.run();
}
function finishWorkout() {
  const w = state.active;
  w.exercises = w.exercises.map(e => ({ ...e, sets: e.sets.filter(s => s.done) })).filter(e => e.sets.length);
  if (!w.exercises.length) {
    if (confirm('No hay series completadas. ¿Descartar?')) { state.active = null; save(); render(); }
    return;
  }
  w.end = Date.now();
  state.workouts.push(w);
  state.active = null;
  stopTimer();
  save(); Sync.queue('upsert', w.id); Sync.run(); tab = 'history';
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
  render();
Sync.run();
}
function updateElapsed() {
  const el = $('#elapsed');
  if (el && state.active) el.textContent = `${fmtDur(Date.now() - state.active.start)} · ${state.active.exercises.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0)} series`;
}
setInterval(updateElapsed, 30000);

function pickExercise(cb) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg';
  bg.innerHTML = `<div class="modal"><input id="ex-q" placeholder="Buscar o crear ejercicio…" autocomplete="off"><div class="suggest" id="ex-list"></div></div>`;
  document.body.appendChild(bg);
  const q = $('#ex-q', bg), list = $('#ex-list', bg);
  const close = () => bg.remove();
  bg.onclick = e => { if (e.target === bg) close(); };
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    const names = allExerciseNames().filter(n => n.toLowerCase().includes(t));
    const exact = names.some(n => n.toLowerCase() === t);
    list.innerHTML = (t && !exact ? `<button data-n="${esc(q.value.trim())}">➕ Crear "${esc(q.value.trim())}"</button>` : '') +
      names.map(n => `<button data-n="${esc(n)}">${esc(n)}</button>`).join('');
    list.querySelectorAll('button').forEach(b => b.onclick = () => { close(); cb(b.dataset.n); });
  };
  q.oninput = draw; draw(); q.focus();
}

// ---------- Timer de descanso ----------
let timerEnd = 0, timerInt = null;
function startTimer() {
  timerEnd = Date.now() + state.settings.rest * 1000;
  $('#timer').classList.remove('hidden', 'over');
  clearInterval(timerInt); timerInt = setInterval(tickTimer, 250); tickTimer();
}
function tickTimer() {
  const left = Math.round((timerEnd - Date.now()) / 1000);
  const a = Math.abs(left);
  $('#timer-time').textContent = `${left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
  if (left <= 0 && !$('#timer').classList.contains('over')) {
    $('#timer').classList.add('over');
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
}
function stopTimer() { clearInterval(timerInt); $('#timer').classList.add('hidden'); }
$('#timer-plus').onclick = () => { timerEnd += 15000; $('#timer').classList.remove('over'); tickTimer(); };
$('#timer-minus').onclick = () => { timerEnd -= 15000; tickTimer(); };
$('#timer-stop').onclick = stopTimer;

// ---------- Historial ----------
function renderHistory() {
  const v = $('#view');
  if (!state.workouts.length) { v.innerHTML = '<div class="card muted">Todavía no hay entrenamientos guardados.</div>'; return; }
  v.innerHTML = [...state.workouts].reverse().map(w => {
    const vol = w.exercises.reduce((a, e) => a + e.sets.reduce((b, s) => b + (s.w || 0) * (s.r || 0), 0), 0);
    return `<div class="card">
      <div class="row between"><h2>${fmtDate(w.start)}</h2>
        <button class="btn small danger" data-del="${w.id}">Borrar</button></div>
      <div class="muted">${w.end ? fmtDur(w.end - w.start) + ' · ' : ''}${Math.round(vol).toLocaleString('es')} ${unit()} volumen</div>
      ${w.exercises.map(e => `<div style="margin-top:8px"><b>${esc(e.name)}</b><br>${e.sets.map(s => `<span class="pill">${s.w}${unit()} × ${s.r}</span>`).join('')}</div>`).join('')}
    </div>`;
  }).join('');
  v.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (!confirm('¿Borrar este entrenamiento?')) return;
    state.workouts = state.workouts.filter(w => w.id !== b.dataset.del); save();
    Sync.queue('delete', b.dataset.del); Sync.run(); render();
Sync.run();
  });
}

// ---------- Progreso ----------
let progressEx = null;
function renderProgress() {
  const v = $('#view');
  const names = [...new Set(state.workouts.flatMap(w => w.exercises.map(e => e.name)))];
  if (!names.length) { v.innerHTML = '<div class="card muted">Registra entrenamientos para ver tu progreso.</div>'; return; }
  if (!names.includes(progressEx)) progressEx = names[0];
  const pts = state.workouts.map(w => {
    const ex = w.exercises.find(e => e.name === progressEx);
    if (!ex) return null;
    const best = Math.max(...ex.sets.map(s => e1rm(s.w, s.r)));
    const top = Math.max(...ex.sets.map(s => s.w || 0));
    return { t: w.start, best, top };
  }).filter(Boolean);
  const pr = Math.max(...pts.map(p => p.best));
  const topW = Math.max(...pts.map(p => p.top));
  v.innerHTML = `
    <select id="ex-sel">${names.map(n => `<option ${n === progressEx ? 'selected' : ''}>${esc(n)}</option>`).join('')}</select>
    <div class="row" style="margin-top:12px">
      <div class="card" style="flex:1"><div class="muted">1RM estimado</div><div class="stat">${Math.round(pr)} ${unit()}</div></div>
      <div class="card" style="flex:1"><div class="muted">Peso máximo</div><div class="stat">${topW} ${unit()}</div></div>
    </div>
    <div class="card"><div class="muted">1RM estimado por sesión</div>${chart(pts)}</div>
    <div class="card">${[...pts].reverse().map(p => `<div class="list-item"><span>${fmtDate(p.t)}</span><span>${Math.round(p.best)} ${unit()}</span></div>`).join('')}</div>`;
  $('#ex-sel').onchange = e => { progressEx = e.target.value; render(); };
}
function chart(pts) {
  if (pts.length < 2) return '<p class="muted">Necesitas al menos 2 sesiones para el gráfico.</p>';
  const W = 320, H = 150, P = 10;
  const ys = pts.map(p => p.best), min = Math.min(...ys), max = Math.max(...ys), span = max - min || 1;
  const xy = pts.map((p, i) => [P + i * (W - 2 * P) / (pts.length - 1), H - P - (p.best - min) / span * (H - 2 * P)]);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline fill="none" stroke="#4ade80" stroke-width="2.5" points="${xy.map(p => p.join(',')).join(' ')}"/>
    ${xy.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#4ade80"/>`).join('')}</svg>`;
}

// ---------- Ajustes ----------
function renderSettings() {
  const v = $('#view');
  v.innerHTML = `
    <div class="card">
      <label class="muted">Descanso entre series (segundos)</label>
      <input id="rest" inputmode="numeric" value="${state.settings.rest}">
      <label class="muted" style="display:block;margin-top:12px">Unidad</label>
      <select id="unit"><option ${unit() === 'kg' ? 'selected' : ''}>kg</option><option ${unit() === 'lb' ? 'selected' : ''}>lb</option></select>
    </div>
    ${accountCard()}
    <div class="card">
      <h2>Respaldo manual</h2>
      <p class="muted">Exporta o importa un JSON (opcional, la nube ya respalda).</p>
      <button class="btn block" id="export">Exportar JSON</button>
      <button class="btn block" id="import" style="margin-top:8px">Importar JSON</button>
      <input type="file" id="file" accept="application/json" class="hidden">
    </div>
    <div class="card muted">Versión ${APP_VERSION} · ${state.workouts.length} entrenamientos</div>`;
  bindAccount();
  $('#rest').onchange = e => { state.settings.rest = Math.max(5, +e.target.value || 90); save(); };
  $('#unit').onchange = e => { state.settings.unit = e.target.value; save(); };
  $('#export').onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `gym-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  };
  $('#import').onclick = () => $('#file').click();
  $('#file').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      if (!Array.isArray(data.workouts)) throw new Error();
      if (!confirm(`Importar ${data.workouts.length} entrenamientos? Reemplaza los actuales.`)) return;
      state = Object.assign({}, defaults, data, { auth: state.auth, pending: state.pending }); save();
      state.workouts.forEach(w => Sync.queue('upsert', w.id)); Sync.run(); render();
Sync.run();
    } catch { alert('Archivo inválido'); }
  };
}

// ---------- Cuenta / sincronización ----------
function accountCard() {
  if (Sync.loggedIn()) return `<div class="card">
      <h2>Cuenta</h2>
      <p class="muted">Conectado como ${esc(state.auth.email)}. Tus entrenamientos se guardan en la nube.</p>
      <div class="row"><button class="btn" id="sync-now">Sincronizar ahora</button>
      <button class="btn danger" id="logout">Cerrar sesión</button></div>
      ${Sync.lastError && Sync.status === 'error' ? `<p class="muted" style="color:var(--danger)">${esc(Sync.lastError)}</p>` : ''}
    </div>`;
  return `<div class="card">
      <h2>Cuenta</h2>
      <p class="muted">Inicia sesión para guardar tus entrenamientos en la nube.</p>
      <input id="email" type="email" autocomplete="username" placeholder="Email">
      <input id="pass" type="password" autocomplete="current-password" placeholder="Contraseña" style="margin-top:8px">
      <div class="row" style="margin-top:8px">
        <button class="btn primary" id="login" style="flex:1">Entrar</button>
        <button class="btn" id="signup" style="flex:1">Crear cuenta</button>
      </div>
      <p class="muted" id="auth-msg"></p>
    </div>`;
}
function bindAccount() {
  if (Sync.loggedIn()) {
    $('#sync-now').onclick = () => Sync.run().then(render);
    $('#logout').onclick = () => { if (confirm('¿Cerrar sesión? Los datos quedan en la nube.')) { Sync.signOut(); render(); } };
    return;
  }
  const msg = t => $('#auth-msg').textContent = t;
  const creds = () => [$('#email').value.trim(), $('#pass').value];
  $('#login').onclick = async () => {
    msg('Entrando…');
    try { await Sync.signIn(...creds()); render(); } catch (e) { msg(e.message); }
  };
  $('#signup').onclick = async () => {
    msg('Creando cuenta…');
    try {
      const r = await Sync.signUp(...creds());
      if (r === 'confirm') msg('Revisa tu email y confirma la cuenta; después toca "Entrar".'); else render();
Sync.run();
    } catch (e) { msg(e.message); }
  };
}
const SYNC_LABEL = { idle: '', syncing: '⟳ sincronizando', ok: '☁︎ al día', offline: '⚠︎ sin conexión', error: '⚠︎ error de sync' };
function onSyncStatus() {
  const pend = (state.pending || []).length;
  $('#version').textContent = Sync.loggedIn()
    ? `${SYNC_LABEL[Sync.status] || ''}${pend && Sync.status !== 'syncing' ? ` · ${pend} pendiente${pend > 1 ? 's' : ''}` : ''} · ${APP_VERSION}`
    : `sin cuenta · ${APP_VERSION}`;
  if (Sync.status === 'ok' && (tab === 'history' || tab === 'progress')) renderBody();
}
function renderBody() {
  ({ workout: renderWorkout, history: renderHistory, progress: renderProgress, settings: renderSettings })[tab]();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) Sync.run(); });

// ---------- Service worker (se actualiza solo) ----------
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').then(reg => {
    setInterval(() => reg.update(), 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update(); });
  });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!reloaded) { reloaded = true; location.reload(); }
  });
}

render();
Sync.run();
