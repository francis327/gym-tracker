// Rutina PPL · Bloque 1 (12 semanas). El detalle y las reglas están en data/rutina-ppl.md (local).
// "week" = número de veces que ya hiciste ese día en este bloque + 1.

const spread = (total, sets) => Array.from({ length: sets }, (_, i) => Math.floor(total / sets) + (i < total % sets ? 1 : 0));
// Series de aproximación en kg (redondeadas a 2,5): barra×8, 50%×4, 70%×2, 85%×1.
const r25 = x => Math.round(x / 2.5) * 2.5;
const kgTxt = x => String(x).replace('.', ',');
const warmup = w => `Aproximación: barra × 8 · ${kgTxt(r25(w * 0.5))} kg × 4 · ${kgTxt(r25(w * 0.7))} kg × 2 · ${kgTxt(r25(w * 0.85))} kg × 1`;
const BENCH = [[57.5, 6], [60, 6], [62.5, 6], [65, 6], [67.5, 6], [67.5, 7], [70, 6], [70, 7], [72.5, 6], [72.5, 7], [75, 6], [75, 7]];

const ROUTINE = {
  block: 'b1',
  weeks: 12,
  order: ['pull', 'legs', 'push'],
  days: {
    pull: {
      name: 'Pull',
      exercises: [
        { name: 'Dominadas', main: true, rest: 120, note: 'Estrictas, brazos estirados abajo. Lo que falte, con banda.',
          plan: wk => { const t = wk === 12 ? 30 : 17 + wk; return { target: `Total ${t} reps en 5 series`, sets: spread(t, 5).map(r => ({ w: 0, r })) }; } },
        { name: 'Remo unilateral con mancuerna', sets: 3, reps: [8, 12], rest: 90, start: 25 },
        { name: 'Remo sentado en máquina de cables', alts: ['Remo sentado en máquina de cables', 'Remo sentado en rack'], starts: { 'Remo sentado en máquina de cables': 60, 'Remo sentado en rack': 40 }, sets: 3, reps: [10, 12], rest: 90, start: 60 },
        { name: 'Curl con barra', sets: 3, reps: [8, 10], rest: 60, start: 25, superset: 'A1 · superserie con elevación de rodillas' },
        { name: 'Elevación de rodillas colgado', sets: 3, reps: [8, 12], rest: 60, start: 0, superset: 'A2' },
        { name: 'Curl martillo', sets: 2, reps: [10, 12], rest: 60, start: 10 },
      ],
    },
    legs: {
      name: 'Legs',
      exercises: [
        { name: 'Sentadilla', main: true, rest: 150,
          plan: wk => { const w = 70 + 2.5 * (wk - 1); return { target: `4 × 6 · ${w} kg`, note: warmup(w), sets: Array(4).fill(0).map(() => ({ w, r: 6 })) }; } },
        { name: 'Peso muerto rumano', sets: 3, reps: [8, 8], rest: 120, start: 60 },
        { name: 'Curl femoral acostado', sets: 3, reps: [10, 12], rest: 60, start: 45, superset: 'A1 · superserie con extensión de cuádriceps' },
        { name: 'Extensión de cuádriceps', sets: 3, reps: [10, 12], rest: 60, start: 70, superset: 'A2' },
        { name: 'Pantorrillas sentado', sets: 3, reps: [10, 15], rest: 60, start: 45, superset: 'B1 · superserie con crunch en polea' },
        { name: 'Crunch en polea', sets: 3, reps: [10, 12], rest: 60, start: 55, superset: 'B2' },
      ],
    },
    push: {
      name: 'Push',
      exercises: [
        { name: 'Press banca', main: true, rest: 120,
          plan: wk => { const [w, r] = BENCH[wk - 1]; return { target: `4 × ${r} · ${w} kg`, note: warmup(w), sets: Array(4).fill(0).map(() => ({ w, r })) }; } },
        { name: 'Press militar con mancuernas', sets: 3, reps: [8, 12], rest: 90, start: 15 },
        { name: 'Fondos', rest: 90,
          plan: wk => { const t = 12 + wk; return { target: `Total ${t} reps en 3 series`, sets: spread(t, 3).map(r => ({ w: 0, r })) }; } },
        { name: 'Elevaciones laterales', sets: 3, reps: [12, 15], rest: 60, start: 6, superset: 'A1 · superserie con extensión de tríceps' },
        { name: 'Extensión de tríceps con cuerda', sets: 3, reps: [10, 12], rest: 60, start: 40, superset: 'A2' },
      ],
    },
  },
};

