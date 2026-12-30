const APP_VERSION = 'v0.8.0';
// Íconos propios de línea (sin emojis). ic('nombre') devuelve un SVG que hereda el color y el tamaño del texto.
const ICONS = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5"/>',
  swap: '<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>',
  comment: '<path d="M4 5h16v11H10l-5 4v-4H4z"/>',
  star: '<path fill="currentColor" d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.9 6.8 19.6l1-5.8L3.5 9.7l5.9-.8z"/>',
  flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4 .2 1.5 1 2.3 1.8 2.5C10.5 9 10.8 5.5 12 3z"/>',
  trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 14v4M8.5 20h7"/>',
  bars: '<path d="M5 20v-6M12 20V9M19 20V4"/>',
  done: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
// Pictogramas por ejercicio: figura de palitos en grilla 32×32.
// Cabeza = círculo relleno (clase h); discos de barra = círculo vacío; mancuerna = barra corta con topes.
const PICTOS = {
  // ---- Pull
  'Dominadas': `
    <path d="M4 4h24"/>
    <circle class="h" cx="16" cy="9" r="2.3"/>
    <path d="M9.5 4l4.5 8.5h4l4.5-8.5"/>
    <path d="M16 12.5v8"/>
    <path d="M16 20.5l-2 6.5M16 20.5l2 6.5"/>`,
  'Remo unilateral con mancuerna': `
    <path d="M2 17h7M3.5 17v10M7.5 17v10"/>
    <circle class="h" cx="9" cy="7.5" r="2.4"/>
    <path d="M12 10l8 6"/>
    <path d="M12 10l-5.5 7"/>
    <path d="M14 11.5v8"/><path d="M11.5 19.5h5M11.5 18.5v2M16.5 18.5v2"/>
    <path d="M20 16l-2 11M20 16l4.5 11"/>`,
  'Remo sentado en máquina de cables': `
    <path d="M3 21h9M5 21v6M10 21v6"/>
    <circle class="h" cx="7" cy="6.5" r="2.4"/>
    <path d="M8 9.5l1.5 10.5h6l6 0"/>
    <path d="M8.5 11.5l-3 4 6 0"/>
    <path d="M22 15v8"/>
    <path d="M11.5 15.5H26" opacity=".55"/><circle cx="27" cy="15.5" r="1.3"/>`,
  'Remo sentado en rack': `
    <path d="M3 21h9M5 21v6M10 21v6"/>
    <circle class="h" cx="7" cy="6.5" r="2.4"/>
    <path d="M8 9.5l1.5 10.5h6l6 0"/>
    <path d="M8.5 11.5l-3 4 6 0"/>
    <path d="M21.5 15v8"/>
    <path d="M27 2v25"/>
    <path d="M11.5 15.5H25.5" opacity=".55"/><circle cx="27" cy="15.5" r="1.3"/>
    <circle cx="27" cy="22.5" r="3.4"/>`,
  'Curl con barra': `
    <circle class="h" cx="14" cy="5" r="2.6"/>
    <path d="M14 8.5v10"/>
    <path d="M14 10l0.5 6 5.5-3.5"/>
    <circle cx="21.5" cy="11.5" r="2.2"/>
    <path d="M14 18.5l-2.5 8.5M14 18.5l2.5 8.5"/>`,
  'Elevación de rodillas colgado': `
    <path d="M6 4h20"/>
    <circle class="h" cx="12.2" cy="8.5" r="2.3"/>
    <path d="M15 4v15"/>
    <path d="M15 19l4.2-7.3 1.3 8"/>`,
  'Curl martillo': `
    <circle class="h" cx="14" cy="5" r="2.6"/>
    <path d="M14 8.5v10"/>
    <path d="M14 10l0.5 6 5.5-3.5"/>
    <path d="M20.5 9.5v6M19.2 9.5h2.6M19.2 15.5h2.6"/>
    <path d="M14 18.5l-2.5 8.5M14 18.5l2.5 8.5"/>`,
  // ---- Legs
  'Sentadilla': `
    <circle class="h" cx="11.5" cy="5.5" r="2.6"/>
    <circle cx="16.5" cy="8.5" r="2.6"/>
    <path d="M13.5 9.5L19 18H11l2 9H9"/>
    <path d="M4 27h24" opacity=".35"/>`,
  'Peso muerto rumano': `
    <circle class="h" cx="11.8" cy="10.6" r="2.4"/>
    <path d="M14.8 12.4L24.5 14.5l-3 6 .5 6.5"/>
    <path d="M16 12.7l2.3 5.6"/>
    <circle cx="18.6" cy="20.8" r="2.6"/>
    <path d="M4 27h24" opacity=".35"/>`,
  'Curl femoral acostado': `
    <path d="M4 20h18M6 20v7M20 20v7"/>
    <circle class="h" cx="6.5" cy="16.3" r="2.4"/>
    <path d="M10 17.5h13l-3.5-7"/>
    <circle cx="18.5" cy="8.8" r="1.6"/>
    <path d="M10.5 17.5L4 22.5"/><path d="M2.5 20.5v5"/>`,
  'Extensión de cuádriceps': `
    <path d="M5 7l1.5 12.5h8M8 19.5V27M13 19.5V27"/>
    <circle class="h" cx="9.5" cy="6" r="2.4"/>
    <path d="M10 9l1 9.5h6.5l5 5"/>
    <circle cx="23.6" cy="25" r="1.6"/>`,
  'Pantorrillas sentado': `
    <path d="M3 19h9M5 19v8M10 19v8"/>
    <circle class="h" cx="7" cy="5.5" r="2.4"/>
    <path d="M7.5 8.5l1 9.5h8v6.5l3-1.5"/>
    <path d="M12.5 15.5h10"/>
    <circle cx="25.5" cy="15.5" r="3.2"/>
    <path d="M18.5 26h6" opacity=".55"/>`,
  'Crunch en polea': `
    <path d="M5.5 26.5H14l-3.5-6.5"/>
    <path d="M10.5 20L19 19.5"/>
    <circle class="h" cx="21.5" cy="20.8" r="2.3"/>
    <path d="M18 19.5l2.8-2.8"/>
    <path d="M20.8 16.7L26 4.3" opacity=".55"/><circle cx="26.3" cy="3" r="1.3"/>
    <path d="M3 27h25" opacity=".35"/>`,
  // ---- Push
  'Press banca': `
    <path d="M4 20h18M6 20v7M20 20v7"/>
    <circle class="h" cx="6" cy="16.3" r="2.4"/>
    <path d="M9 17.5h10.5H25V27"/>
    <path d="M11.5 17.5V9.5"/>
    <circle cx="11.5" cy="7" r="2.6"/>`,
  'Press militar con mancuernas': `
    <circle class="h" cx="16" cy="8" r="2.4"/>
    <path d="M10 5.5l1 6h10l1-6"/>
    <path d="M7.5 4.5h5M7.5 3.5v2M12.5 3.5v2M19.5 4.5h5M19.5 3.5v2M24.5 3.5v2"/>
    <path d="M16 11.5v8.5"/>
    <path d="M10 20h12"/>
    <path d="M12.5 20v7M19.5 20v7"/>`,
  'Fondos': `
    <circle class="h" cx="16" cy="4.8" r="2.3"/>
    <path d="M11 13l2-5.5h6l2 5.5"/>
    <path d="M16 7.5v9.5"/>
    <path d="M16 17l-2 7M16 17l2 7"/>
    <path d="M7 13h7M18 13h7M8.5 13v14M23.5 13v14"/>`,
  'Elevaciones laterales': `
    <circle class="h" cx="16" cy="5.2" r="2.4"/>
    <path d="M6.5 10l7-1h5l7 1"/>
    <circle cx="5" cy="10.2" r="1.7"/><circle cx="27" cy="10.2" r="1.7"/>
    <path d="M16 9v9"/>
    <path d="M16 18l-2.5 9M16 18l2.5 9"/>`,
  'Extensión de tríceps con cuerda': `
    <circle class="h" cx="12" cy="5" r="2.6"/>
    <path d="M12 8.5v10"/>
    <path d="M12 10l0.8 5.5 4.2-3.5"/>
    <path d="M17 12L24 4.5" opacity=".55"/><circle cx="24.8" cy="3" r="1.3"/>
    <path d="M12 18.5l-2.5 8.5M12 18.5l2.5 8.5"/>`,
};
const picto = name => PICTOS[name] ? `<span class="picto"><svg viewBox="0 0 32 32" aria-hidden="true">${PICTOS[name]}</svg></span>` : '';
const KEY = 'gymtracker.v1';

