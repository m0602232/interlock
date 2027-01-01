// Checks every lesson file and says in plain words what to fix.
// Run it with: node checks/validate.mjs
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { parseLesson } from '../app/content.js';

const problems = [];
const index = JSON.parse(readFileSync('lessons/index.json', 'utf8'));
const listed = [index.start, ...index.lessons, ...index.missions, ...index.final];
const ids = new Map();

for (const dir of ['lessons', 'missions', 'checks'])
  for (const f of readdirSync(dir)) if (f.endsWith('.md') && !listed.includes(`${dir}/${f}`)) problems.push(`${dir}/${f}: not listed in lessons/index.json, so nobody will see it`);

for (const path of listed) {
  const say = text => problems.push(`${path}: ${text}`);
  if (!existsSync(path)) { say('listed in lessons/index.json, but the file is missing'); continue; }
  let l;
  try { l = parseLesson(readFileSync(path, 'utf8')); } catch (e) { say(`can't be read. ${e.message}`); continue; }
  const check = l.kind === 'check', lesson = index.lessons.includes(path), mission = index.missions.includes(path);

  for (const k of ['id', 'title', 'minutes', ...(check ? [] : ['short', 'can', 'sources'])]) if (!l[k]) say(`"${k}" is missing at the top`);
  if (!/^[a-z0-9-]+$/.test(l.id ?? '')) say(`id "${l.id}" may only have small letters, numbers and hyphens`);
  if (ids.has(l.id)) say(`id "${l.id}" is already used by ${ids.get(l.id)}`);
  ids.set(l.id, path);
  if (!l.screens.length) say('has no text. Start each screen with "## Heading"');
  if (lesson) for (const g of ['machine', 'sensor', 'tool']) if (!l.yours?.[g]) say(`"yours" has no line for "${g}"`);

  const unique = (list, what) => list.forEach((x, i) => { if (!x.id) say(`${what} ${i + 1} has no id`); else if (list.findIndex(y => y.id === x.id) !== i) say(`two ${what}s have the id "${x.id}"`); });
  unique(l.questions, 'question'); unique(l.cards, 'card');
  for (const q of l.questions) {
    const at = `question "${q.id}"`;
    if (!q.ask) say(`${at} has no "ask"`);
    if (q.kind === 'explain') { if (!q.model) say(`${at} needs a "model" answer to compare with`); }
    else {
      if (!Array.isArray(q.options) || q.options.length < 2) say(`${at} needs at least two options`);
      else {
        if (!(q.answer >= 1 && q.answer <= q.options.length)) say(`${at}: answer is ${q.answer}, but there are ${q.options.length} options`);
        if (q.options.some(o => typeof o !== 'string')) say(`${at}: put quotation marks around options such as "TRUE" or "10"`);
      }
      for (const k of Object.keys(q.wrong ?? {})) if (!(q.options?.[k - 1]) || +k === q.answer) say(`${at}: "wrong" explains option ${k}, which isn't a wrong option`);
      if (!q.why) say(`${at} has no "why"`);
    }
    if (q.card && !l.cards.some(c => c.id === q.card)) say(`${at} points to the card "${q.card}", which doesn't exist`);
    if (q.lesson && !index.lessons.some(p => p.endsWith(`/${q.lesson}.md`))) say(`${at} points to the lesson "${q.lesson}", which doesn't exist`);
  }
  for (const c of l.cards) if (!c.front || !c.back) say(`card "${c.id}" needs both "front" and "back"`);

  const parts = l.screens.flatMap(s => s.parts), asked = parts.filter(p => p.type === 'ask').map(p => p.id);
  for (const id of asked) if (!l.questions.some(q => q.id === id)) say(`[[ask:${id}]] has no matching question at the top`);
  if (!check) for (const q of l.questions) if (!asked.includes(q.id)) say(`question "${q.id}" is never shown. Add [[ask:${q.id}]] to the text`);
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

if (problems.length) { console.error(`${problems.length} to fix:\n\n- ${problems.join('\n- ')}`); process.exit(1); }
console.log(`All good. Checked ${listed.length} files.`);
