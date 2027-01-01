// Uses the app like a person would, on a phone-sized screen.
// Needs Playwright. Run with: node tests/browser.mjs [folder for pictures]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const { chromium } = createRequire(import.meta.url)('playwright');

const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', webmanifest: 'application/manifest+json', png: 'image/png', woff2: 'font/woff2', md: 'text/markdown' };
const server = createServer(async (q, s) => {
  const p = new URL(q.url, 'http://x').pathname.replace(/^\/app-test\//, '') || 'index.html';
  try { const b = await readFile(p); s.writeHead(200, { 'content-type': types[p.split('.').pop()] }); s.end(b); } catch { s.writeHead(404); s.end(); }
}).listen(0);
const url = `http://localhost:${server.address().port}/app-test/`, pics = process.argv[2];
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ['clipboard-read', 'clipboard-write'] });
ctx.setDefaultTimeout(5000);
const page = await ctx.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => m.type() === 'error' && errors.push(m.text()));
const snap = async n => { if (pics) await page.screenshot({ path: `${pics}/${n}.png` }); const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(wide <= 0, `${n} is ${wide}px too wide`); assert.ok(!/&#\d/.test(await page.evaluate(() => document.body.innerText)), `${n} shows a broken character`); };
const index = JSON.parse(await readFile('lessons/index.json', 'utf8'));
const { parseLesson } = await import('../app/content.js');
const read = async p => parseLesson(await readFile(p, 'utf8'));

const right = (q, k) => [q.answer].flat().includes(k);
const checkFile = {};
for (const p of index.phases) for (const f of [p.start, ...p.final]) { const c = await read(f); checkFile[c.id] = c; }
// Answers a check. before: which answer to the first question. choose(q) gives the option or line, 0 for "Not sure".
async function takeCheck(id, choose, { before = [2, 1], sure = true } = {}) {
  await page.goto(`${url}#home`); await page.goto(`${url}#check-${id}`);
  const c = checkFile[id], seen = [];
  await snap(`${id}-intro`);
  if (c.before) { for (const b of before) await page.click(`[data-b="${b}"]`); } else await page.click('.next');
  // The program is introduced before the first task, and stays one tap away in each of them
  if (/^Meet/.test(await page.textContent('h1'))) { assert.equal(await page.locator('.flow li').count(), 3); await snap(`${id}-meet`); await page.click('.next'); }
  while (/^Task/.test(await page.textContent('h1'))) {
    const shown = ((await page.locator('.situation').allTextContents()).join('') + await page.textContent('.ask h3')).replace(/\W/g, ''), q = c.questions.find(x => ((x.scene ?? '') + x.ask).replace(/\W/g, '') === shown);
    assert.ok(q, `question not recognised: ${shown}`); assert.ok(!seen.includes(q.id)); seen.push(q.id);
    if (c.example) { await page.click('.again summary'); assert.ok(await page.locator('.again .flow').isVisible()); await page.click('.again summary'); }
    await snap(`${id}-${q.id}`);
    const k = choose(q);
    await page.click(`[data-k="${k}"]`);
    if (k) await page.click(`[data-s="${c.adaptive && sure ? 1 : 0}"]`);
  }
  return seen;
}
const correct = q => [q.answer].flat()[0];
const wrongOne = q => (correct(q) === 1 ? 2 : 1);
const lit = () => page.locator('.part.on').count();
const toHome = async () => { await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); };

try {
  await page.goto(url); await page.waitForSelector('.wiring'); await snap('home-first');
  // A beginner is let off after three tasks, and gets the simpler text
  assert.equal((await takeCheck('join-start', () => 0, { before: [0, 0] })).length, 3);
  assert.match(await page.textContent('h1'), /lesson one/); await snap('start-new');
  await page.goto(`${url}#lesson-github`); await page.click('.next'); assert.ok(await page.locator('details.more:not(.again)').first().evaluate(d => d.open), 'simpler text should be open'); await page.click('button.back');
  // Somebody who guesses right every time skips nothing
  assert.equal((await takeCheck('join-start', correct, { sure: false })).length, 6);
  assert.match(await page.textContent('h1'), /lesson one/); await toHome(); assert.equal(await lit(), 0);
  // Somebody good at logic who has never used GitHub still gets the GitHub lesson
  const noGit = await takeCheck('join-start', correct, { before: [1, 0] });
  assert.ok(!noGit.includes('same-pr') && !noGit.includes('passes-twice')); assert.match(await page.textContent('h1'), /3 lessons$/); assert.match(await page.textContent('.body'), /They are on your list/); await snap('start-nogit');
  await toHome(); assert.equal(await lit(), 3); assert.match(await page.textContent('.go'), /How a change gets accepted/);
  // An experienced person has to solve two tasks on every lesson
  assert.equal((await takeCheck('join-start', correct)).length, 12); assert.match(await page.textContent('h1'), /0 lessons/); await snap('start-ahead');
  await page.click('.next'); await page.click('[data-goal=machine]'); await snap('me');
  // A skipped lesson comes back when its task goes wrong later
  await takeCheck('join-final-a', q => (q.id === 'both-changes' ? wrongOne(q) : correct(q)));
  assert.equal(await page.textContent('h1'), '4 of 5'); assert.match(await page.textContent('.body'), /Worth reading again: "How a change/); assert.match(await page.textContent('.body'), /You chose:.*The answer:/s); await snap('final-again');
  await toHome(); assert.equal(await lit(), 5);
  await page.evaluate(() => { const s = JSON.parse(localStorage['interlock-progress']); delete s.checks['join-final-a']; localStorage['interlock-progress'] = JSON.stringify(s); }); await page.reload();
  // LinuxCNC can't be skipped by logic alone
  assert.equal((await takeCheck('linuxcnc-start', correct, { before: [0] })).length, 0); assert.match(await page.textContent('.body'), /new to you/);
  assert.equal((await takeCheck('linuxcnc-start', correct, { before: [1] })).length, 4); assert.match(await page.textContent('h1'), /2 lessons/);
  assert.equal((await takeCheck('linuxcnc-start', correct, { before: [2] })).length, 8);
  await toHome(); await snap('home-linuxcnc'); assert.equal(await lit(), 4);
  await page.click('a[href="#phase-join"]'); await page.waitForFunction(() => document.querySelectorAll('.part').length === 6);
  await takeCheck('join-start', () => 0, { before: [0, 0] }); await toHome(); assert.equal(await lit(), 0);

  // "I don't know" shows the answer, and not writing anything is not counted as knowing it
  await page.goto(`${url}#lesson-verify`); await page.waitForSelector('.ask'); await page.click('.ask .unsure'); assert.match(await page.textContent('.why'), /This is how it works/); await snap('dont-know');
  // After a break nothing has to be answered twice, and the front page knows what is left
  await page.goto(`${url}#lesson-project`); await page.waitForSelector('.ask'); await page.click('.ask .unsure'); await page.click('.next'); await toHome(); assert.match(await page.textContent('.go'), /min left/);
  await page.goto(`${url}#lesson-project`); await page.waitForSelector('button.back'); await page.click('button.back'); assert.ok(await page.locator('.before').isVisible()); assert.equal(await page.textContent('button.next'), 'Next'); await snap('before');

  for (const ph of index.phases) for (const p of [...ph.lessons, ...ph.missions]) {
    const l = await read(p), kind = p.startsWith('missions') ? 'mission' : 'lesson';
    await page.goto(`${url}#${kind}-${l.id}`); await page.waitForSelector('.lesson');
    // The example program is introduced on the first screen and stays one tap away
    if (l.example) { assert.equal(await page.locator('.example .flow li').count(), 3); assert.match(await page.textContent('.example'), /metal cabinet/); assert.ok(await page.locator('.scene p').isVisible()); }
    for (let i = 0; i < l.screens.length; i++) {
      assert.equal(await page.textContent('h1'), l.screens[i].title);
      if (l.example && i) { assert.equal(await page.locator('.again').count(), 1); assert.ok(!await page.locator('.again .flow').isVisible()); }
      for (const part of l.screens[i].parts.filter(x => x.type === 'ask')) {
        const q = l.questions.find(x => x.id === part.id);
        if (q.kind === 'explain') { await page.fill(`#say-${l.id}-${q.id}`, 'my words'); await page.click('.reveal'); if (q.points) { for (const b of await page.locator('.points input').all()) await b.check(); if (l.id === 'github') await page.locator('.points input').last().uncheck(); await page.click('.compared'); assert.match(await page.textContent('.why'), l.id === 'github' ? /2 of 3/ : /All of it was there/); } else await page.click('[data-g="1"]'); }
        else { await page.click(`.ask [data-k="${correct(q)}"]`); await page.click('[data-s="1"]'); assert.match(await page.textContent('.ask .why'), /^Right/); }
      }
      await snap(`${l.id}-${i + 1}`);
      await page.click('.next');
    }
    if (kind === 'mission') {
      assert.match(await page.textContent('h1'), /did you do it/i); await snap('did-you');
      await page.click('.only'); await page.waitForSelector('.wiring'); assert.equal(await page.evaluate(id => JSON.parse(localStorage['interlock-progress']).lessons[id]?.done, l.id), undefined);
      await page.goto(`${url}#mission-${l.id}`); await page.waitForSelector('.lesson'); for (let i = 0; i < l.screens.length; i++) await page.click('.next');
      await page.click('.did'); assert.equal(await page.textContent('h1'), 'You did it');
    } else assert.equal(await page.textContent('h1'), 'Lesson done');
  }

  // The circuit follows real LinuxCNC results
  await page.goto(`${url}#lesson-hal`); await page.waitForSelector('.circuit');
  const permit = async () => /spindle-permit (\w+)/.exec(await page.textContent('figcaption'))[1];
  const [door, start] = [page.locator('.switches button').nth(0), page.locator('.switches button').nth(1)];
  await start.click(); assert.equal(await permit(), 'FALSE'); await door.click(); assert.equal(await permit(), 'TRUE'); await door.click(); assert.equal(await permit(), 'FALSE');

  // Sure and wrong: the card is waiting at once. Here on a "tap the line" question.
  const reading = await read('lessons/reading.md'), where = reading.questions.find(q => q.id === 'where');
  await page.goto(`${url}#lesson-reading`); await page.click('.next');
  assert.ok(!right(where, 3)); await page.click('.lines [data-k="3"]'); await page.click('[data-s="1"]'); await snap('line-wrong');
  await page.goto(`${url}#review`); await page.waitForSelector('.front'); await snap('review');
  const front = reading.cards.find(c => c.id === where.card).front.replace(/\W/g, '');
  const misses = await page.evaluate(() => Object.values(JSON.parse(localStorage['interlock-progress']).cards).filter(c => c.hot).length);
  let met = 0; assert.ok(misses > 0 && misses < 6, `${misses} misses`); // all misses come before the other cards
  for (let i = 0; i < misses; i++) { if ((await page.textContent('.front')).replace(/\W/g, '') === front) met++; await page.click('.reveal'); await page.click('[data-g=good]'); }
  assert.equal(met, 1);
  await toHome(); assert.doesNotMatch(await page.textContent('.hero'), /cards?\b/); // one review a day is enough

  // Final check opens, and part 2 stays shut
  await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); await snap('home-done');
  assert.match(await page.locator('.shut').first().textContent(), /week/);
  await takeCheck('join-final-a', correct); assert.equal(await page.textContent('h1'), '5 of 5'); await snap('final-result');

  // Backup, wipe, restore
  await page.goto(`${url}#me`); await page.click('#export'); const backup = await page.evaluate(() => navigator.clipboard.readText());
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForSelector('#import');
  await page.fill('#import', 'rubbish'); await page.click('#load'); assert.match(await page.textContent('#loaded'), /not a backup/);
  await page.fill('#import', backup); await page.click('#load'); assert.match(await page.textContent('#loaded'), /Added/); await snap('me-restored');
  await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); assert.equal(await page.locator('.part.on').count(), 6);

  // A week later part 2 opens
  await page.evaluate(() => { const s = JSON.parse(localStorage['interlock-progress']); s.checks['join-final-a'].at -= 8 * 864e5; localStorage['interlock-progress'] = JSON.stringify(s); });
  await page.reload(); await page.waitForSelector('a[href="#check-join-final-b"]');

  // Progress from the first version, with lessons that no longer exist
  await page.evaluate(() => { localStorage['interlock-progress'] = JSON.stringify({ v: 1, lessons: { git: { done: 5, at: 5 }, hal: { done: 5, at: 5 } }, cards: { 'git/secrets': { box: 0, due: '2020-01-01', at: 1 }, 'hal/addf': { box: 0, due: '2020-01-01', at: 1 } }, answers: [{ q: 'start/process', ok: true, sure: true, at: 1 }], days: { '2020-01-01': true }, checks: { start: { score: 6, of: 6, at: 1, known: ['git'] } }, prefs: { goal: 'machine', own: '', weekly: 3, moment: '', at: 1 }, backup: 0 }); });
  await page.reload(); await page.waitForSelector('.wiring'); assert.match(await page.textContent('.go'), /starting point/);
  await page.goto(`${url}#review`); await page.waitForSelector('.front'); assert.match(await page.textContent('.field p'), /last one/); await page.click('.reveal'); await page.click('[data-g=good]'); assert.match(await page.textContent('h1'), /Done for today/);

  // Offline
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(300);
  await new Promise(r => { server.close(r); server.closeAllConnections(); });
  await page.goto(`${url}?again#lesson-github`); await page.waitForSelector('.lesson'); assert.equal(await page.textContent('h1'), 'Code is the easy part');

  if (pics) {
    await page.emulateMedia({ colorScheme: 'dark' }); await page.goto(`${url}?d#home`); await page.waitForSelector('.wiring'); await snap('dark-home');
    await page.goto(`${url}?d#lesson-hal`); await page.waitForSelector('.circuit'); await snap('dark-hal');
    await page.emulateMedia({ colorScheme: 'light' }); await page.setViewportSize({ width: 1200, height: 800 }); await page.goto(`${url}?w#home`); await page.waitForSelector('.wiring'); await snap('wide-home');
    await page.setViewportSize({ width: 360, height: 740 }); for (const h of ['home', 'me', 'lesson-verify', 'mission-first-fix']) { await page.goto(`${url}?s${h}#${h}`); await page.waitForSelector('h1'); await snap(`small-${h}`); }
  }
  assert.deepEqual(errors, []);
  console.log('Everything worked.');
} catch (e) { if (pics) await page.screenshot({ path: `${pics}/failed.png` }); console.error(errors.join('\n')); throw e; } finally { await browser.close(); server.close(); }