// ---------- Estado ----------
const defaults = { workouts: [], active: null, settings: {}, auth: null, pending: [] };
let state = load();
function load() {
  try { return Object.assign({}, defaults, JSON.parse(localStorage.getItem(KEY)) || {}); }
  catch { return structuredClone(defaults); }
}
function save() { localStorage.setItem(KEY, JSON.stringify(state)); scheduleBackup(); }

// Respaldo del entrenamiento en curso: sube un borrador a la nube ~1,5 s después de cada cambio.
var backupT = null, lastBackup = '';
function scheduleBackup() {
  if (!state.active || typeof Sync === 'undefined' || !Sync.loggedIn()) return;
  if (JSON.stringify(state.active) === lastBackup) return;
  clearTimeout(backupT);
  backupT = setTimeout(() => {
    if (!state.active) return;
    lastBackup = JSON.stringify(state.active);
    Sync.queue('upsert', state.active.id);
    Sync.run();
  }, 1500);
}
function discardActive() {
  const id = state.active && state.active.id;
  clearTimeout(backupT);
  state.active = null; stopTimer();
  if (id) Sync.queue('delete', id);
  save(); Sync.run(); render();
}

const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const fmtDate = ts => new Date(ts).toLocaleDateString('es', { weekday: 'short', day: 'numeric', month: 'short' });
const fmtDur = ms => { const m = Math.round(ms / 60000); return m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`; };
const e1rm = (w, r) => (w && r) ? w * (1 + r / 30) : 0; // Epley
const unit = () => 'kg';

// Aclaración de qué peso se anota: por lado (mancuernas / unilateral) o sin contar la barra o máquina.
const PER_SIDE = /mancuerna|martillo|lateral|dumbbell|concentrad|unilateral|una mano|a 1 mano|b[uú]lgara|zancada|lunge/i;
const NO_BAR = /smith|pantorrill|calf|prensa|leg press|hack/i;
function weightNote(name) {
  if (NO_BAR.test(name)) return 'sin barra';
  if (PER_SIDE.test(name)) return 'por lado';
  return '';
}

// Descanso según tipo de ejercicio: main/compuesto pesado 2 min, accesorio 90 s, músculo chico 60 s.
const REST_OPTIONS = [60, 90, 120, 180];
const SMALL = /curl|lateral|later|tr[ií]cep|tricep|extensi[oó]n|extension|pantorr|calf|calves|face pull|fly|apertura|aperturas|crunch|abs|abdom|plancha|plank|shrug|encogim|rear delt|posterior|kickback|pullover|wrist|antebrazo/i;
const HEAVY = /sentadilla|squat|peso muerto|deadlift|press banca|bench press|press militar|overhead press|shoulder press|dominad|pull ?up|chin ?up|remo con barra|barbell row|hip thrust|prensa|leg press|press inclinado|incline/i;
function defaultRest(name) {
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const ex = state.workouts[i].exercises.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (ex && ex.rest) return ex.rest;
  }
  if (SMALL.test(name)) return 60;
  if (HEAVY.test(name)) return 120;
  return 90;
}

const DEFAULT_EXERCISES = [   // biblioteca homologada (incluye los ejercicios traídos de Fitbod, en español)
  'Abdominales en banco declinado', 'Aperturas en máquina', 'Crunch declinado', 'Crunch en polea', 'Curl con barra',
  'Curl concentrado', 'Curl de muñeca inverso con barra', 'Curl femoral acostado', 'Curl martillo',
  'Curl predicador en máquina', 'Dominadas', 'Dominadas con banda', 'Elevaciones laterales',
  'Elevación de piernas colgado', 'Elevación de piernas en paralelas', 'Elevación de rodillas colgado',
  'Extensión de cuádriceps', 'Extensión de tríceps con cuerda', 'Extensión de tríceps sobre la cabeza con cuerda',
  'Fondos', 'Fondos en máquina', 'Giro ruso', 'Hip thrust', 'Hiperextensiones lumbares', 'Jalón al pecho',
  'Pantorrillas de pie a una pierna', 'Pantorrillas sentado', 'Peso muerto', 'Peso muerto rumano',
  'Peso muerto rumano con mancuernas', 'Plancha', 'Prensa de piernas', 'Press banca', 'Press de pecho en máquina',
  'Press inclinado con barra', 'Press inclinado con mancuernas', 'Press militar con barra',
  'Press militar con mancuernas', 'Press militar en máquina', 'Puente de glúteos en Smith', 'Remo con barra',
  'Remo Pendlay', 'Remo sentado en máquina de cables', 'Remo sentado en rack', 'Remo unilateral con mancuerna',
  'Sentadilla', 'Zancadas'
];
function allExerciseNames() {
  const set = new Set();
  state.workouts.forEach(w => w.exercises.forEach(e => set.add(e.name)));
  DEFAULT_EXERCISES.forEach(n => set.add(n));
  return [...set];
}
// Última vez que se hizo un ejercicio (series hechas + fecha), para comparar en la vista previa.
function lastLog(name) {
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const ex = state.workouts[i].exercises.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (ex && ex.sets.some(s => s.done)) return { sets: ex.sets.filter(s => s.done), start: state.workouts[i].start };
  }
  return null;
}
// Series en forma compacta: "25 kg × 8 · 8 · 8" si el peso no cambia; si cambia, "25 × 8 · 27,5 × 6".
function fmtSetsShort(sets) {
  const num = x => String(x).replace('.', ',');
  const ws = sets.map(s => Number(s.w) || 0);
  if (ws.every(w => w === ws[0])) return `${ws[0] ? num(ws[0]) + ' kg × ' : ''}${sets.map(s => s.r).join(' · ')}`;
  return sets.map(s => `${num(Number(s.w) || 0)} × ${s.r}`).join(' · ') + ' kg';
}
// Cambio de hoy contra la última vez: primero el peso máximo; si es igual, las reps totales.
function deltaChip(today, prev) {
  if (!prev) return '<span class="delta new">primera vez</span>';
  const num = x => String(Math.abs(x)).replace('.', ',');
  const maxW = a => Math.max(...a.map(s => Number(s.w) || 0)), reps = a => a.reduce((t, s) => t + (Number(s.r) || 0), 0);
  const dw = maxW(today) - maxW(prev), dr = reps(today) - reps(prev);
  if (dw) return `<span class="delta ${dw > 0 ? 'up' : 'down'}">${dw > 0 ? '+' : '−'}${num(dw)} kg</span>`;
  if (dr) return `<span class="delta ${dr > 0 ? 'up' : 'down'}">${dr > 0 ? '+' : '−'}${Math.abs(dr)} rep${Math.abs(dr) > 1 ? 's' : ''}</span>`;
  return '<span class="delta same">igual</span>';
}
function previewCompare(ex) {
  const prev = lastLog(ex.name), side = ex.sets.some(s => s.w) && weightNote(ex.name) ? ` <small>(${weightNote(ex.name)})</small>` : '';
  return `<div class="cmp">
    <span class="cmp-l">Hoy</span><span class="cmp-v"><b>${fmtSetsShort(ex.sets)}</b>${side} ${deltaChip(ex.sets, prev && prev.sets)}</span>
    ${prev ? `<span class="cmp-l">Antes</span><span class="cmp-v muted">${fmtSetsShort(prev.sets)} · ${fmtDate(prev.start)}</span>` : ''}
    ${/kg/.test(ex.target) ? '' : `<span class="cmp-l">Meta</span><span class="cmp-v muted">${esc(ex.target)}</span>`}
  </div>`;
}
// Notas de la vista previa sin la aproximación (esa se ve al entrenar).
const previewNote = ex => (ex.info || '').replace(/(^| · )Aproximación:.*$/, '');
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
  if (!w) return renderStart(v);
  v.innerHTML = `
    <div class="card row between">
      <div><h2>${esc(w.name || 'Entrenamiento')}</h2><div class="muted" id="elapsed"></div></div>
      <button class="btn primary small" id="finish">Terminar</button>
    </div>
    ${exercisesHtml(w)}
    <button class="btn block" id="add-ex">+ Agregar ejercicio</button>
    <div style="margin-top:28px;text-align:center"><button class="btn small opts" id="more">${moreOpen ? 'Cerrar' : ic('more') + ' Más'}</button></div>
    ${moreOpen ? '<button class="btn danger block" id="discard" style="margin-top:12px">Descartar entrenamiento</button>' : ''}`;
  updateElapsed();
  $('#finish').onclick = () => {
    // Animación al apretar: el botón late, la pantalla se despide y recién ahí se cierra el entrenamiento.
    if (finishing) return;
    finishing = true;
    $('#finish').classList.add('boom');
    $('#view').classList.add('view-out');
    setTimeout(() => { $('#view').classList.remove('view-out'); finishing = false; finishWorkout(); }, 320);
  };
  $('#add-ex').onclick = () => pickExercise(name => { w.exercises.push(newExercise(name)); save(); render(); });
  $('#more').onclick = () => { moreOpen = !moreOpen; render(); };
  if ($('#discard')) $('#discard').onclick = () => {
    const n = w.exercises.reduce((a, ex) => a + ex.sets.filter(s => s.done).length, 0);
    moreOpen = false;
    if (confirm(`¿Descartar este entrenamiento? Se pierden ${n} series anotadas. No se puede deshacer.`)) discardActive(); else render();
  };
  bindExerciseInputs();
  const tog = $('#stack-toggle');
  if (tog) tog.onclick = () => {
    stackOpen = !stackOpen;
    if (!stackOpen) w.exercises.filter(isDone).forEach(ex => expandedDone.delete(ex.name));   // cerrar el stack cierra todo lo que abriste
    render();
  };
}
// Ejercicios completados: van arriba. Con 2 o más se apilan en una sola fila (stack) que se abre al tocarla.
let stackOpen = false;
var moreOpen = false; // "Descartar entrenamiento" queda escondido tras el botón Más
const isDone = ex => ex.sets.length > 0 && ex.sets.every(s => s.done);
// Ejercicio recién completado: se queda visible ~1,5 s marcado como terminado y luego se pliega con una transición.
const justDone = new Set();
const settledDone = ex => isDone(ex) && !justDone.has(ex.name);
function celebrateDone(ex) {
  justDone.add(ex.name);
  setTimeout(() => {
    const card = [...document.querySelectorAll('[data-ex]')].find(c => state.active && state.active.exercises[+c.dataset.ex] === ex);
    if (card) { card.style.maxHeight = card.offsetHeight + 'px'; card.offsetHeight; card.classList.add('folding'); }
    setTimeout(() => { if (justDone.delete(ex.name) && state.active) render(); }, card ? 380 : 0);
  }, 1500);
}
function exercisesHtml(w) {
  const idx = w.exercises.map((_, i) => i);
  const done = idx.filter(i => settledDone(w.exercises[i])), pending = idx.filter(i => !settledDone(w.exercises[i]));
  const cards = list => list.map(i => exerciseCard(w.exercises[i], i)).join('');
  let top = '';
  if (done.length === 1) top = cards(done);
  else if (done.length > 1) {
    const nSets = done.reduce((a, i) => a + w.exercises[i].sets.length, 0);
    top = stackOpen
      ? `<div class="stack-open"><div class="stack-head" id="stack-toggle"><span class="done-name">${ic('check')} ${done.length} ejercicios completados</span><span class="muted">${ic('up')} Cerrar</span></div>${cards(done)}</div>`
      : `<div class="card done-line stack" id="stack-toggle"><span class="done-name">${ic('check')} ${done.length} ejercicios completados</span><span class="muted done-sum">${nSets} series ${ic('down')}</span></div>`;
  }
  return top + cards(pending);
}
const nextAlt = ex => ex.alts[(ex.alts.indexOf(ex.name) + 1) % ex.alts.length];
function lastComment(name) {
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const ex = state.workouts[i].exercises.find(e => e.name.toLowerCase() === name.toLowerCase());
    if (ex) return ex.comment || '';
  }
  return '';
}
function newExercise(name) {
  const prev = lastPerformance(name);
  const sets = prev ? prev.map(s => ({ w: s.w, r: s.r, done: false })) : [{ w: '', r: '', done: false }];
  return { name, sets, rest: defaultRest(name) };
}
const openOpts = new Set(); // ejercicios con el panel de opciones abierto (solo en pantalla, no se guarda)
const expandedDone = new Set(); // ejercicios terminados que reabriste (solo en pantalla)
function setsSummary(sets) {
  const same = sets.every(s => s.w === sets[0].w);
  if (same) return `${sets[0].w ? sets[0].w + ' kg × ' : ''}${sets.map(s => s.r).join('-')}`;
  return sets.map(s => `${s.w}×${s.r}`).join(' · ');
}
function exerciseCard(ex, i) {
  const allDone = ex.sets.length > 0 && ex.sets.every(s => s.done);
  if (allDone && !expandedDone.has(ex.name) && !justDone.has(ex.name)) {
    // Ejercicio terminado: una sola línea. Tocarla lo vuelve a abrir.
    return `<div class="card done-line" data-ex="${i}" data-collapsed>
      <span class="done-name">${ic('check')} ${esc(ex.name)}</span><span class="muted done-sum">${esc(setsSummary(ex.sets))}</span></div>`;
  }
  const prev = lastPerformance(ex.name) || [];
  return `<div class="card${justDone.has(ex.name) ? ' just-done' : ''}" data-ex="${i}">
    <div class="ex-head"><h2 class="pic-title">${picto(ex.name)}<span>${ex.main ? ic('star') + ' ' : ''}${esc(ex.name)}</span></h2>
      <div class="row"><button class="btn small" data-act="rest">${ic('timer')} ${fmtRest(ex.rest || defaultRest(ex.name))}</button></div></div>
    ${ex.target ? `<div class="target">Objetivo: ${esc(ex.target)}</div>` : ''}
    ${ex.info ? `<div class="muted">${esc(ex.info)}</div>` : ''}
    ${ex.alts ? `<button class="btn small" data-act="swap" style="margin-top:8px">${ic('swap')} Cambiar a: ${esc(nextAlt(ex))}</button>` : ''}
    <table class="sets">
      <tr><th>#</th><th>Anterior</th><th>${unit()}${weightNote(ex.name) ? `<br><small>${weightNote(ex.name)}</small>` : ''}</th><th>Reps</th><th></th></tr>
      ${ex.sets.map((s, j) => `<tr class="${s.done ? 'done' : ''}" data-set="${j}">
        <td class="n">${j + 1}</td>
        <td class="prev">${prev[j] ? `${prev[j].w}×${prev[j].r}` : '—'}</td>
        <td><input inputmode="decimal" data-f="w" value="${esc(s.w)}" placeholder="0"></td>
        <td><input inputmode="numeric" data-f="r" value="${esc(s.r)}" placeholder="0"></td>
        <td><button class="check" data-act="done">${ic('check')}</button></td></tr>`).join('')}
    </table>
    ${lastComment(ex.name) ? `<div class="muted" style="margin-top:8px">${ic('comment')} Última vez: ${esc(lastComment(ex.name))}</div>` : ''}
    ${ex.comment && !openOpts.has(ex.name) ? `<div class="muted" style="margin-top:8px">${ic('comment')} ${esc(ex.comment)}</div>` : ''}
    <button class="btn small opts" data-act="opts">${openOpts.has(ex.name) ? 'Cerrar opciones' : ic('more') + ' Opciones'}</button>
    <button class="btn small opts" data-act="evolution" style="margin-left:8px">${ic('bars')} Historial</button>
    ${allDone ? `<button class="btn small opts" data-act="collapse" style="margin-left:8px">${ic('up')} Minimizar</button>` : ''}
    ${openOpts.has(ex.name) ? `<div class="opts-panel">
      <div class="row" style="margin-top:8px">
        <input class="note" data-note maxlength="300" placeholder="Comentario…" value="${esc(ex.comment || '')}" style="margin-top:0;flex:1">
        <button class="btn small ${ex.comment ? 'primary' : ''}" data-save-note style="white-space:nowrap">${ex.comment ? ic('check') + ' Guardado' : 'Guardar'}</button>
      </div>
      <div class="row" style="margin-top:8px">
        <button class="btn small" data-act="add-set">+ Serie</button>
        <button class="btn small" data-act="del-set">− Serie</button>
        <button class="btn small danger" data-act="del-ex" style="margin-left:auto">Quitar ejercicio</button>
      </div>
    </div>` : ''}</div>`;
}
// iOS ofrece "Deshacer escritura" al agitar el teléfono (o tirarlo al suelo) si hay algo escrito que deshacer, y una web
// no puede desactivarlo. Por eso en peso y reps la edición la hace la app: así no entra al historial de deshacer.
function noNativeUndo(inp) {
  let edited = false;
  inp.addEventListener('beforeinput', e => {
    if (e.isComposing || !e.cancelable) return;
    let from = inp.selectionStart, to = inp.selectionEnd, text = '';
    if (e.inputType === 'insertText' && e.data != null) text = e.data;
    else if (e.inputType === 'deleteContentBackward') { if (from === to) from = Math.max(0, from - 1); }
    else if (e.inputType === 'deleteWordBackward' || e.inputType === 'deleteSoftLineBackward') { if (from === to) from = 0; }
    else return;   // pegar, cortar, etc. siguen siendo nativos
    e.preventDefault();
    if (from === to && !text) return;
    inp.setRangeText(text, from, to, 'end');
    edited = true;
    inp.dispatchEvent(new Event('input', { bubbles: true }));
  });
  // El navegador no emite "change" para ediciones hechas por código: se emite aquí al salir del campo.
  inp.addEventListener('change', () => { edited = false; });
  inp.addEventListener('blur', () => { if (edited) inp.dispatchEvent(new Event('change', { bubbles: true })); });
}
function bindExerciseInputs() {
  const w = state.active;
  document.querySelectorAll('[data-ex]').forEach(card => {
    const ex = w.exercises[+card.dataset.ex];
    if (card.hasAttribute('data-collapsed')) { card.onclick = () => { expandedDone.add(ex.name); render(); }; return; }
    const note = card.querySelector('[data-note]');
    if (note) {
      const saveBtn = card.querySelector('[data-save-note]');
      const mark = saved => { saveBtn.innerHTML = saved ? ic('check') + ' Guardado' : 'Guardar'; saveBtn.classList.toggle('primary', saved); };
      note.oninput = () => { ex.comment = note.value; save(); mark(false); };   // se guarda mientras escribes; el botón lo confirma
      saveBtn.onclick = () => { ex.comment = note.value.trim(); note.value = ex.comment; save(); mark(true); note.blur(); };
    }
    card.querySelectorAll('tr input').forEach(inp => {
      noNativeUndo(inp);
      // Al tocar, se selecciona el número completo: lo que escribas lo reemplaza en vez de sumarse.
      inp.onfocus = () => setTimeout(() => { try { inp.setSelectionRange(0, inp.value.length); } catch { inp.select(); } }, 0);
      inp.oninput = () => {
        const s = ex.sets[+inp.closest('tr').dataset.set];
        s[inp.dataset.f] = inp.value === '' ? '' : Number(inp.value.replace(',', '.'));
        save();
      };
      // Al confirmar menos reps que antes, las series pendientes que vienen bajan a ese número (si iban por encima).
      // Se hace al terminar de editar (change) y no en cada tecla, para que escribir "12" no pase por "1".
      if (inp.dataset.f === 'r') {
        const i0 = +inp.closest('tr').dataset.set;
        let before = ex.sets[i0].r;
        inp.addEventListener('focus', () => { before = ex.sets[i0].r; });
        inp.onchange = () => {
          const now = ex.sets[i0].r;
          if (now === '' || before === '' || !(now < before)) return;
          ex.sets.forEach((t, j) => {
            if (j > i0 && !t.done && t.r !== '' && t.r > now) {
              t.r = now;
              const other = card.querySelector(`tr[data-set="${j}"] input[data-f="r"]`);
              if (other) other.value = now;
            }
          });
          before = now;
          save();
        };
      }
      // Al cambiar el peso (subir o bajar), las series pendientes que vienen y tenían ese mismo peso pasan al nuevo.
      // Las que tenían otro peso (ej. una pirámide) no se tocan.
      if (inp.dataset.f === 'w') {
        const i0 = +inp.closest('tr').dataset.set;
        let before = ex.sets[i0].w;
        inp.addEventListener('focus', () => { before = ex.sets[i0].w; });
        inp.onchange = () => {
          const now = ex.sets[i0].w;
          if (now === '' || before === '' || now === before) return;
          ex.sets.forEach((t, j) => {
            if (j > i0 && !t.done && t.w !== '' && Number(t.w) === Number(before)) {
              t.w = now;
              const other = card.querySelector(`tr[data-set="${j}"] input[data-f="w"]`);
              if (other) other.value = now;
            }
          });
          before = now;
          save();
        };
      }
    });
    card.querySelectorAll('[data-act]').forEach(btn => btn.onclick = () => {
      const act = btn.dataset.act;
      if (act === 'evolution') { showEvolution(ex); return; }
      if (act === 'collapse') { expandedDone.delete(ex.name); render(); return; }
      if (act === 'done') {
        expandedDone.delete(ex.name);
        const s = ex.sets[+btn.closest('tr').dataset.set];
        const wasDone = isDone(ex);
        s.done = !s.done;
        if (!wasDone && isDone(ex)) celebrateDone(ex); else if (!isDone(ex)) justDone.delete(ex.name);
        if (s.done) s.t = Date.now(); else delete s.t;   // hora en que se marcó la serie: sirve para medir descansos reales
        if (s.done) startTimer(ex.rest || defaultRest(ex.name), 0, ex.name);
      } else if (act === 'opts') {
        openOpts.has(ex.name) ? openOpts.delete(ex.name) : openOpts.add(ex.name);
      } else if (act === 'add-set') {
        const l = ex.sets[ex.sets.length - 1];
        ex.sets.push({ w: l ? l.w : '', r: l ? l.r : '', done: false });
      } else if (act === 'swap') {
        // Cambia de variante: las series ya hechas se quedan; las pendientes toman los pesos de la última vez con esa variante.
        ex.name = nextAlt(ex);
        const prev = lastPerformance(ex.name);
        if (prev) ex.sets.forEach((s, j) => { if (!s.done) { const p = prev[j] || prev[prev.length - 1]; s.w = p.w; s.r = p.r; } });
        else if (ex.starts && ex.starts[ex.name] != null) ex.sets.forEach(s => { if (!s.done) s.w = ex.starts[ex.name]; });
      } else if (act === 'rest') {
        const cur = ex.rest || defaultRest(ex.name);
        ex.rest = REST_OPTIONS[(REST_OPTIONS.indexOf(cur) + 1) % REST_OPTIONS.length];
      } else if (act === 'del-set') {
        if (ex.sets.length > 1) ex.sets.pop();
      } else if (act === 'del-ex') {
        if (!confirm(`¿Quitar ${ex.name}?`)) return;
        openOpts.delete(ex.name);
        w.exercises.splice(+card.dataset.ex, 1);
      }
      save(); render();
    });
  });
}
let startStage = null; // null = inicio · 'pick' = elegir día · dayId = vista previa del día
var justFinished = null; // id del entrenamiento recién terminado: muestra la pantalla de cierre
function weekCount() {
  const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));   // lunes de esta semana
  return state.workouts.filter(x => x.start >= d.getTime()).length;
}
// Racha: semanas seguidas (lunes a domingo) con la meta de sesiones cumplida.
// La semana en curso suma si ya está completa; si aún no, no corta la racha.
function weekStreak(goal) {
  const monday = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  const per = {};
  state.workouts.forEach(x => { const k = monday(x.start).getTime(); per[k] = (per[k] || 0) + 1; });
  const d = monday(Date.now());
  let n = 0;
  if ((per[d.getTime()] || 0) >= goal) n++;
  for (;;) { d.setDate(d.getDate() - 7); if ((per[monday(d).getTime()] || 0) >= goal) n++; else break; }
  return n;
}
var finishing = false, celebrateFinish = false;
function confettiHtml() {
  const colors = ['#4ade80', '#86efac', '#f2f3f5', '#22c55e', '#bbf7d0'];
  return `<div class="confetti">${Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2 + Math.random() * 0.4, dist = 70 + Math.random() * 90;
    return `<span style="--x:${Math.round(Math.cos(a) * dist)}px;--y:${Math.round(Math.sin(a) * dist * 0.8 + 40)}px;--r:${Math.round(Math.random() * 540 - 270)}deg;--d:${(0.25 + Math.random() * 0.2).toFixed(2)}s;--c:${colors[i % colors.length]}"></span>`;
  }).join('')}</div>`;
}
function countUp(el) {
  const to = +el.dataset.count, t0 = performance.now(), dur = 700;
  const step = t => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  el.textContent = '0'; setTimeout(() => requestAnimationFrame(step), 900);
}
function renderDone(v, w) {
  const anim = celebrateFinish; celebrateFinish = false;
  const goal = ROUTINE.order.length, n = weekCount();
  const sets = w.exercises.reduce((a, e) => a + e.sets.length, 0);
  const main = w.exercises[0];
  const next = ROUTINE.days[nextRoutineDay()];
  const left = goal - n;
  const isToday = dayKey(w.start) === dayKey(Date.now());   // el de hoy queda fijo: no hay botón para pasar al siguiente
  const streak = weekStreak(goal);
  const msg = `${ic('flame')} Racha: ${streak} ${streak === 1 ? 'semana' : 'semanas'} con ${goal} de ${goal}`;
  v.innerHTML = `
    <div class="card done-card${anim ? ' celebrate' : ''}">
      ${anim ? confettiHtml() : ''}
      <div class="done-emoji">${left > 0 ? '<svg class="ic draw" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>' : ic('trophy')}</div>
      <h2>¡Bien hecho!</h2>
      <p class="muted">${esc(w.name || 'Entrenamiento')} terminado</p>
      <div class="week-dots">${Array.from({ length: Math.max(goal, n) }, (_, i) => `<span class="${i < n ? 'on' : ''}${i === n - 1 ? ' new' : ''}"></span>`).join('')}</div>
      <div class="week-txt">${n} de ${goal} esta semana</div>
      <p class="muted">${msg}</p>
      <div class="done-stats">
        <div><b>${fmtDur(w.end - w.start)}</b><span>duración</span></div>
        <div><b data-count="${w.exercises.length}">${w.exercises.length}</b><span>ejercicios</span></div>
        <div><b data-count="${sets}">${sets}</b><span>series</span></div>
      </div>
      ${main ? `<p class="muted">${esc(main.name)}: ${esc(setsSummary(main.sets))}</p>` : ''}
      ${next ? `<p class="muted">Próxima sesión: ${esc(next.name)}${isToday ? ', desde mañana' : ''}</p>` : ''}
      ${isToday ? '' : '<button class="btn primary block" id="done-ok">Listo</button>'}
    </div>`;
  if (!isToday) $('#done-ok').onclick = () => { justFinished = null; render(); };
  if (anim && !matchMedia('(prefers-reduced-motion: reduce)').matches) v.querySelectorAll('[data-count]').forEach(countUp);
}
// Un entrenamiento por día: el de hoy (según la hora en que empezó) deja la pantalla en "listo" hasta mañana.
const dayKey = t => new Date(t).toDateString();
const todayWorkout = () => state.workouts.filter(x => dayKey(x.start) === dayKey(Date.now())).pop();
// Si la app queda abierta y cambia el día, se redibuja para ofrecer la próxima sesión.
let shownDay = dayKey(Date.now());
function checkNewDay() {
  if (document.hidden || dayKey(Date.now()) === shownDay) return;
  shownDay = dayKey(Date.now());
  if (tab === 'workout' && !state.active) { justFinished = null; render(); }
}
setInterval(checkNewDay, 60000);
document.addEventListener('visibilitychange', checkNewDay);
function renderStart(v) {
  const last = state.workouts[state.workouts.length - 1];
  const fin = todayWorkout() || (justFinished && state.workouts.find(x => x.id === justFinished));
  if (fin) return renderDone(v, fin);
  if (startStage === 'pick') {
    const next = nextRoutineDay();
    v.innerHTML = `
      <div class="card">
        <h2>¿Qué día quieres hacer?</h2>
        ${ROUTINE.order.map(id => `<button class="btn block ${id === next ? 'primary' : ''}" data-day="${id}" style="margin-top:8px">
          ${ROUTINE.days[id].name} · semana ${routineWeek(id)}/${ROUTINE.weeks}${id === next ? ' · toca hoy' : ''}</button>`).join('')}
        <button class="btn block" id="free" style="margin-top:8px">Entrenamiento libre</button>
        ${last ? '<button class="btn block" id="repeat" style="margin-top:8px">Repetir el último</button>' : ''}
        <button class="btn danger block" id="back" style="margin-top:8px">Volver</button>
      </div>`;
    v.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { startStage = b.dataset.day; render(); });
    $('#free').onclick = () => { startStage = null; startWorkout(); };
    if (last) $('#repeat').onclick = () => { startStage = null; startWorkout(last.exercises.map(e => e.name)); };
    $('#back').onclick = () => { startStage = null; render(); };
    return;
  }
  // Pantalla inicial: va directo a la próxima sesión del programa, lista para empezar con un toque.
  const isNext = !startStage;
  const dayId = startStage || nextRoutineDay(), d = ROUTINE.days[dayId];
  const exs = buildRoutineExercises(dayId);
  const goal = ROUTINE.order.length, n = weekCount();
  v.innerHTML = `
    <div class="card next-card">
      <div class="muted">${isNext ? 'Próxima sesión' : 'Sesión elegida'}</div>
      <h2 class="next-name">${d.name}</h2>
      <div class="muted">Semana ${routineWeek(dayId)} de ${ROUTINE.weeks}${last ? ` · último: ${fmtDate(last.start)}` : ''}</div>
      <button class="btn primary block" id="begin">Empezar ${d.name}</button>
      <div class="week-row"><div class="week-dots">${Array.from({ length: Math.max(goal, n) }, (_, i) => `<span class="${i < n ? 'on' : ''}"></span>`).join('')}</div><span class="muted">${n} de ${goal} esta semana</span></div>
    </div>
    <div class="card">
      ${exs.map(ex => `<div class="list-item pic-row">${picto(ex.name)}<div class="pic-body">
        <div class="row between"><b>${ex.main ? ic('star') + ' ' : ''}${esc(ex.name)}</b><span class="muted">${ic('timer')} ${fmtRest(ex.rest)}</span></div>
        ${previewCompare(ex)}
        ${previewNote(ex) ? `<div class="muted small">${esc(previewNote(ex))}</div>` : ''}
        ${ex.alts ? `<div class="muted">${ic('swap')} Alternativa: ${esc(nextAlt(ex))}</div>` : ''}
      </div></div>`).join('')}
    </div>
    <button class="btn block" id="back">Elegir otro día</button>`;
  $('#begin').onclick = () => { startStage = null; startRoutine(dayId); };
  $('#back').onclick = () => { startStage = 'pick'; render(); };
}
function startRoutine(dayId) {
  const d = ROUTINE.days[dayId];
  const exercises = buildRoutineExercises(dayId);
  state.active = { id: uid(), start: Date.now(), name: `${d.name} · semana ${routineWeek(dayId)}`,
    routine: dayId, block: ROUTINE.block, exercises, plan: planSnapshot(dayId, exercises) };
  save(); render();
  // El día y su plan se suben de inmediato, sin esperar al primer cambio.
  lastBackup = JSON.stringify(state.active); Sync.queue('upsert', state.active.id); Sync.run();
}
function startWorkout(names = []) {
  state.active = { id: uid(), start: Date.now(), name: '', exercises: names.map(newExercise) };
  save(); render();
}
function finishWorkout() {
  const w = state.active;
  const doneEx = w.exercises.map(e => ({ ...e, sets: e.sets.filter(s => s.done) })).filter(e => e.sets.length);
  if (!doneEx.length) {
    if (confirm('No hay series completadas. ¿Descartar?')) discardActive();
    return;
  }
  clearTimeout(backupT);
  w.exercises = doneEx;
  w.end = Date.now();
  state.workouts.push(w);
  state.active = null;
  stopTimer();
  save(); Sync.queue('upsert', w.id); Sync.run(); justFinished = w.id; celebrateFinish = true; tab = 'workout';
  document.querySelectorAll('nav button').forEach(x => x.classList.toggle('active', x.dataset.tab === tab));
  render();
}
function updateElapsed() {
  const el = $('#elapsed');
  if (!el || !state.active) return;
  const sec = Math.floor((Date.now() - state.active.start) / 1000);
  const clock = `${Math.floor(sec / 3600)}:${String(Math.floor(sec / 60) % 60).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  const ini = new Date(state.active.start).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' });
  const sets = state.active.exercises.reduce((a, e) => a + e.sets.filter(s => s.done).length, 0);
  el.innerHTML = `<span class="clock">${clock}</span><br>Inicio ${ini} · ${sets} series`;
}
setInterval(updateElapsed, 1000);

