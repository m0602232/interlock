// Checks every lesson file and says in plain words what to fix.
// Run it with: node checks/validate.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { parseLesson } from '../app/content.js';

const problems = [];
const index = JSON.parse(readFileSync('lessons/index.json', 'utf8'));
const all = k => index.phases.flatMap(p => p[k]);
const lessonPaths = all('lessons'), missionPaths = all('missions');
const listed = [...all('start'), ...lessonPaths, ...missionPaths, ...all('final')];
const ids = new Map();

let choices = 0, longest = 0; // a right answer that is always the longest gives itself away
const exampleIds = index.examples.map(p => parseLesson(readFileSync(p, 'utf8')).id);
for (const dir of ['lessons', 'missions', 'checks'])
  for (const f of readdirSync(dir)) if (f.endsWith('.md') && !listed.includes(`${dir}/${f}`)) problems.push(`${dir}/${f}: not listed in lessons/index.json, so nobody will see it`);

for (const path of listed) {
  const say = text => problems.push(`${path}: ${text}`);
  if (!existsSync(path)) { say('listed in lessons/index.json, but the file is missing'); continue; }
  let l;
  try { l = parseLesson(readFileSync(path, 'utf8')); } catch (e) { say(`can't be read. ${e.message}`); continue; }
  const check = l.kind === 'check', lesson = lessonPaths.includes(path), mission = missionPaths.includes(path);

  for (const k of ['id', 'title', 'minutes', ...(check ? [] : ['short', 'can', 'sources'])]) if (!l[k]) say(`"${k}" is missing at the top`);
  if (!/^[a-z0-9-]+$/.test(l.id ?? '')) say(`id "${l.id}" may only have small letters, numbers and hyphens`);
  if (ids.has(l.id)) say(`id "${l.id}" is already used by ${ids.get(l.id)}`);
  ids.set(l.id, path);
  if (l.example && !exampleIds.includes(l.example)) say(`example "${l.example}" doesn't exist in examples/`);
  if (l.example && !check && !l.scene) say('has an example but no "scene": say what has happened and what the learner wants');
  if (!check && !l.example) for (const id of exampleIds) if (readFileSync(path, 'utf8').includes(id)) say(`mentions ${id} without introducing it. Add "example: ${id}" at the top`);
  if (!l.screens.length) say('has no text. Start each screen with "## Heading"');
  if (lesson) for (const g of ['machine', 'sensor', 'tool']) if (!l.yours?.[g]) say(`"yours" has no line for "${g}"`);

  const unique = (list, what) => list.forEach((x, i) => { if (!x.id) say(`${what} ${i + 1} has no id`); else if (list.findIndex(y => y.id === x.id) !== i) say(`two ${what}s have the id "${x.id}"`); });
  unique(l.questions, 'question'); unique(l.cards, 'card');
  for (const q of l.questions) {
    const at = `question "${q.id}"`;
    if (!q.ask) say(`${at} has no "ask"`);
    if (q.kind === 'explain') { if (!q.model) say(`${at} needs a "model" answer to compare with`); }
    else if (q.kind === 'line') {
      const n = (q.code ?? '').replace(/\n$/, '').split('\n').length;
      for (const a of [q.answer].flat()) if (!(a >= 1 && a <= n)) say(`${at}: answer is line ${a}, but the code has ${n} lines`);
      if (!q.why) say(`${at} has no "why"`);
    } else {
      if (!Array.isArray(q.options) || q.options.length < 2) say(`${at} needs at least two options`);
      else {
        if (!(q.answer >= 1 && q.answer <= q.options.length)) say(`${at}: answer is ${q.answer}, but there are ${q.options.length} options`);
        if (q.options.some(o => typeof o !== 'string')) say(`${at}: put quotation marks around options such as "TRUE" or "10"`);
      }
      for (const k of Object.keys(q.wrong ?? {})) if (!(q.options?.[k - 1]) || +k === q.answer) say(`${at}: "wrong" explains option ${k}, which isn't a wrong option`);
      if (!q.why) say(`${at} has no "why"`);
    }
    if (check && !q.scene) say(`${at} needs a "scene". In a check people have read nothing before it, so say what the program is for and what has happened`);
    if (check && q.code && !['words', 'table'].includes(q.lang) && !(q.read?.length)) say(`${at} shows code, so it needs "read", a list of what its parts mean`);
    if (q.options && !mission) for (let k = 1; k <= q.options.length; k++) if (k !== q.answer && !q.wrong?.[k]) say(`${at}: say in "wrong" why somebody might choose option ${k}, and what they overlooked`);
    if (/^(So )?[Ww]hat (do|should) you (do|ask|look at|assume)( [a-z]+)?( [a-z]+)?\?/.test(q.ask ?? '') && q.options) say(`${at} asks for good advice, so people can guess what you want to hear. Ask what happens, and let them work it out`);
    if (q.lang === 'table') for (const t of q.code.split('\n')) if (t.length > 39) say(`${at}: a table line is too wide for a phone (${t.length} characters, at most 39): ${t}`);
    if (/\bfor \w in\b/.test(q.code ?? '')) say(`${at}: give the loop variable a real name instead of one letter`);
    if (q.card && !l.cards.some(c => c.id === q.card)) say(`${at} points to the card "${q.card}", which doesn't exist`);
    if (l.adaptive && !(q.level >= 1 && q.level <= 2 && q.lesson)) say(`${at} needs a "level", 1 or 2, and a "lesson"`);
    if (/\b(the )?(first|second|third|last) (one|option|answer)\b/i.test(q.why ?? '') && q.options) say(`${at}: "why" points to an option by its place, but the app shuffles them`);
    if (q.lesson && !lessonPaths.some(p => p.endsWith(`/${q.lesson}.md`))) say(`${at} points to the lesson "${q.lesson}", which doesn't exist`);
  }
  if (check && index.phases[0].final.concat(index.phases[0].start).includes(path) && !l.example) say('needs an "example": one program that all its tasks are about');
  if (l.adaptive) {
    const own = index.phases.find(p => p.start === path).lessons.map(p => parseLesson(readFileSync(p, 'utf8')).id);
    for (const id of own) for (const level of [1, 2]) if (l.questions.filter(q => q.lesson === id && q.level === level).length !== 1) say(`needs exactly one task of level ${level} for the lesson "${id}"`);
    if (!Array.isArray(l.before)) say('needs "before", a list of questions about experience');
    else for (const o of l.before.flatMap(b => b.options)) if (o.new && o.new !== 'all') for (const id of o.new) if (!own.includes(id)) say(`"before" names the lesson "${id}", which isn't in this phase`);
  } else if (check) for (const q of l.questions) if (!q.lesson) say(`question "${q.id}" needs a "lesson", so that the app can suggest it again`);
  if (lesson) for (const q of l.questions) if (q.kind === 'explain' && !(q.points?.length >= 2)) say(`question "${q.id}" needs "points", the 2 or 3 things a good answer contains`);
  for (const q of l.questions) if (q.options) { choices++; if (String(q.options[q.answer - 1]).length >= Math.max(...q.options.map(o => String(o).length))) longest++; }
  for (const c of l.cards) if (!c.front || !c.back) say(`card "${c.id}" needs both "front" and "back"`);

  const parts = l.screens.flatMap(s => s.parts), asked = parts.filter(p => p.type === 'ask').map(p => p.id);
  for (const id of asked) if (!l.questions.some(q => q.id === id)) say(`[[ask:${id}]] has no matching question at the top`);
  if (!check) for (const q of l.questions) if (!asked.includes(q.id)) say(`question "${q.id}" is never shown. Add [[ask:${q.id}]] to the text`);
  for (const p of parts) for (const m of (p.text ?? '').matchAll(/```text\n([\s\S]*?)```/g)) for (const t of m[1].split('\n')) if (!check && /\S  +\S/.test(t) && t.length > 39) say(`this line is too wide for a phone (${t.length} characters, at most 39): ${t}`);
  for (const p of parts) {
    if (p.type === 'circuit' && !['and', 'or', 'stopped'].includes(p.id)) say(`[[circuit:${p.id}]] is not one of and, or, stopped`);
    if (!p.text) continue;
    const plain = p.text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    if (/\[\[|:::/.test(plain)) say('a [[...]] or ::: mark is not on a line of its own, or is not closed');
    if (/<\/?[a-z!]/i.test(plain)) say('contains HTML. Use Markdown instead');
    if (/javascript:/i.test(plain)) say('contains a javascript: link');
  }
  if ((lesson || mission) && !(l.sources ?? []).every(s => /^https:\/\//.test(s))) say('every source must start with https://');
}

// Every file the app loads must be in the offline copy.
const sw = readFileSync('sw.js', 'utf8');
for (const dir of ['app', 'vendor', 'fonts']) for (const f of readdirSync(dir)) if (/\.(js|woff2)$/.test(f) && !sw.includes(`'${dir}/${f}'`)) problems.push(`sw.js: add '${dir}/${f}' to the list, or the app will break offline`);

if (longest / choices > 0.4) problems.push(`the right answer is the longest option in ${longest} of ${choices} questions, so people can guess it. Keep it under 40 percent`);

if (problems.length) { console.error(`${problems.length} to fix:\n\n- ${problems.join('\n- ')}`); process.exit(1); }
console.log(`All good. Checked ${listed.length} files. The right answer is the longest option in ${longest} of ${choices} questions.`);
