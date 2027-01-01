// The screens. Each address after # is one screen: #lesson-hal, #review, #me ...
import { marked } from '../vendor/marked.js';
import { parseLesson } from './content.js';
import { circuit } from './circuit.js';
import * as store from './store.js';
import * as rules from './rules.js';

const main = document.querySelector('main');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const inline = s => marked.parseInline(esc(s).replace(/&#39;/g, "'").replace(/&#34;/g, '"'));
const S = () => store.state;
const file = {}; // id -> lesson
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
const lessons = () => index.lessons.map(byPath), missions = () => index.missions.map(byPath);
const byPath = p => Object.values(file).find(f => f.path === p);
const done = id => !!S().lessons[id]?.done;
const knows = l => !l.safety && !!S().checks.start?.known?.includes(l.id);
const nextLesson = () => lessons().find(l => !done(l.id) && !knows(l)) ?? lessons().find(l => !done(l.id));
function finalState(i) {
  const [a, b] = index.final.map(byPath);
  if (i === 0) return lessons().every(l => done(l.id) || knows(l)) ? 'open' : 'Opens when the lessons are done';
  const first = S().checks[a.id];
  if (!first) return 'Opens a week after part 1';
  const left = 7 - rules.daysBetween(rules.day(new Date(first.at)), rules.day());
  return left <= 0 ? 'open' : `Opens in ${left} ${left === 1 ? 'day' : 'days'}`;
}

/* ---------- home ---------- */
function wiring() {
  // Each lesson is a part on one wire. The wire turns yellow as far as you have come.
  const ls = lessons(), pos = [[62, 52], [180, 52], [298, 52], [298, 138], [180, 138], [62, 138]];
  const now = nextLesson();
  const wires = ['M0 52H62', 'M62 52H180', 'M180 52H298', 'M298 52H342V138H298', 'M298 138H180', 'M180 138H62'];
  const all = ls.every(l => done(l.id));
  return `<svg class="wiring" viewBox="0 0 360 216" role="group" aria-label="Your six lessons">
    ${wires.map((d, i) => `<path class="wire ${done(ls[i].id) ? 'on' : ''}" d="${d}"/>`).join('')}
    <path class="wire ${all ? 'on' : ''}" d="M62 138H18V196H60"/>
    ${ls.map((l, i) => {
      const [x, y] = pos[i], c = done(l.id) ? 'on' : l === now ? 'now' : '';
      const w = Math.max(74, l.short.length * 7.6 + 16);
      return `<a href="#lesson-${l.id}" class="part ${c}" aria-label="${esc(l.title)}${done(l.id) ? ', done' : ''}">
        <rect x="${x - w / 2}" y="${y - 23}" width="${w}" height="46" rx="5"/><text x="${x}" y="${y + 5}" text-anchor="middle">${esc(l.short)}</text></a>`;
    }).join('')}
    <g class="lamp ${all ? 'on' : ''}"><circle cx="72" cy="196" r="12"/><text x="96" y="201">${all ? 'All six signals are on' : 'All six, then you are ready'}</text></g>
  </svg>`;
}

function home() {
  const s = S(), due = rules.dueCards(s), next = nextLesson(), away = rules.awayFor(s);
  const fresh = !s.checks.start && !Object.keys(s.lessons).length;
  const [a, b] = index.final.map(byPath);
  const finals = [a, b].map((f, i) => ({ f, st: finalState(i), r: s.checks[f.id] }));
  const openFinal = finals.find(x => x.st === 'open' && !x.r);
  const ready = !next || lessons().every(l => done(l.id) || knows(l));
  let go;
  if (fresh) go = ['#check-start', 'Find your starting point', 'Six quick questions, about 5 minutes'];
  else if (due.length && (away > 6 || ready && !openFinal)) go = ['#review', away > 6 ? 'Warm up with a few cards' : 'Review your cards', `${due.length} ${due.length === 1 ? 'card' : 'cards'}, about ${Math.max(1, Math.ceil(due.length / 3))} min`];
  else if (openFinal) go = [`#check-${openFinal.f.id}`, openFinal.f.title, 'Five new problems, about 8 minutes'];
  else if (!ready) go = [`#lesson-${next.id}`, s.lessons[next.id]?.screen ? 'Continue' : 'Start', `${next.title} About ${next.minutes} min`.replace(/([a-z]) About/, '$1. About')];
  else go = ['#missions', 'Go to the PC missions', 'All lessons are done'];
  const week = rules.thisWeek(s), goal = s.prefs.weekly;
  const can = [...lessons(), ...missions()].filter(l => done(l.id)).map(l => l.can);
  const goalText = s.prefs.own || GOALS[s.prefs.goal];
  show(el(`<div>
    <section class="field"><div class="wrap hero">
      <div><h1>${away > 6 ? 'Welcome back' : fresh ? 'Learn to build with AI, one signal at a time' : 'Next on the wire'}</h1>
        ${away > 6 ? `<p>It has been ${away} days. Nothing is lost, and there is nothing to catch up on.</p>` : goalText ? `<p>Your goal: ${esc(goalText)}</p>` : '<p>Short lessons for the phone. Two missions for the PC.</p>'}
        <a class="go" href="${go[0]}"><b>${esc(go[1])}</b><span>${esc(go[2])}</span></a>
        ${!fresh && due.length && go[0] !== '#review' ? `<a class="alt" href="#review">Tired today? Review ${due.length} ${due.length === 1 ? 'card' : 'cards'} instead</a>` : ''}
        ${fresh ? `<a class="alt" href="#lesson-${lessons()[0].id}">Skip that and start with lesson one</a>` : ''}
      </div>${wiring()}
    </div></section>
    <div class="wrap cols">
      <section><h2>This week</h2>
        <div class="week" role="img" aria-label="${week} of ${goal} days">${Array.from({ length: Math.max(goal, week) }, (_, i) => `<i class="${i < week ? 'on' : ''}"></i>`).join('')}</div>
        <p>${week >= goal ? `${week} days of study. That was your target.` : `${week} of ${goal} days.`} ${s.prefs.moment ? `Your moment: ${esc(s.prefs.moment)}.` : '<a href="#me">Choose a fixed moment</a> and it gets easier to start.'}</p>
      </section>
      <section><h2>What you can do now</h2>
        ${can.length ? `<ul class="can">${can.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '<p>Each lesson adds one thing here.</p>'}
      </section>
      <section><h2>Lessons</h2><ul class="list">${lessons().map(l => row(`#lesson-${l.id}`, l.title, done(l.id) ? 'Done' : knows(l) ? 'You seem to know this' : `${l.minutes} min`, done(l.id))).join('')}</ul></section>
      <section id="pc"><h2>PC missions</h2><p>Do these when you have half an hour at a PC. They never hold up the lessons.</p>
        <ul class="list">${missions().map(l => row(`#mission-${l.id}`, l.title, done(l.id) ? 'Done' : `${l.minutes} min`, done(l.id))).join('')}</ul>
        <h2>Does it stick?</h2>
        <ul class="list">${finals.map(({ f, st, r }) => r ? row(`#check-${f.id}`, f.title, `${r.score} of ${r.of}`, true) : st === 'open' ? row(`#check-${f.id}`, f.title, 'Open', false) : `<li class="shut"><span>${esc(f.title)}</span><small>${st}</small></li>`).join('')}</ul>
      </section>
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
  let open = 0;
  const label = () => { next.textContent = open ? 'Skip for now' : i === n - 1 ? 'Finish' : 'Next'; next.classList.toggle('quiet', open > 0); };
  for (const p of sc.parts) {
    if (p.type === 'text') body.append(prose(p.text));
    else if (p.type === 'circuit') body.append(circuit(p.id));
    else if (p.type === 'ask') { open++; body.append(question(l, l.questions.find(q => q.id === p.id), () => { open--; label(); })); }
    else { const d = el(`<details class="more"><summary>${p.type === 'simpler' ? 'Explain it more simply' : 'Go deeper'}</summary></details>`); d.append(prose(p.text)); body.append(d); }
  }
  label();
  const move = k => { S().lessons[l.id] = { ...S().lessons[l.id], screen: k, at: Date.now() }; store.save(); lessonView(l, k); };
  page.querySelector('button.back')?.addEventListener('click', () => move(i - 1));
  next.onclick = () => (i < n - 1 ? move(i + 1) : finish(l));
  show(page);
}

function finish(l) {
  const s = S(), first = !done(l.id);
  s.lessons[l.id] = { done: s.lessons[l.id]?.done ?? Date.now(), screen: 0, at: Date.now() };
  s.days[rules.day()] = true;
  rules.addCards(s, l.id, l.cards);
  store.save();
  const yours = l.yours?.[s.prefs.goal], next = nextLesson();
  const isMission = missions().includes(l);
  const all = lessons().every(x => done(x.id) || knows(x));
  show(el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>${esc(l.title)}</p><h1>You can now ${esc(l.can)}</h1></div></header>
    <div class="wrap narrow body">
      ${yours ? `<p class="yours"><b>In your project.</b> ${esc(yours)}</p>` : ''}
      ${first && l.cards.length ? `<p>${l.cards.length} review cards will come back to you from tomorrow.</p>` : ''}
      ${isMission ? '<p>If you did this on another device that isn\'t synced, open the mission on your phone and finish it there too.</p>' : ''}
      ${!s.prefs.goal && !s.prefs.own ? '<p><a href="#me">Choose a goal</a> and the lessons will relate to your own project.</p>' : ''}
      <div class="steps"><a class="back" href="#home">That's enough for today</a>${!isMission && all ? '<a class="next" href="#check-final-a">Check yourself</a>' : !isMission && next ? `<a class="next" href="#lesson-${next.id}">Next: ${esc(next.title)}</a>` : ''}</div>
    </div></article>`));
}

function prose(text) {
  const d = document.createElement('div');
  d.className = 'prose';
  d.innerHTML = marked.parse(text); // our own files; checks/validate.mjs refuses raw HTML
  d.querySelectorAll('pre').forEach(codeBlock);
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
  const box = el(`<section class="ask"><h3>${inline(q.ask)}</h3><div class="options" role="group">${shuffled(q.options.length).map(k => `<button type="button" data-k="${k + 1}" aria-pressed="false">${inline(q.options[k])}</button>`).join('')}</div>
    <div class="sure" hidden><p>How sure are you?</p><button type="button" data-s="1">I'm sure</button><button type="button" data-s="0">I'm guessing</button></div><div class="why" role="status"></div></section>`);
  let pick = 0;
  const opts = [...box.querySelectorAll('[data-k]')];
  for (const o of opts) o.onclick = () => { pick = +o.dataset.k; opts.forEach(x => x.setAttribute('aria-pressed', x === o)); box.querySelector('.sure').hidden = false; };
  for (const b of box.querySelectorAll('[data-s]')) b.onclick = () => {
    const ok = pick === q.answer, sure = b.dataset.s === '1';
    rules.recordAnswer(S(), key, ok, sure, card); store.save();
    opts.forEach(o => { o.disabled = true; o.classList.toggle('right', +o.dataset.k === q.answer); o.classList.toggle('wrong', +o.dataset.k === pick && !ok); });
    box.querySelector('.sure').remove();
    const head = ok ? (sure ? 'Right.' : 'Right, and now you know why.') : sure ? 'Not this time. Being sure and wrong is worth noticing, so this comes back in your next review.' : 'Not quite.';
    box.querySelector('.why').innerHTML = `<p><b>${head}</b></p>${!ok && q.wrong?.[pick] ? `<p>${inline(q.wrong[pick])}</p>` : ''}<p>${inline(q.why)}</p>`;
    answered();
  };
  return box;
}

function explain(key, q, card, answered) {
  const id = 'say-' + key.replace('/', '-');
  const box = el(`<section class="ask"><h3><label for="${id}">${inline(q.ask)}</label></h3><p>Say it aloud or write it. This is where most of the learning happens.</p>
    <textarea id="${id}" rows="4"></textarea><button type="button" class="reveal">Compare with an example</button><div class="why" role="status"></div></section>`);
  box.querySelector('.reveal').onclick = e => {
    e.target.remove();
    const why = box.querySelector('.why');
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

/* ---------- starting check and final checks ---------- */
function checkView(c) {
  const i = index.final.findIndex(p => p === c.path);
  if (i >= 0 && finalState(i) !== 'open') return home();
  const given = [];
  const intro = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><h1>${esc(c.screens[0].title)}</h1></div></header><div class="wrap narrow body"></div>
    <nav class="wrap narrow steps"><a class="back" href="#home">Not now</a><button type="button" class="next">Begin</button></nav></article>`);
  intro.querySelector('.body').append(...c.screens[0].parts.map(p => prose(p.text)));
  intro.querySelector('.next').onclick = () => step(0);
  show(intro);

  function step(k) {
    if (k === c.questions.length) return result();
    const q = c.questions[k];
    const page = el(`<article class="lesson"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><div class="bar"><i style="width:${(k + 1) / c.questions.length * 100}%"></i></div><h1>Question ${k + 1} of ${c.questions.length}</h1></div></header>
      <div class="wrap narrow body"><section class="ask"><h3>${inline(q.ask)}</h3></section></div></article>`);
    const box = page.querySelector('.ask');
    if (q.code) box.append(prose('```' + (q.lang ?? 'text') + '\n' + q.code + '```'));
    const opts = el(`<div class="options">${shuffled(q.options.length).map(n => `<button type="button" data-k="${n + 1}">${inline(q.options[n])}</button>`).join('')}<button type="button" data-k="0" class="unsure">Not sure</button></div>`);
    opts.onclick = e => { const b = e.target.closest('button'); if (!b) return; given[k] = +b.dataset.k; step(k + 1); };
    box.append(opts);
    show(page);
  }
  function result() {
    const s = S(), right = c.questions.filter((q, k) => given[k] === q.answer), pass = right.length / c.questions.length >= 0.8;
    c.questions.forEach((q, k) => rules.recordAnswer(s, `${c.id}/${q.id}`, given[k] === q.answer, given[k] !== 0));
    const known = right.map(q => q.lesson).filter(Boolean);
    const entry = { score: right.length, of: c.questions.length, at: Date.now() };
    if (c.id === 'start') entry.known = known;
    // The first try of a final check is the honest one, so a retry doesn't replace it.
    if (c.id === 'start' || !s.checks[c.id]) s.checks[c.id] = entry;
    store.save();
    const next = nextLesson();
    const text = c.id === 'start'
      ? (known.length ? `You already know ${known.length} ${known.length === 1 ? 'topic' : 'topics'}. ${known.length === 1 ? 'That lesson is' : 'Those lessons are'} marked, and you can still open ${known.length === 1 ? 'it' : 'them'}.` : 'You start from the beginning, which is what the lessons are made for.')
      : c.id === 'final-a' ? 'Part 2 opens in a week, with new questions. That one shows what really stays with you.'
      : pass ? 'It stayed with you. The method works, so it is worth building the next loop.' : 'Some of it faded. Copy your results on the Me page, so the lessons can be changed before more are made.';
    show(el(`<article class="lesson end"><header class="field"><div class="wrap narrow"><p>${esc(c.title)}</p><h1>${right.length} of ${c.questions.length}</h1></div></header><div class="wrap narrow body"><p>${text}</p>
      ${c.questions.map((q, k) => `<section class="ask review"><h3>${inline(q.ask)}</h3><p class="${given[k] === q.answer ? 'ok' : 'bad'}">${given[k] === q.answer ? 'Right' : given[k] ? `You chose: ${inline(q.options[given[k] - 1])}` : 'Not sure'}</p>${given[k] === q.answer ? '' : `<p><b>${inline(q.options[q.answer - 1])}</b></p>`}<p>${inline(q.why)}</p></section>`).join('')}
      <div class="steps"><a class="back" href="#home">Home</a>${c.id === 'start' ? `<a class="next" href="#${s.prefs.goal || s.prefs.own ? `lesson-${next.id}` : 'me'}">${s.prefs.goal || s.prefs.own ? 'First lesson' : 'Choose your goal'}</a>` : c.id === 'final-b' ? '<a class="next" href="#me">Copy your results</a>' : ''}</div></div></article>`));
  }
}

/* ---------- review ---------- */
function reviewView() {
  const keys = rules.dueCards(S()).filter(findCard), total = keys.length;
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
const findCard = key => { const [l, id] = key.split('/'); return file[l]?.cards.find(c => c.id === id); };

/* ---------- me ---------- */
function meView() {
  const s = S(), p = s.prefs, cal = rules.calibration(s), old = s.backup ? rules.daysBetween(rules.day(new Date(s.backup)), rules.day()) : null;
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
  const [, kind, id] = /^(lesson|mission|check)-(.+)$/.exec(h) ?? [];
  document.querySelectorAll('.tabs a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + (h || 'home')));
  if (kind && file[id]) return kind === 'check' ? checkView(file[id]) : lessonView(file[id]);
  if (h === 'review') return reviewView();
  if (h === 'me') return meView();
  home();
  if (h === 'missions') main.querySelector('#pc').scrollIntoView();
}

async function begin() {
  const get = async p => { const r = await fetch(p); if (!r.ok) throw new Error(`${p}: ${r.status}`); return r; };
  try {
    index = await (await get('lessons/index.json')).json();
    await Promise.all([index.start, ...index.lessons, ...index.missions, ...index.final].map(async p => {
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