function pickExercise(cb) {
  const bg = document.createElement('div');
  bg.className = 'modal-bg search';
  bg.innerHTML = `<div class="modal"><div class="modal-top"><input id="ex-q" placeholder="Buscar o crear ejercicio…" autocomplete="off"><button class="btn small" id="ex-cancel">Cerrar</button></div><div class="suggest" id="ex-list"></div></div>`;
  document.body.appendChild(bg);
  const q = $('#ex-q', bg), list = $('#ex-list', bg);
  // El buscador ocupa siempre la parte visible de la pantalla (sobre el teclado): alto fijo,
  // campo arriba y lista con scroll, así no se achica al filtrar ni queda escondido bajo el teclado.
  const vv = window.visualViewport;
  const fit = () => {
    if (!vv) return;
    bg.style.top = vv.offsetTop + 'px';
    bg.style.height = vv.height + 'px';
  };
  fit();
  if (vv) { vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); }
  const close = () => {
    if (vv) { vv.removeEventListener('resize', fit); vv.removeEventListener('scroll', fit); }
    bg.remove();
  };
  bg.onclick = e => { if (e.target === bg) close(); };
  $('#ex-cancel', bg).onclick = close;
  const draw = () => {
    const t = q.value.trim().toLowerCase();
    const names = allExerciseNames().filter(n => n.toLowerCase().includes(t));
    const exact = names.some(n => n.toLowerCase() === t);
    list.innerHTML = (t && !exact ? `<button data-n="${esc(q.value.trim())}">${ic('plus')} Crear "${esc(q.value.trim())}"</button>` : '') +
      names.map(n => `<button data-n="${esc(n)}">${esc(n)}</button>`).join('');
    list.querySelectorAll('button').forEach(b => b.onclick = () => { close(); cb(b.dataset.n); });
  };
  q.oninput = draw; draw(); q.focus();
}

