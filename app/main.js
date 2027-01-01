// The screens. Each address after # is one screen: #lesson-hal, #review, #me ...
import { marked } from '../vendor/marked.js';
import { parseLesson } from './content.js';
import { circuit } from './circuit.js';
import * as store from './store.js';
import * as rules from './rules.js';

const main = document.querySelector('main');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
// The last step: inside `code`, marked escapes our escapes once more, and > would show as &#62;
const inline = s => marked.parseInline(esc(s).replace(/&#39;/g, "'").replace(/&#34;/g, '"')).replace(/&amp;#(\d+);/g, '&#$1;');
const S = () => store.state;
const file = {}; // id -> lesson
const examples = {}; // id -> the example program that lessons share
let index;

const GOALS = {
  machine: 'Build or improve a CNC machine',
  sensor: 'Connect sensors and automation',
  tool: 'Make a tool and share it',
};

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function show(...nodes) {
  main.replaceChildren(...nodes.filter(Boolean));
  scrollTo(0, 0);
  const h = main.querySelector('h1');
  if (h && started) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
  restoreDrafts();
}
let started = false;

/* ---------- what is next ---------- */
// The phase you are studying. Each has its own starting check, lessons, missions and final checks.
const phase = () => index.phases.find(p => p.id === S().prefs.phase) ?? index.phases[0];
const phaseOf = l => index.phases.find(p => pathsOf(p).includes(l.path));
const pathsOf = p => [p.start, ...p.lessons, ...p.missions, ...p.final];
const lessons = (p = phase()) => p.lessons.map(byPath), missions = (p = phase()) => p.missions.map(byPath);
const entry = (p = phase()) => S().checks[byPath(p.start).id];
const due = () => rules.dueCards(S(), rules.day(), findCard);
const byPath = p => Object.values(file).find(f => f.path === p);
const done = id => !!S().lessons[id]?.done;
// Version 1 of the starting check was too generous, so its answers don't count any more.
const knows = l => { const e = entry(phaseOf(l)); return e?.v === 2 && e.known.includes(l.id); };
const nextLesson = () => lessons().find(l => !done(l.id) && !knows(l));
const ready = () => !nextLesson();
function finalState(i) {
  const [a] = phase().final.map(byPath);
  if (i === 0) return ready() ? 'open' : 'Opens when the lessons are done';
  const first = S().checks[a.id];
  if (!first) return 'Opens a week after part 1';
  const left = 7 - rules.daysBetween(rules.day(new Date(first.at)), rules.day());
  return left <= 0 ? 'open' : `Opens in ${left} ${left === 1 ? 'day' : 'days'}`;
}

/* ---------- home ---------- */
function wiring() {
  // Each lesson is a part on one wire. The wire turns yellow as far as you have come.
  const ls = lessons(), six = ls.length > 4;
  const pos = six ? [[62, 52], [180, 52], [298, 52], [298, 138], [180, 138], [62, 138]] : [[62, 52], [180, 52], [298, 52], [180, 138]];
  const now = nextLesson();
  const wires = ['M0 52H62', 'M62 52H180', 'M180 52H298', `M298 52H342V138H${six ? 298 : 180}`, 'M298 138H180', 'M180 138H62'];
  const all = ls.every(l => done(l.id) || knows(l)), last = pos[ls.length - 1][0];
  const lit = l => done(l.id) || knows(l);
  return `<svg class="wiring" viewBox="0 0 360 216" role="group" aria-label="The lessons of this phase">
    ${ls.map((l, i) => `<path class="wire ${lit(l) ? 'on' : ''}" d="${wires[i]}"/>`).join('')}
    <path class="wire ${all ? 'on' : ''}" d="M${last} 138H18V196H60"/>
    ${ls.map((l, i) => {
      const [x, y] = pos[i], c = lit(l) ? 'on' : l === now ? 'now' : '';
      const w = Math.max(74, l.short.length * 7.6 + 16);
      return `<a href="#lesson-${l.id}" class="part ${c}" aria-label="${esc(l.title)}${done(l.id) ? ', done' : knows(l) ? ', probably known' : ''}">
        <rect x="${x - w / 2}" y="${y - 23}" width="${w}" height="46" rx="5"/><text x="${x}" y="${y + 5}" text-anchor="middle">${esc(l.short)}</text></a>`;
    }).join('')}
    <g class="lamp ${all ? 'on' : ''}"><circle cx="72" cy="196" r="12"/><text x="96" y="201">${all ? 'All signals are on' : 'All on, then the check opens'}</text></g>
  </svg>`;
}

function home() {
  // One review a day is enough, so the front page doesn't ask for a second one.
  const s = S(), cards = Object.values(s.cards).some(c => c.seen === rules.day()) ? [] : due(), next = nextLesson(), away = rules.awayFor(s), ph = phase();
  const fresh = entry()?.v !== 2 && !lessons().some(l => s.lessons[l.id]);
  const finals = ph.final.map(byPath).map((f, i) => ({ f, st: finalState(i), r: s.checks[f.id] }));
  const openFinal = finals.find(x => x.st === 'open' && !x.r);
  let go;
  if (fresh) go = [`#check-${byPath(ph.start).id}`, 'Find your starting point', 'A few tasks that adapt to you, 3 to 15 minutes'];
  else if (cards.length && (away > 6 || !next && !openFinal)) go = ['#review', away > 6 ? 'Warm up with a few cards' : 'Review your cards', `${cards.length} ${cards.length === 1 ? 'card' : 'cards'}, about ${Math.max(1, Math.ceil(cards.length / 3))} min`];
  else if (openFinal) go = [`#check-${openFinal.f.id}`, openFinal.f.title, 'Five new problems, about 8 minutes'];
  else if (next) go = [`#lesson-${next.id}`, s.lessons[next.id]?.screen ? 'Continue' : 'Start', `${next.title}${/[a-z]$/.test(next.title) ? '.' : ''} About ${Math.max(1, Math.round(next.minutes * (1 - (s.lessons[next.id]?.screen ?? 0) / next.screens.length)))} min${s.lessons[next.id]?.screen ? ' left' : ''}`];
  else go = ['#missions', 'Try it for real', 'The missions, on your phone or PC'];
  const week = rules.thisWeek(s), goal = s.prefs.weekly;
  const can = index.phases.flatMap(p => [...lessons(p), ...missions(p)]).filter(l => done(l.id)).map(l => l.can);
  const goalText = s.prefs.own || GOALS[s.prefs.goal];
  show(el(`<div>
    <section class="field"><div class="wrap hero">
      <div><h1>${away > 6 ? 'Welcome back' : esc(ph.title)}</h1>
        ${away > 6 ? `<p>It has been ${away} days. Nothing is lost, and there is nothing to catch up on.</p>` : goalText ? `<p>Your goal: ${esc(goalText)}</p>` : `<p>${esc(ph.about)}</p>`}
        <a class="go" href="${go[0]}"><b>${esc(go[1])}</b><span>${esc(go[2])}</span></a>
        ${!fresh && cards.length && go[0] !== '#review' ? `<a class="alt" href="#review-few">Tired today? ${cards.length === 1 ? 'One card is' : `${Math.min(3, cards.length)} cards are`} enough</a>` : ''}
        ${fresh ? `<a class="alt" href="#lesson-${lessons()[0].id}">Skip that and start with lesson one</a>` : ''}
      </div>${wiring()}
    </div></section>
    <div class="wrap cols">
      <section><h2>This week</h2>
        <div class="week" role="img" aria-label="${week} of ${goal} days">${Array.from({ length: Math.max(goal, week) }, (_, i) => `<i class="${i < week ? 'on' : ''}"></i>`).join('')}</div>
        <p>${week >= goal ? `${week} days of study. That was your target.` : `${week} of ${goal} days.`} ${s.prefs.moment ? `Your moment: ${esc(s.prefs.moment)}.` : '<a href="#me">Choose a fixed moment</a> and it gets easier to start.'}</p>
      </section>
      <section><h2>What you have covered</h2>
        ${can.length ? `<ul class="can">${can.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '<p>Each lesson adds one thing here.</p>'}
      </section>
      <section><h2>Lessons</h2><ul class="list">${lessons().map(l => row(`#lesson-${l.id}`, l.title, done(l.id) ? 'Done' : knows(l) ? 'Probably known' : `${l.minutes} min`, done(l.id))).join('')}</ul>
        ${entry() && !fresh ? `<p><a href="#check-${byPath(ph.start).id}">Find your starting point again</a></p>` : ''}</section>
      <section id="pc"><h2>Missions</h2><p>Here you do it for real. They never hold up the lessons.</p>
        <ul class="list">${missions().map(l => row(`#mission-${l.id}`, l.title, done(l.id) ? 'Done' : `${l.where ?? 'PC'}, ${l.minutes} min`, done(l.id))).join('')}</ul>
        ${finals.length ? '<h2>Does it stick?</h2>' : ''}
        <ul class="list">${finals.map(({ f, st, r }) => r ? row(`#check-${f.id}`, f.title, `${r.score} of ${r.of}`, true) : st === 'open' ? row(`#check-${f.id}`, f.title, 'Open', false) : `<li class="shut"><span>${esc(f.title)}</span><small>${st}</small></li>`).join('')}</ul>
      </section>
      <section class="wide"><h2>Phases</h2><p>Each phase has its own starting point, so you can skip what you know.</p>
        <ul class="list">${index.phases.map(p => `<li><a href="#phase-${p.id}"><span><b>${esc(p.title)}</b><br>${esc(p.about)}</span><small class="${p === ph ? 'ok' : ''}">${p === ph ? 'Studying now' : entry(p) ? 'Continue' : 'Open'}</small></a></li>`).join('')}
        ${index.later.map(t => `<li class="shut"><span>${esc(t)}</span><small>Planned</small></li>`).join('')}</ul></section>
    </div></div>`));
}
const row = (href, title, note, ok) => `<li><a href="${href}"><span>${esc(title)}</span><small class="${ok ? 'ok' : ''}">${esc(note)}</small></a></li>`;

/* ---------- lesson and mission ---------- */
function lessonView(l, at) {
  const rec = S().lessons[l.id], n = l.screens.length;
  const i = Math.min(at ?? (rec?.done ? 0 : rec?.screen ?? 0), n - 1), sc = l.screens[i];
  const page = el(`<article class="lesson">
    <header class="field"><div class="wrap narrow">
      <p>${esc(l.title)}</p><div class="bar" role="progressbar" aria-label="Lesson progress" aria-valuemin="1" aria-valuemax="${n}" aria-valuenow="${i + 1}"><i style="width:${(i + 1) / n * 100}%"></i></div>
      <h1>${esc(sc.title)}</h1></div></header>
    <div class="wrap narrow body"></div>
    <nav class="wrap narrow steps">${i ? '<button type="button" class="back">Back</button>' : '<a class="back" href="#home">Close</a>'}<button type="button" class="next"></button></nav>
  </article>`);
  const body = page.querySelector('.body'), next = page.querySelector('.next');
  const rank = entry(phaseOf(l))?.rank;
  let open = 0;
  const label = () => { next.textContent = open ? 'Skip for now' : i === n - 1 ? 'Finish' : 'Next'; next.classList.toggle('quiet', open > 0); };
  const ex = examples[l.example];
  if (ex) body.append(...(i ? [exampleAgain(ex, l.scene)] : [exampleCard(ex, l.scene)]));
  for (const p of sc.parts) {
    if (p.type === 'text') body.append(prose(p.text));
    else if (p.type === 'circuit') body.append(circuit(p.id));
    else if (p.type === 'ask') {
      // After a break you can go straight on, without answering again
      const before = !rec?.done && S().answers.some(a => a.q === `${l.id}/${p.id}`);
      let waiting = !before;
      if (waiting) open++;
      const box = question(l, l.questions.find(q => q.id === p.id), () => { if (waiting) open--; waiting = false; label(); });
      if (before) box.prepend(el('<p class="before">You have answered this already. Answer again, or just go on.</p>'));
      body.append(box);
    }
    else { const d = el(`<details class="more" ${p.type === (rank === 'start' ? 'simpler' : rank === 'ahead' ? 'deeper' : '') ? 'open' : ''}><summary>${esc(p.title ?? (p.type === 'simpler' ? 'Explain it more simply' : 'Go deeper'))}</summary></details>`); d.append(prose(p.text)); body.append(d); }
  }
  if (n > 4 && i === Math.ceil(n / 2) - 1) body.append(el('<p class="half">Halfway. You can stop here and continue another day.</p>'));
  label();
  const move = k => { S().lessons[l.id] = { ...S().lessons[l.id], screen: k, at: Date.now() }; store.save(); lessonView(l, k); };
  page.querySelector('button.back')?.addEventListener('click', () => move(i - 1));
  next.onclick = () => (i < n - 1 ? move(i + 1) : missions(phaseOf(l)).includes(l) ? didYou(l) : finish(l));
  show(page);
}

// Reading a mission isn't doing it.
function didYou(l) {
  const page = el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>${esc(l.title)}</p><h1>Did you do it, or read it?</h1></div></header>
    <div class="wrap narrow body"><p>Both are fine. Only the first one counts as done.</p><div class="options"><button type="button" class="did">I did all the steps</button><a class="only" href="#home">I only read it</a></div></div></article>`);
  page.querySelector('.did').onclick = () => finish(l);
  page.querySelector('.only').addEventListener('click', () => { S().lessons[l.id] = { ...S().lessons[l.id], screen: 0, at: Date.now() }; store.save(); });
  show(page);
}

function finish(l) {
  const s = S(), first = !done(l.id);
  s.lessons[l.id] = { done: s.lessons[l.id]?.done ?? Date.now(), screen: 0, at: Date.now() };
  s.days[rules.day()] = true;
  rules.addCards(s, l.id, l.cards);
  store.save();
  const yours = l.yours?.[s.prefs.goal], next = nextLesson();
  const ph = phaseOf(l), isMission = missions(ph).includes(l), all = ready() && ph.final.length && finalState(0) === 'open';
  show(el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>${esc(l.title)}</p><h1>${isMission ? 'You did it' : 'Lesson done'}</h1></div></header>
    <div class="wrap narrow body"><p>${isMission ? 'You have now done this yourself:' : 'You have covered how to'} ${esc(l.can)}.${isMission ? '' : ' Knowing how is the first half. The missions are where you do it.'}</p>
      ${yours ? `<p class="yours"><b>In your project.</b> ${esc(yours)}</p>` : ''}
      ${first && l.cards.length ? `<p>${l.cards.length} review cards will come back to you from tomorrow.</p>` : ''}
      ${isMission ? '<p>If you did this on another device that isn\'t synced, open the mission on your phone and finish it there too.</p>' : ''}
      ${!s.prefs.goal && !s.prefs.own ? '<p><a href="#me">Choose a goal</a> and the lessons will relate to your own project.</p>' : ''}
      <div class="steps"><a class="back" href="#home">That's enough for today</a>${!isMission && all ? `<a class="next" href="#check-${byPath(ph.final[0]).id}">Check yourself</a>` : !isMission && next ? `<a class="next" href="#lesson-${next.id}">Next: ${esc(next.title)}</a>` : ''}</div>
    </div></article>`));
}

// What the example program is: in full on a lesson's first screen, folded on the others.
function exampleCard(ex, scene, again) {
  const card = el('<section class="example"></section>');
  card.append(el(`<h2>${scene ? 'The example' : 'The program'}: ${esc(ex.title)}</h2>`), ...ex.screens.flatMap(s => s.parts.map(p => prose(p.text))),
    el(`<ol class="flow">${ex.flow.map(f => `<li><span>${esc(f.name)}</span><pre><code>${esc(f.text.trimEnd())}</code></pre></li>`).join('')}</ol>`));
  if (scene) card.append(el(`<div class="scene"><b>${again ? 'How this lesson began' : 'Right now'}</b><p>${inline(scene)}</p></div>`));
  return card;
}
function exampleAgain(ex, scene) {
  const d = el(`<details class="more again"><summary>${scene ? `What is ${esc(ex.title)}, and how did this begin?` : `How ${esc(ex.title)} works`}</summary></details>`);
  d.append(exampleCard(ex, scene, true));
  return d;
}

function prose(text) {
  const d = document.createElement('div');
  d.className = 'prose';
  d.innerHTML = marked.parse(text); // our own files; checks/validate.mjs refuses raw HTML
  d.querySelectorAll('pre').forEach(codeBlock);
  d.querySelectorAll('a[href^=http]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  return d;
}
function codeBlock(pre) {
  const code = pre.firstElementChild, lang = /language-(\w+)/.exec(code.className)?.[1];
  const raw = code.textContent.replace(/\n$/, '');
  if (lang === 'diff') code.innerHTML = raw.split('\n').map(x => `<span class="${x[0] === '+' ? 'add' : x[0] === '-' ? 'del' : ''}">${esc(x) || ' '}</span>`).join('');
  pre.tabIndex = 0;
  if (lang === 'prompt') pre.className = 'prompt';
  if (['bash', 'powershell', 'prompt'].includes(lang)) {
    const b = el(`<button type="button" class="copy">${lang === 'prompt' ? 'Copy this request' : 'Copy'}</button>`);
    b.onclick = () => copy(raw, b);
    const w = el('<div class="code"></div>');
    pre.replaceWith(w); w.append(pre, b);
  }
}
async function copy(text, b) {
  const was = b.textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; }
  catch { b.textContent = 'Select and copy by hand'; }
  setTimeout(() => { b.textContent = was; }, 2000);
}

/* ---------- questions ---------- */
const shuffled = n => { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function question(l, q, answered) {
  const key = `${l.id}/${q.id}`, card = q.card && `${l.id}/${q.card}`;
  if (q.kind === 'explain') return explain(key, q, card, answered);
  const line = q.kind === 'line';
  const box = el(`<section class="ask">${situation(q)}<h3>${inline(q.ask)}</h3>${line ? lines(q) : `<div class="options" role="group">${shuffled(q.options.length).map(k => `<button type="button" data-k="${k + 1}" aria-pressed="false">${inline(q.options[k])}</button>`).join('')}</div>`}
    <button type="button" class="unsure">I don't know. Show me</button>
    <div class="sure" hidden><p>How sure are you?</p><button type="button" data-s="1">I'm sure</button><button type="button" data-s="0">I'm guessing</button></div><div class="why" role="status"></div></section>`);
  if (q.code && !line) box.querySelector('h3').after(codeOf(q));
  if (q.read) (box.querySelector('.lines') ?? box.querySelector('.options')).before(legend(q));
  let pick = 0;
  const opts = [...box.querySelectorAll('[data-k]')];
  for (const o of opts) o.onclick = () => { pick = +o.dataset.k; opts.forEach(x => x.setAttribute('aria-pressed', x === o)); box.querySelector('.sure').hidden = false; };
  for (const b of box.querySelectorAll('[data-s], .unsure')) b.onclick = () => {
    const gaveUp = b.className === 'unsure';
    if (gaveUp) pick = 0;
    const ok = isRight(q, pick), sure = b.dataset.s === '1';
    box.querySelector('.unsure').remove();
    rules.recordAnswer(S(), key, ok, sure, card); store.save();
    opts.forEach(o => { o.disabled = true; o.classList.toggle('right', isRight(q, +o.dataset.k)); o.classList.toggle('wrong', +o.dataset.k === pick && !ok); });
    box.querySelector('.sure').remove();
    const head = gaveUp ? 'This is how it works.' : ok ? (sure ? 'Right.' : 'Right. Check that your reason was the same.') : sure ? 'Not this time. Being sure and wrong is worth noticing, so this comes back in your next review.' : 'Not quite.';
    box.querySelector('.why').innerHTML = `<p><b>${head}</b></p>${!ok && q.wrong?.[pick] ? `<p>${inline(q.wrong[pick])}</p>` : ''}<p>${inline(q.why)}</p>`;
    answered();
  };
  return box;
}

const answerText = (q, n) => q.kind === 'line' ? (q.lang === 'words' ? esc(q.code.split('\n')[n - 1].trim()) : `<code>${esc(q.code.split('\n')[n - 1].trim())}</code>`) : inline(String(q.options[n - 1]));
const isRight = (q, pick) => [q.answer].flat().includes(pick);
const situation = q => q.scene ? `<p class="situation">${inline(q.scene)}</p>` : '';
// What the parts of the code mean, for people who don't know the language
const legend = q => el(q.read ? `<div class="legend"><p>How to read it</p><ul>${q.read.map(x => `<li>${inline(x)}</li>`).join('')}</ul></div>` : '<div hidden></div>');
const codeOf = q => prose('```' + (q.lang ?? 'text') + '\n' + q.code + '```');
// Code where each line is a button
const lines = q => `<div class="lines ${q.lang === 'words' ? 'words' : ''}" role="group">${q.code.replace(/\n$/, '').split('\n').map((t, i) => `<button type="button" data-k="${i + 1}" aria-pressed="false" class="${q.lang === 'diff' ? { '+': 'add', '-': 'del' }[t[0]] ?? '' : ''}"><code>${esc(t) || ' '}</code></button>`).join('')}</div>`;

function explain(key, q, card, answered) {
  const id = 'say-' + key.replace('/', '-');
  const box = el(`<section class="ask">${situation(q)}<h3><label for="${id}">${inline(q.ask)}</label></h3><p>Write it, or say it aloud. Putting it in your own words is what makes it stay.</p>
    <textarea id="${id}" rows="4"></textarea><button type="button" class="reveal">I said it or wrote it. Compare</button><button type="button" class="unsure">Not today. Show the example</button><div class="why" role="status"></div></section>`);
  const clear = () => box.querySelectorAll('.reveal, .unsure').forEach(b => b.remove());
  box.querySelector('.unsure').onclick = () => {
    clear();
    box.querySelector('.why').innerHTML = `<p>${inline(q.model)}</p><p><b>Read it slowly. It comes back in your review.</b></p>`;
    rules.recordAnswer(S(), key, false, false, card); store.save();
    answered();
  };
  box.querySelector('.reveal').onclick = () => {
    clear();
    const why = box.querySelector('.why');
    if (q.points) {
      why.innerHTML = `<p>${inline(q.model)}</p><fieldset class="points"><legend>What was in yours?</legend>${q.points.map(p => `<label><input type="checkbox">${inline(p)}</label>`).join('')}</fieldset><button type="button" class="compared">Done comparing</button>`;
      why.querySelector('.compared').onclick = e => {
        const boxes = [...why.querySelectorAll('input')], had = boxes.filter(b => b.checked).length, ok = had === boxes.length;
        rules.recordAnswer(S(), key, ok, false, card); store.save();
        boxes.forEach(b => { b.disabled = true; });
        e.target.replaceWith(el(`<p><b>${ok ? 'All of it was there.' : `${had} of ${boxes.length}. The rest comes back in your review.`}</b></p>`));
        answered();
      };
      return;
    }
    why.innerHTML = `<p>${inline(q.model)}</p><div class="sure"><p>How did yours compare?</p><button type="button" data-g="1">I had the main point</button><button type="button" data-g="0">I missed something</button></div>`;
    why.querySelectorAll('button').forEach(b => { b.onclick = () => {
      const ok = b.dataset.g === '1';
      rules.recordAnswer(S(), key, ok, false, card); store.save();
      why.querySelector('.sure').innerHTML = `<p><b>${ok ? 'Good.' : 'Good that you noticed. This comes back in your review.'}</b></p>`;
      answered();
    }; });
  };
  return box;
}

/* ---------- starting checks and final checks ---------- */
function checkView(c) {
  const ph = phaseOf(c), i = ph.final.indexOf(c.path);
  if (i >= 0 && finalState(i) !== 'open') return home();
  const asked = [], ex = examples[c.example]; // { q, pick, sure }
  let fresh = [];   // lessons you said are new to you
  const facts = () => asked.map(a => ({ id: a.q.id, level: a.q.level, lesson: a.q.lesson, ok: isRight(a.q, a.pick), sure: a.sure }));
  const intro = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>${esc(ph.title)}</p><h1>${esc(c.screens[0].title)}</h1></div></header><div class="wrap narrow body"></div>
    <nav class="wrap narrow steps"><a class="back" href="#home">Not now</a></nav></article>`);
  intro.querySelector('.body').append(...c.screens[0].parts.map(p => prose(p.text)));
  if (c.before) {
    // What you have done so far, one question after another
    const ask = n => {
      const b = c.before[n];
      if (!b) return meet();
      const box = el(`<section class="ask"><h3>${inline(b.ask)}</h3><div class="options">${b.options.map((o, k) => `<button type="button" data-b="${k}">${inline(o.text)}</button>`).join('')}</div></section>`);
      box.onclick = e => {
        const o = b.options[e.target.closest('[data-b]')?.dataset.b];
        if (!o) return;
        fresh = o.new === 'all' ? lessons(ph).map(l => l.id) : [...fresh, ...o.new ?? []];
        box.remove(); ask(n + 1);
      };
      intro.querySelector('.body').append(box); if (n) box.scrollIntoView({ block: 'nearest' });
    };
    ask(0);
  } else {
    const b = el('<button type="button" class="next">Begin</button>');
    b.onclick = step; intro.querySelector('nav').append(b);
    if (ex) intro.querySelector('.body').append(exampleCard(ex));
  }
  show(intro);

  // The program that all tasks are about, before the first task
  function meet() {
    if (!ex || !rules.nextTask(c.questions, [], fresh)) return step();
    const page = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><h1>Meet ${esc(ex.title)}</h1></div></header><div class="wrap narrow body"><p>All tasks are about this program. You can open this page again in each of them.</p></div><nav class="wrap narrow steps"><a class="back" href="#home">Not now</a><button type="button" class="next">First task</button></nav></article>`);
    page.querySelector('.body').append(exampleCard(ex));
    page.querySelector('.next').onclick = step;
    show(page);
  }

  function step() {
    const q = c.adaptive ? rules.nextTask(c.questions, facts(), fresh) : c.questions[asked.length];
    if (!q) return result();
    const k = asked.length + 1, total = c.questions.length;
    const seen = c.adaptive ? new Set([...fresh, ...asked.map(a => a.q.lesson), q.lesson]).size / lessons(ph).length : k / total;
    const page = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><div class="bar"><i style="width:${seen * 100}%"></i></div><h1>Task ${k}${c.adaptive ? '' : ` of ${total}`}</h1></div></header>
      <div class="wrap narrow body"><section class="ask">${situation(q)}<h3>${inline(q.ask)}</h3></section></div></article>`);
    if (ex) page.querySelector('.body').prepend(exampleAgain(ex));
    const box = page.querySelector('.ask'), unsure = '<button type="button" data-k="0" class="unsure">Not sure</button>';
    if (q.kind === 'line') box.append(el(lines(q)), legend(q), el(`<div class="options">${unsure}</div>`));
    else {
      if (q.code) box.append(codeOf(q), legend(q));
      box.append(el(`<div class="options">${shuffled(q.options.length).map(n => `<button type="button" data-k="${n + 1}" aria-pressed="false">${inline(q.options[n])}</button>`).join('')}${unsure}</div>`));
    }
    const sure = el(c.adaptive ? '<div class="sure" hidden><p>How sure are you?</p><button type="button" data-s="1">I\'m sure</button><button type="button" data-s="0">I\'m guessing</button></div>'
      : `<div class="sure" hidden><button type="button" data-s="0">${k === total ? 'See the result' : 'Next task'}</button></div>`);
    box.append(sure);
    let pick = 0;
    box.onclick = e => {
      const o = e.target.closest('[data-k]'), s = e.target.closest('[data-s]');
      if (s) { asked.push({ q, pick, sure: s.dataset.s === '1' }); return step(); }
      if (!o) return;
      pick = +o.dataset.k;
      if (!pick) { asked.push({ q, pick, sure: false }); return step(); }
      box.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-pressed', x === o));
      sure.hidden = false; sure.scrollIntoView({ block: 'nearest' });
    };
    show(page);
  }

  function result() {
    const s = S(), ok = a => isRight(a.q, a.pick), right = asked.filter(ok), total = asked.length;
    asked.forEach(a => rules.recordAnswer(s, `${c.id}/${a.q.id}`, ok(a), a.sure));
    const res = { v: 2, score: right.length, of: total, at: Date.now() };
    if (c.adaptive) Object.assign(res, { rank: rules.rank(facts(), lessons(ph).length), known: rules.knownLessons(facts()) });
    // The first try of a final check is the honest one, so a retry doesn't replace it.
    if (c.adaptive || !s.checks[c.id]) s.checks[c.id] = res;
    // A lesson that was skipped comes back when its task goes wrong.
    const again = c.adaptive ? [] : [...new Set(asked.filter(a => !ok(a)).map(a => a.q.lesson))];
    const start = entry(ph);
    if (again.length && start?.known) Object.assign(start, { known: start.known.filter(id => !again.includes(id)), at: Date.now() });
    store.save();
    const next = nextLesson(), todo = lessons(ph).filter(l => !done(l.id) && !knows(l));
    const names = ids => { const t = ids.map(id => `"${file[id].title}"`), last = t.pop(); return t.length ? `${t.join(', ')} and ${last}` : last; };
    const first = s.checks[byPath(ph.final[0] ?? '')?.id];
    const [head, text] = c.adaptive
      ? !res.known.length ? ['You start with lesson one', `${fresh.length === lessons(ph).length ? 'This is new to you, so there was nothing to test.' : 'None of the lessons is clearly familiar, so you skip nothing.'} ${res.rank === 'start' ? 'The simpler explanations open by themselves, and you can close them.' : ''}`]
        : [`Your route: ${todo.length} ${todo.length === 1 ? 'lesson' : 'lessons'}`, `You probably know ${names(res.known)}, because you solved two tasks on ${res.known.length === 1 ? 'it' : 'each'} and were sure. ${todo.length ? 'The others are on your list. ' : ''}You can open any lesson whenever you like.`]
      : [`${right.length} of ${total}`, i === 0
        ? 'Keep in mind that a check like this shows what you recognise, not what you can do. Part 2 comes in a week, with new tasks.'
        : `${first ? `A week ago you had ${first.score} of ${first.of}. ` : ''}This shows what you still recognise after a week. The missions show what you can do.`];
    const goal = s.prefs.goal || s.prefs.own;
    const go = again.length ? [`#lesson-${again[0]}`, file[again[0]].title] : !c.adaptive ? ['#missions', 'Missions'] : !goal ? ['#me', 'Choose your goal'] : next ? [`#lesson-${next.id}`, next.title] : ['#missions', 'Missions'];
    const page = el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><h1>${head}</h1></div></header><div class="wrap narrow body"><p>${esc(text)}</p>
      ${fresh.length && fresh.length < lessons(ph).length ? `<p>${esc(names(fresh))} got no task. ${fresh.length === 1 ? 'It is' : 'They are'} on your list because of what you said about your experience.</p>` : ''}
      ${again.length ? `<p>Worth reading again: ${esc(names(again))}.</p>` : ''}
      <div class="steps"><a class="back" href="#home">Home</a><a class="next" href="${go[0]}">${esc(go[1])}</a></div>${total ? '<h2>Your answers</h2>' : ''}
      ${asked.map(a => `<section class="ask review">${situation(a.q)}<h3>${inline(a.q.ask)}</h3><p class="${ok(a) ? 'ok' : 'bad'}">${ok(a) ? (c.adaptive && !a.sure ? 'Right, but not sure' : 'Right') : a.pick ? 'Not this time' : 'Not sure'}</p>${ok(a) ? '' : `${a.pick ? `<p><b>You chose:</b> ${answerText(a.q, a.pick)}</p>` : ''}${a.q.wrong?.[a.pick] ? `<p>${inline(a.q.wrong[a.pick])}</p>` : ''}`}<p><b>${ok(a) ? 'Your answer' : 'The answer'}:</b> ${answerText(a.q, [a.q.answer].flat()[0])}</p><p>${inline(a.q.why)}</p></section>`).join('')}</div></article>`);
    // The explanations talk about the code, so show it again
    page.querySelectorAll('.review').forEach((x, n) => { if (asked[n].q.code) x.querySelector('h3').after(codeOf(asked[n].q)); });
    show(page);
  }
}

/* ---------- review ---------- */
function reviewView(few) {
  const keys = due().slice(0, few ? 3 : undefined), total = keys.length;
  let missed = 0;
  const turn = () => {
    const key = keys.shift();
    if (!key) return show(el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>Review</p><h1>${total ? 'Done for today' : 'Nothing to review today'}</h1></div></header><div class="wrap narrow body"><p>${total ? `${total} ${total === 1 ? 'card' : 'cards'}. ${missed ? `The ${missed} you missed will be back tomorrow.` : 'You will see them again when they are about to fade.'}` : 'Cards appear the day after you finish a lesson.'}</p><div class="steps"><a class="next" href="#home">Home</a></div></div></article>`));
    const c = findCard(key);
    const page = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>Review, ${keys.length ? `${keys.length} more after this` : 'last one'}</p><h1 class="front">${inline(c.front)}</h1></div></header>
      <div class="wrap narrow body"><p>Answer in your head first.</p><button type="button" class="reveal">Show the answer</button></div></article>`);
    page.querySelector('.reveal').onclick = () => {
      const body = page.querySelector('.body');
      body.replaceChildren(el(`<p class="answer" tabindex="-1">${inline(c.back)}</p>`), el('<div class="grade"><button type="button" data-g="missed">Missed it</button><button type="button" data-g="good">Got it</button><button type="button" data-g="easy">Easy</button></div>'));
      body.firstChild.focus();
      body.querySelectorAll('button').forEach(b => { b.onclick = () => {
        if (b.dataset.g === 'missed') missed++;
        S().cards[key] = rules.gradeCard(S().cards[key], b.dataset.g);
        S().days[rules.day()] = true; store.save(); turn();
      }; });
    };
    show(page);
  };
  turn();
}
const findQuestion = key => { const [l, id] = key.split('/'); return file[l]?.questions.find(x => x.id === id); };
const findCard = key => { const [l, id] = key.split('/'); return file[l]?.cards.find(c => c.id === id); };

/* ---------- me ---------- */
function meView() {
  const s = S(), p = s.prefs, cal = rules.calibration(s, q => file[q.split('/')[0]]?.kind !== 'check' && findQuestion(q)?.kind !== 'explain'), old = s.backup ? rules.daysBetween(rules.day(new Date(s.backup)), rules.day()) : null;
  const pct = x => Math.round(x.right / x.n * 100);
  const page = el(`<article class="me"><header class="field"><div class="wrap"><h1>Make it yours</h1></div></header><div class="wrap cols">
    <section><h2>What do you want to build?</h2><div class="options goals">${Object.entries(GOALS).map(([k, v]) => `<button type="button" data-goal="${k}" aria-pressed="${p.goal === k}">${v}</button>`).join('')}</div>
      <label for="own">In your own words, if you like</label><input id="own" maxlength="120" value="${esc(p.own)}" placeholder="A safer door switch for my mill">
      <p>Lessons use the choice above. Your own words appear on the first page.</p></section>
    <section><h2>Your rhythm</h2><label for="weekly">Study days a week</label><select id="weekly">${[1, 2, 3, 4, 5, 6, 7].map(n => `<option ${n === p.weekly ? 'selected' : ''}>${n}</option>`).join('')}</select>
      <label for="moment">When? Tie it to something you already do</label><input id="moment" maxlength="80" value="${esc(p.moment)}" placeholder="With the morning coffee">
      <p>This app can't remind you reliably. Add a repeating reminder in your phone's calendar for that moment.</p></section>
    <section><h2>Can you trust your own certainty?</h2>${cal.sure.n + cal.guess.n < 5 ? '<p>After a few more questions you will see how often you are right when you feel sure. It is a useful number when you judge what an AI tells you.</p>' : `
      ${[['When you were sure', cal.sure], ['When you weren\'t', cal.guess]].filter(([, x]) => x.n).map(([t, x]) => `<p class="cal"><span>${t}</span><b>${pct(x)}% right</b><span class="track"><i style="width:${pct(x)}%"></i></span><small>${x.right} of ${x.n}</small></p>`).join('')}`}</section>
    <section><h2>Your progress</h2><p>${store.synced() ? 'Saved in this browser, with a private copy in your Claude account.' : 'Saved only in this browser. Clearing its data deletes it, so copy a backup now and then.'} ${old === null ? 'You have no backup yet.' : `Last backup: ${old ? `${old} ${old === 1 ? 'day' : 'days'} ago` : 'today'}.`}</p>
      ${store.storageWorks ? '' : '<p class="bad">This browser refuses to save. Your progress will be lost when you close the page.</p>'}
      <button type="button" id="export">Copy my results</button><p>This text is your backup. Keep it in a note. You can also paste it to Claude, to have the next lessons adjusted to you. It holds your answers, goal and study days.</p>
      <label for="import">Bring in a backup or another device's results</label><textarea id="import" rows="3" placeholder="Paste here"></textarea><button type="button" id="load">Add to my progress</button><p id="loaded" role="status"></p></section>
  </div></article>`);
  const $ = q => page.querySelector(q);
  const keep = change => { Object.assign(S().prefs, change, { at: Date.now() }); store.save(); };
  page.querySelectorAll('[data-goal]').forEach(b => { b.onclick = () => { keep({ goal: b.dataset.goal }); page.querySelectorAll('[data-goal]').forEach(x => x.setAttribute('aria-pressed', x === b)); }; });
  $('#own').oninput = e => keep({ own: e.target.value.trim() });
  $('#moment').oninput = e => keep({ moment: e.target.value.trim() });
  $('#weekly').onchange = e => keep({ weekly: +e.target.value });
  $('#export').onclick = async e => {
    const text = JSON.stringify(S());
    try { await navigator.clipboard.writeText(text); S().backup = Date.now(); store.save(); e.target.textContent = 'Copied'; }
    catch { $('#import').value = text; $('#import').select(); e.target.textContent = 'Copy it from the box below'; }
  };
  $('#load').onclick = () => {
    try { store.replace(rules.merge(S(), rules.readBackup($('#import').value.trim()))); sessionStorage.removeItem('draft-import'); meView(); main.querySelector('#loaded').textContent = 'Added. Your progress is up to date.'; }
    catch { $('#loaded').textContent = 'That is not a backup from this app. Check that you copied all of it.'; }
  };
  show(page);
}

/* ---------- half-written text survives a reload ---------- */
main.addEventListener('input', e => { if (e.target.matches('textarea')) try { sessionStorage.setItem('draft-' + e.target.id, e.target.value); } catch { /* fine */ } });
function restoreDrafts() { main.querySelectorAll('textarea').forEach(t => { try { t.value = sessionStorage.getItem('draft-' + t.id) ?? ''; } catch { /* fine */ } }); }

/* ---------- start ---------- */
function route() {
  const h = location.hash.slice(1);
  const [, kind, id] = /^(lesson|mission|check|phase)-(.+)$/.exec(h) ?? [];
  if (kind === 'phase' && index.phases.some(p => p.id === id)) { Object.assign(S().prefs, { phase: id, at: Date.now() }); store.save(); location.replace('#home'); return; }
  // Opening a lesson from another phase moves you to that phase.
  if (file[id] && phaseOf(file[id]) !== phase()) { Object.assign(S().prefs, { phase: phaseOf(file[id]).id, at: Date.now() }); store.save(); }
  document.querySelectorAll('.tabs a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + (h.replace('-few', '') || 'home')));
  if (kind && file[id]) return kind === 'check' ? checkView(file[id]) : lessonView(file[id]);
  if (h === 'review' || h === 'review-few') return reviewView(h === 'review-few');
  if (h === 'me') return meView();
  home();
  if (h === 'missions') main.querySelector('#pc').scrollIntoView();
}

async function begin() {
  const get = async p => { const r = await fetch(p); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r; };
  try {
    index = await (await get('lessons/index.json')).json();
    await Promise.all(index.examples.map(async p => { const e = parseLesson(await (await get(p)).text()); examples[e.id] = e; }));
    await Promise.all(index.phases.flatMap(pathsOf).map(async p => {
      const l = parseLesson(await (await get(p)).text());
      l.path = p; file[l.id] = l;
    }));
  } catch (err) {
    return show(el(`<div class="wrap body"><h1>The lessons didn't load</h1><p>Check your connection and reload the page. Details: ${esc(err.message)}</p></div>`));
  }
  route(); started = true;
  addEventListener('hashchange', route);
  // Don't redraw while someone is answering or writing.
  store.connect(() => { if (/^#?(home|missions)?$/.test(location.hash)) route(); });
}
begin();

// Offline copy. Not available inside a Claude artifact, where this does nothing.
try {
  if (location.protocol === 'https:' || location.hostname === 'localhost') {
    navigator.serviceWorker?.register('sw.js').then(reg => {
      const offer = w => { if (w && navigator.serviceWorker.controller) { const b = document.querySelector('#update'); b.hidden = false; b.onclick = () => w.postMessage('update'); } };
      offer(reg.waiting);
      reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => w.state === 'installed' && offer(w)); });
      const had = navigator.serviceWorker.controller;
      navigator.serviceWorker.addEventListener('controllerchange', () => had && location.reload());
    }).catch(() => {});
  }
} catch { /* some viewers forbid it */ }