// Plan completo del bloque, expandido semana a semana (se guarda en la nube; no se muestra).
function programSnapshot() {
  const days = {};
  for (const id of ROUTINE.order) {
    const d = ROUTINE.days[id];
    days[id] = { name: d.name, exercises: d.exercises.map(def => {
      const base = { name: def.name, main: !!def.main, rest: def.rest };
      if (def.alts) base.alts = def.alts;
      if (def.superset) base.superset = def.superset;
      if (def.note) base.note = def.note;
      if (def.plan) {
        base.weeks = Array.from({ length: ROUTINE.weeks }, (_, i) => { const p = def.plan(i + 1); return { week: i + 1, target: p.target, warmup: p.note || null, sets: p.sets }; });
      } else {
        Object.assign(base, { sets: def.sets, reps: def.reps, start_kg: def.start, progression: 'doble progresión: al completar todas las series en el tope del rango, subir el peso y volver al piso del rango' });
      }
      return base;
    }) };
  }
  return { block: ROUTINE.block, weeks: ROUTINE.weeks, order: ROUTINE.order, days };
}
// Copia fija de lo planificado para una sesión, tomada al empezar.
function planSnapshot(dayId, exercises) {
  return { block: ROUTINE.block, day: dayId, week: routineWeek(dayId), saved_at: new Date().toISOString(),
    exercises: exercises.map(e => ({ name: e.name, main: !!e.main, rest: e.rest, target: e.target, info: e.info || '',
      ...(e.alts ? { alts: e.alts } : {}), sets: e.sets.map(s => ({ w: s.w, r: s.r })) })) };
}
function routineWeek(dayId) {
  const done = state.workouts.filter(w => w.block === ROUTINE.block && w.routine === dayId).length;
  return Math.min(done + 1, ROUTINE.weeks);
}
function nextRoutineDay() {
  const last = [...state.workouts].reverse().find(w => w.block === ROUTINE.block && w.routine);
  if (!last) return ROUTINE.order[0];
  return ROUTINE.order[(ROUTINE.order.indexOf(last.routine) + 1) % ROUTINE.order.length];
}
// Entre las variantes de un ejercicio, parte con la última que hiciste.
function pickAlt(alts) {
  for (let i = state.workouts.length - 1; i >= 0; i--) {
    const ex = state.workouts[i].exercises.find(e => alts.includes(e.name));
    if (ex) return ex.name;
  }
  return alts[0];
}
function buildRoutineExercises(dayId) {
  const wk = routineWeek(dayId);
  return ROUTINE.days[dayId].exercises.map(def => {
    const info = [def.superset, def.note].filter(Boolean).join(' · ');
    if (def.plan) {
      const p = def.plan(wk);
      return { name: def.name, rest: def.rest, target: p.target, info: [info, p.note].filter(Boolean).join(' · '), main: !!def.main, sets: p.sets.map(s => ({ ...s, done: false })) };
    }
    const name = def.alts ? pickAlt(def.alts) : def.name;
    const [lo, hi] = def.reps;
    const target = `${def.sets} × ${lo === hi ? lo : `${lo}–${hi}`}`;
    const prev = lastPerformance(name);
    let sets;
    if (prev && prev.length) {
      sets = Array.from({ length: def.sets }, (_, i) => { const p = prev[i] || prev[prev.length - 1]; return { w: p.w, r: p.r, done: false }; });
    } else {
      const w0 = def.starts && def.starts[name] != null ? def.starts[name] : def.start;
      sets = Array.from({ length: def.sets }, () => ({ w: w0, r: lo, done: false }));
    }
    return { name, rest: def.rest, target, info, sets, ...(def.alts ? { alts: def.alts } : {}), ...(def.starts ? { starts: def.starts } : {}) };
  });
}