// ---------- Evolución de un ejercicio (panel desde la caja del ejercicio) ----------
// Listado exacto de todas las sesiones (series, reps y kilos), con un gráfico de volumen de las últimas 12.
function exerciseSessions(name) {
  const key = name.toLowerCase();
  return state.workouts.map(w => {
    const exs = w.exercises.filter(e => e.name.toLowerCase() === key);
    return { t: w.start, sets: exs.flatMap(e => e.sets.filter(s => s.done)), comment: exs.map(e => e.comment).filter(Boolean).join(' · ') };
  }).filter(x => x.sets.length).sort((a, b) => a.t - b.t);
}
const sumReps = sets => sets.reduce((a, s) => a + (Number(s.r) || 0), 0);
const sumVol = sets => sets.reduce((a, s) => a + (Number(s.w) || 0) * (Number(s.r) || 0), 0);
const plural = (n, one, many) => `${n.toLocaleString('es')} ${n === 1 ? one : many}`;
function fmtDay(t) {
  const y = new Date(t).getFullYear();
  return fmtDate(t) + (y === new Date().getFullYear() ? '' : ' ' + y);
}
function sessionTotals(sets) {
  const vol = Math.round(sumVol(sets));
  return `${plural(sets.length, 'serie', 'series')} · ${plural(sumReps(sets), 'rep', 'reps')}${vol ? ` · ${vol.toLocaleString('es')} kg de volumen` : ''}`;
}
function showEvolution(ex) {
  const all = exerciseSessions(ex.name), recent = all.slice(-12);
  // Si hay sesiones sin peso (dominadas, fondos), los kilos no sirven para comparar: el gráfico usa reps totales.
  const byReps = recent.some(x => !sumVol(x.sets));
  const val = x => byReps ? sumReps(x.sets) : Math.round(sumVol(x.sets));
  const max = Math.max(1, ...recent.map(val));
  const now = ex.sets.filter(s => s.done), last = all[all.length - 1];
  // prev: null = primera vez; undefined = sin comparación (la sesión en curso está a medias y engañaría).
  const item = (label, sets, prev, comment) => `<div class="evo-item">
      <div class="row between"><span class="muted">${label}</span>${prev === undefined ? '' : deltaChip(sets, prev)}</div>
      <div class="evo-sets">${fmtSetsShort(sets)}</div>
      <div class="muted">${sessionTotals(sets)}</div>
      ${comment ? `<div class="muted">${ic('comment')} ${esc(comment)}</div>` : ''}</div>`;
  const bg = document.createElement('div');
  bg.className = 'modal-bg evo';
  bg.innerHTML = `<div class="modal" role="dialog" aria-label="Historial de ${esc(ex.name)}">
    <div class="modal-top"><h2 style="flex:1;min-width:0">${esc(ex.name)}</h2><button class="btn small" data-close>Cerrar</button></div>
    ${weightNote(ex.name) ? `<div class="muted">Peso y volumen ${weightNote(ex.name)}</div>` : ''}
    ${recent.length > 1 ? `<div class="evo-chart">
      <div class="row between"><span class="muted">${byReps ? 'Reps totales' : 'Volumen (kg × reps)'}</span><span class="evo-read" data-read></span></div>
      <div class="evo-bars">${recent.map((x, i) => `<button data-bar="${i}" aria-label="${fmtDay(x.t)}: ${val(x)} ${byReps ? 'reps' : 'kg'}"><span style="height:${val(x) / max * 100}%"></span></button>`).join('')}</div>
      <div class="row between muted"><span>${fmtDay(recent[0].t)}</span><span>${fmtDay(last.t)}</span></div>
    </div>` : ''}
    ${now.length ? item('Hoy, en curso', now, undefined, '') : ''}
    ${all.map((x, i) => item(fmtDay(x.t), x.sets, i ? all[i - 1].sets : null, x.comment)).reverse().join('')}
    ${all.length || now.length ? '' : '<p class="muted">Todavía no hay sesiones anteriores de este ejercicio.</p>'}
  </div>`;
  document.body.appendChild(bg);
  document.body.classList.add('evo-open');   // el timer de descanso queda visible sobre el panel
  const close = () => { bg.remove(); document.body.classList.remove('evo-open'); };
  bg.onclick = e => { if (e.target === bg) close(); };
  $('[data-close]', bg).onclick = close;
  // Tocar una barra muestra su fecha y valor exacto.
  const bars = [...bg.querySelectorAll('[data-bar]')];
  const pick = i => {
    bars.forEach((b, j) => b.classList.toggle('on', j === i));
    $('[data-read]', bg).textContent = `${fmtDay(recent[i].t)}: ${val(recent[i]).toLocaleString('es')} ${byReps ? 'reps' : 'kg'}`;
  };
  bars.forEach((b, i) => { b.onclick = b.onmouseenter = () => pick(i); });
  if (bars.length) pick(bars.length - 1);
}

