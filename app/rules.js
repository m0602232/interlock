// The learning rules: what to review, when, and what to suggest.
// Nothing here touches the screen, so tests/ can check it with Node.

export const INTERVALS = [1, 3, 7, 21, 60]; // days until a card returns, per box
export const DAILY_CARDS = 10;

// Dates are local "YYYY-MM-DD" text, so a day changes at your midnight.
export function day(date = new Date()) {
  const two = n => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
}
export function addDays(text, n) {
  const [y, m, d] = text.split('-').map(Number);
  return day(new Date(y, m - 1, d + n, 12));
}
export function daysBetween(a, b) {
  const t = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 864e5);
}

export function emptyState() {
  return {
    v: 1,
    lessons: {},   // id -> { done, screen, at }
    cards: {},     // "lesson/card" -> { box, due, hot, at }
    answers: [],   // { q, ok, sure, at }
    days: {},      // "YYYY-MM-DD" -> true when you studied
    checks: {},    // id -> { score, of, at, and for starting checks: v, rank, known }
    prefs: { phase: '', goal: '', own: '', weekly: 3, moment: '', at: 0 },
    backup: 0,
  };
}

// Cards enter the review pile the day after their lesson.
export function addCards(state, lessonId, cards, now = Date.now(), today = day()) {
  for (const c of cards) {
    const key = `${lessonId}/${c.id}`;
    state.cards[key] ??= { box: 0, due: addDays(today, 1), at: now };
  }
}

// What you missed comes first in your next review.
export function recordAnswer(state, q, ok, sure, cardKey, now = Date.now(), today = day()) {
  state.answers.push({ q, ok, sure, at: now });
  state.days[today] = true;
  if (!ok && cardKey) state.cards[cardKey] = { box: 0, due: today, hot: true, at: now };
}

// grade: 'missed' | 'good' | 'easy'
export function gradeCard(card, grade, now = Date.now(), today = day()) {
  const last = INTERVALS.length - 1;
  const box = grade === 'missed' ? 0 : Math.min(last, card.box + (grade === 'easy' ? 2 : 1));
  return { box, due: addDays(today, INTERVALS[box]), at: now, seen: today };
}

// Misses first, then the cards you know least, because those fade soonest. At most ten a day.
// exists: leaves out cards whose lesson has been removed
export function dueCards(state, today = day(), exists = () => true) {
  const left = DAILY_CARDS - Object.values(state.cards).filter(c => c.seen === today).length;
  return Object.entries(state.cards)
    .filter(([key, c]) => c.due <= today && exists(key))
    .sort(([, a], [, b]) => (b.hot ? 1 : 0) - (a.hot ? 1 : 0) || a.box - b.box || a.due.localeCompare(b.due))
    .slice(0, Math.max(0, left))
    .map(([key]) => key);
}

// Starting checks: one task per lesson. Right and sure brings a second, harder one on the same lesson.
// tasks: [{ id, level: 1 | 2, lesson }], answers: [{ id, level, lesson, ok, sure }] in the order given.
// fresh: lessons you have said are new to you. Returns nothing when there is enough to decide.
export function nextTask(tasks, answers, fresh = []) {
  const last = answers.at(-1);
  if (last && last.level === 1 && last.ok && last.sure) return tasks.find(t => t.lesson === last.lesson && t.level === 2);
  if (answers.length === 3 && answers.every(a => !a.ok)) return undefined; // clearly new, so stop asking
  return tasks.find(t => t.level === 1 && !fresh.includes(t.lesson) && !answers.some(a => a.lesson === t.lesson));
}

// A lesson counts as known only after two right answers that you were sure about.
export function knownLessons(answers) {
  const both = l => [1, 2].every(level => answers.some(a => a.lesson === l && a.level === level && a.ok && a.sure));
  return [...new Set(answers.map(a => a.lesson))].filter(both);
}

// Which extra explanations open by themselves: the simpler ones, none, or the deeper ones.
export function rank(answers, lessonCount) {
  if (knownLessons(answers).length >= lessonCount / 2) return 'ahead';
  return answers.filter(a => a.ok).length * 2 > answers.length ? 'middle' : 'start';
}

// Days studied since Monday.
export function thisWeek(state, today = day()) {
  const [y, m, d] = today.split('-').map(Number);
  const monday = addDays(today, -((new Date(y, m - 1, d, 12).getDay() + 6) % 7));
  return Object.keys(state.days).filter(x => x >= monday && x <= today).length;
}

export function awayFor(state, today = day()) {
  const last = Object.keys(state.days).filter(x => x < today).sort().pop();
  return last && !state.days[today] ? daysBetween(last, today) : 0;
}

// How often you are right when you feel sure, and when you guess.
// asked: leaves out tasks where the app never asked how sure you were
export function calibration(state, asked = () => true) {
  const part = sure => {
    const list = state.answers.filter(a => a.sure === sure && asked(a.q));
    return { n: list.length, right: list.filter(a => a.ok).length };
  };
  return { sure: part(true), guess: part(false) };
}

// Joins progress from two devices or a backup. The newer entry wins, and nothing is lost.
export function merge(a, b) {
  const out = emptyState();
  const newer = (x = {}, y = {}) => {
    const res = { ...x };
    for (const [k, v] of Object.entries(y)) if (!res[k] || (v.at ?? 0) > (res[k].at ?? 0)) res[k] = v;
    return res;
  };
  for (const k of ['cards', 'checks']) out[k] = newer(a[k], b[k]);
  out.lessons = newer(a.lessons, b.lessons);
  for (const id of Object.keys(out.lessons)) { // finished stays finished
    const done = a.lessons?.[id]?.done || b.lessons?.[id]?.done;
    if (done) out.lessons[id] = { ...out.lessons[id], done };
  }
  const seen = new Set();
  out.answers = [...(a.answers ?? []), ...(b.answers ?? [])]
    .filter(x => { const k = x.q + x.at; return !seen.has(k) && seen.add(k); })
    .sort((x, y) => x.at - y.at);
  out.days = { ...a.days, ...b.days };
  out.prefs = { ...out.prefs, ...((b.prefs?.at ?? 0) > (a.prefs?.at ?? 0) ? b.prefs : a.prefs) };
  out.backup = Math.max(a.backup ?? 0, b.backup ?? 0);
  return out;
}

// Refuses a pasted text that isn't a backup from this app.
export function readBackup(text) {
  const s = JSON.parse(text);
  const isMap = x => x && typeof x === 'object' && !Array.isArray(x);
  if (s?.v !== 1 || !isMap(s.lessons) || !isMap(s.cards) || !isMap(s.days) || !Array.isArray(s.answers)) throw new Error('not a backup');
  const date = /^\d{4}-\d\d-\d\d$/;
  for (const c of Object.values(s.cards)) if (!Number.isInteger(c?.box) || !INTERVALS[c.box] || !date.test(c.due)) throw new Error('bad card');
  return merge(emptyState(), s);
}