// ---------- Timer de descanso ----------
let timerEnd = 0, timerInt = null;
const fmtRest = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;   // siempre m:ss (1:00, 1:30, 2:00)
function startTimer(secs, end, label) {
  timerEnd = end || Date.now() + secs * 1000;
  if (label) state.timerLabel = label;
  state.timerEnd = timerEnd; save();
  $('#timer').classList.remove('hidden', 'over');
  clearInterval(timerInt); timerInt = setInterval(tickTimer, 250); tickTimer();
  askNotify(); notifyTimer();
}
// Aviso de fin de descanso: el service worker espera hasta timerEnd y muestra la notificación
// si la app no está a la vista (pantalla bloqueada o en otra app). Así funciona aunque la página se congele.
function askNotify() {
  // Se pide al marcar la primera serie (toque del usuario, requisito de iOS). Una sola vez.
  if (window.Notification && Notification.permission === 'default' && !state.notifyAsked) {
    state.notifyAsked = true; save();
    Notification.requestPermission().then(() => notifyTimer()).catch(() => {});
  }
}
function notifyTimer() {
  const sw = navigator.serviceWorker && navigator.serviceWorker.controller;
  if (!sw) return;
  const on = state.timerEnd && window.Notification && Notification.permission === 'granted';
  sw.postMessage(on ? { type: 'rest', end: state.timerEnd, body: state.timerLabel ? `Siguiente serie: ${state.timerLabel}` : 'A la siguiente serie' }
                    : { type: 'rest-cancel' });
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
function stopTimer() { clearInterval(timerInt); $('#timer').classList.add('hidden'); state.timerEnd = null; save(); notifyTimer(); }
$('#timer-plus').onclick = () => { timerEnd += 15000; state.timerEnd = timerEnd; save(); $('#timer').classList.remove('over'); tickTimer(); notifyTimer(); };
$('#timer-minus').onclick = () => { timerEnd -= 15000; state.timerEnd = timerEnd; save(); tickTimer(); notifyTimer(); };
$('#timer-stop').onclick = stopTimer;

// ---------- Historial ----------
// Constancia: grilla de las últimas 4 semanas (lunes a domingo), con el día de rutina que se hizo y cuántas sesiones hubo cada semana.
function consistencyHtml() {
  const goal = ROUTINE.order.length;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const start = new Date(today); start.setDate(start.getDate() - ((start.getDay() + 6) % 7) - 21);   // lunes de hace 3 semanas
  const key = d => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  const byDay = {};
  state.workouts.forEach(w => { const k = key(new Date(w.start)); (byDay[k] = byDay[k] || []).push(w); });
  const label = w => (ROUTINE.days[w.routine] && ROUTINE.days[w.routine].name) || w.name || '';   // los traídos de Fitbod no tienen rutina: usan su nombre
  let rows = '', total = 0;
  for (let wk = 0; wk < 4; wk++) {
    let cells = '', n = 0;
    for (let dd = 0; dd < 7; dd++) {
      const d = new Date(start); d.setDate(start.getDate() + wk * 7 + dd);
      const ws = byDay[key(d)] || [];
      n += ws.length;
      const cls = ['cday', ws.length ? 'on' : '', d.getTime() === today.getTime() ? 'today' : '', d > today ? 'future' : ''].filter(Boolean).join(' ');
      const tag = ws.length ? `<small>${esc(ws.map(label).filter(Boolean).join('+') || '•')}</small>` : '';
      cells += `<div class="${cls}"${ws.length ? ` data-day="${ws[ws.length - 1].id}"` : ''}><span>${d.getDate()}</span>${tag}</div>`;
    }
    total += n;
    rows += cells + `<div class="cweek${n >= goal ? ' full' : ''}">${n}/${goal}</div>`;
  }
  const streak = weekStreak(goal);
  return `<div class="card consist">
    <div class="consist-top"><b>Últimas 4 semanas</b><span class="muted">${total} ${total === 1 ? 'sesión' : 'sesiones'}${streak ? ` · ${ic('flame')} racha ${streak}` : ''}</span></div>
    <div class="cgrid">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<div class="chead">${x}</div>`).join('')}<div class="chead"></div>${rows}</div>
  </div>`;
}
const openHist = new Set(); // entrenamientos abiertos en el historial (solo en pantalla)
function renderHistory() {
  const v = $('#view');
  if (!state.workouts.length) { v.innerHTML = '<div class="card muted">Todavía no hay entrenamientos guardados.</div>'; return; }
  v.innerHTML = consistencyHtml() + [...state.workouts].reverse().map(w => {
    const vol = w.exercises.reduce((a, e) => a + e.sets.reduce((b, s) => b + (s.w || 0) * (s.r || 0), 0), 0);
    const nSets = w.exercises.reduce((a, e) => a + e.sets.length, 0);
    const open = openHist.has(w.id);
    return `<div class="card hist" id="hist-${w.id}">
      <div class="hist-head" data-hist="${w.id}">
        <div style="min-width:0"><h2>${esc(w.name || 'Entrenamiento')}</h2>
          <div class="muted">${fmtDate(w.start)}${w.end > w.start ? ' · ' + fmtDur(w.end - w.start) : ''} · ${nSets} series</div></div>
        <span class="muted">${ic(open ? 'up' : 'down')}</span>
      </div>
      ${open ? `<div class="muted" style="margin-top:10px">${Math.round(vol).toLocaleString('es')} ${unit()} volumen</div>
      ${w.exercises.map(e => `<div style="margin-top:8px"><b class="pic-title small">${picto(e.name)}<span>${esc(e.name)}</span></b>${e.sets.map(s => `<span class="pill">${s.w}${unit()} × ${s.r}</span>`).join('')}${e.comment ? `<div class="muted">${ic('comment')} ${esc(e.comment)}</div>` : ''}</div>`).join('')}
      <div style="margin-top:14px;text-align:right"><button class="btn small danger" data-del="${w.id}">Borrar entrenamiento</button></div>` : ''}
    </div>`;
  }).join('');
  v.querySelectorAll('[data-hist]').forEach(h => h.onclick = () => {
    const id = h.dataset.hist;
    openHist.has(id) ? openHist.delete(id) : openHist.add(id);
    render();
  });
  // Tocar un día entrenado en la grilla abre ese entrenamiento en el listado.
  v.querySelectorAll('[data-day]').forEach(c => c.onclick = () => {
    const id = c.dataset.day;
    openHist.add(id); render();
    const el = document.getElementById('hist-' + id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  v.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
    if (!confirm('¿Borrar este entrenamiento?')) return;
    state.workouts = state.workouts.filter(w => w.id !== b.dataset.del); save();
    Sync.queue('delete', b.dataset.del); Sync.run(); render();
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
    ${accountCard()}
    <div class="card">
      <h2>Respaldo manual</h2>
      <p class="muted">Exporta o importa un JSON (opcional, la nube ya respalda).</p>
      <button class="btn block" id="export">Exportar JSON</button>
      <button class="btn block" id="import" style="margin-top:8px">Importar JSON</button>
      <input type="file" id="file" accept="application/json" class="hidden">
    </div>
    ${notifyCard()}
    <div class="card"><button class="btn block" id="check-update">Buscar actualización</button></div>
    <div class="card muted">Versión ${APP_VERSION} · ${state.workouts.length} entrenamientos<br>Pantalla ${screen.height} · ventana ${window.innerHeight} · ${navigator.standalone ? 'app' : 'navegador'} · relleno barra ${getComputedStyle($('nav')).paddingBottom} · css ${getComputedStyle(document.documentElement).getPropertyValue('--css-v').trim() || 'viejo'}</div>`;
  bindAccount();
  if ($('#notify-on')) $('#notify-on').onclick = () => Notification.requestPermission().then(() => { notifyTimer(); render(); });
  $('#check-update').onclick = () => checkVersion(true);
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
    } catch { alert('Archivo inválido'); }
  };
}

function notifyCard() {
  const p = window.Notification ? Notification.permission : null;
  const txt = !p ? 'Este navegador no permite notificaciones. En iPhone, agrega la app a la pantalla de inicio y ábrela desde ahí.'
    : p === 'granted' ? 'Activadas: te avisamos cuando termina el descanso si no estás mirando la app.'
    : p === 'denied' ? 'Bloqueadas. Actívalas en los ajustes del teléfono para esta app.'
    : 'Recibe un aviso cuando termina el descanso aunque estés en otra app.';
  return `<div class="card"><h2>Aviso de descanso</h2><p class="muted">${txt}</p>
    ${p === 'default' ? '<button class="btn block" id="notify-on">Activar notificaciones</button>' : ''}</div>`;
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
    } catch (e) { msg(e.message); }
  };
}
const SYNC_LABEL = { idle: '', syncing: 'sincronizando', ok: 'al día', offline: 'sin conexión', error: 'error de sync', local: 'copia local, sin sincronizar' };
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

// ---------- Ajuste de viewport en la PWA de iOS ----------
function fixViewport() {
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  const gap = standalone ? Math.max(0, screen.height - window.innerHeight) : 0;
  const root = document.documentElement.style;
  root.setProperty('--vgap', gap + 'px');
  // En modo app el relleno bajo el menú es fijo (no depende de lo que reporte iOS): 16px, o 0 si iOS ya deja una franja.
  root.setProperty('--nav-pad', standalone ? (gap ? '0px' : '16px') : 'env(safe-area-inset-bottom)');
}
fixViewport();
if (state.active && state.timerEnd && Date.now() - state.timerEnd < 10 * 60000) startTimer(0, state.timerEnd);
window.addEventListener('resize', fixViewport);
window.addEventListener('orientationchange', () => setTimeout(fixViewport, 300));

// ---------- Chequeo de versión (no depende del service worker ni de la caché) ----------
let latestVersion = null;
async function checkVersion(manual) {
  try {
    const r = await fetch('version.json?t=' + Date.now(), { cache: 'no-store' });
    latestVersion = 'v' + (await r.json()).v;
  } catch { if (manual) alert('No se pudo revisar: sin conexión.'); return; }
  const pending = latestVersion !== APP_VERSION;
  $('#update').classList.toggle('hidden', !pending);
  if (pending) $('#update').textContent = `Nueva versión ${latestVersion} · toca para actualizar`;
  if (pending && !state.active && !manual) applyUpdate();   // sin entrenamiento en curso se actualiza sola
  if (manual && !pending) alert(`Ya tienes la última versión (${APP_VERSION}).`);
  if (manual && pending) applyUpdate();
}
async function applyUpdate() {
  save();
  try {
    if (window.caches) await Promise.all((await caches.keys()).map(k => caches.delete(k)));
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg) await reg.update().catch(() => {});
  } catch {}
  location.replace(location.pathname + '?u=' + Date.now());   // URL distinta: salta la caché HTTP del iPhone
}
$('#update').onclick = applyUpdate;
setInterval(checkVersion, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(); });
window.addEventListener('pageshow', () => checkVersion());

// ---------- Service worker (se actualiza solo) ----------
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.addEventListener('controllerchange', notifyTimer);   // SW nuevo: se le vuelve a pasar el timer
  navigator.serviceWorker.register('sw.js').then(reg => {
    setInterval(() => reg.update(), 60000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update(); });
  });
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // En pleno entrenamiento no se recarga: la versión nueva se aplica la próxima vez que abras la app.
    if (!reloaded && !state.active) { reloaded = true; location.reload(); }
  });
}

// Un entrenamiento sin ejercicios que lleva más de 30 min abierto es un resto de prueba: se descarta solo.
if (state.active && !state.active.exercises.length && Date.now() - state.active.start > 30 * 60000) {
  const ghost = state.active.id;
  state.active = null; state.timerEnd = null;
  Sync.queue('delete', ghost);
}
render();
Sync.run();
scheduleBackup();
