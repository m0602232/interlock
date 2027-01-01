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
const snap = async n => { if (pics) await page.screenshot({ path: `${pics}/${n}.png` }); const wide = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(wide <= 0, `${n} is ${wide}px too wide`); };
const index = JSON.parse(await readFile('lessons/index.json', 'utf8'));
const { parseLesson } = await import('../app/content.js');
const read = async p => parseLesson(await readFile(p, 'utf8'));

const right = (q, k) => [q.answer].flat().includes(k);
const checkFile = {};
for (const p of index.phases) for (const f of [p.start, ...p.final]) { const c = await read(f); checkFile[c.id] = c; }
// Answers a check. choose(q, n) gives the option or line to press, 0 for "Not sure".
async function takeCheck(id, choose) {
  await page.goto(`${url}#home`); await page.goto(`${url}#check-${id}`); await page.click('.next');
  const c = checkFile[id], levels = [];
  for (let n = 0; n < (c.adaptive ? 4 : c.questions.length); n++) {
    assert.match(await page.textContent('h1'), new RegExp(`^Task ${n + 1} of`));
    const shown = ((await page.locator('.situation').allTextContents()).join('') + await page.textContent('.ask h3')).replace(/\W/g, ''), q = c.questions.find(x => ((x.scene ?? '') + x.ask).replace(/\W/g, '') === shown);
    assert.ok(q, `question not recognised: ${shown}`); levels.push(q.level);
    await snap(`${id}-${q.id}`);
    await page.click(`[data-k="${choose(q, n)}"]`);
  }
  return levels;
}
const correct = q => [q.answer].flat()[0];

try {
  await page.goto(url); await page.waitForSelector('.wiring'); await snap('home-first');
  // Somebody new, somebody halfway, somebody experienced
  assert.deepEqual(await takeCheck('join-start', () => 0), [2, 1, 1, 1]);
  assert.match(await page.textContent('h1'), /from the beginning/); await snap('start-new');
  await page.goto(`${url}#lesson-github`); await page.click('.next'); assert.ok(await page.locator('details.more:not(.again)').first().evaluate(d => d.open), 'simpler text should be open'); await page.click('button.back');
  assert.deepEqual(await takeCheck('join-start', (q, n) => (n === 1 ? 0 : correct(q))), [2, 3, 2, 3]);
  assert.match(await page.textContent('h1'), /part of the way/); await snap('start-middle');
  assert.deepEqual(await takeCheck('join-start', correct), [2, 3, 3, 3]);
  assert.match(await page.textContent('h1'), /skip this phase/); await snap('start-ahead');
  await page.click('.next'); await page.click('[data-goal=machine]'); await snap('me');
  await takeCheck('join-start', () => 0);
  // The other phase has its own starting point, and passing it leaves the first phase alone
  await takeCheck('linuxcnc-start', correct); await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); await snap('home-linuxcnc');
  assert.equal(await page.locator('.part.on').count(), 4);
  await page.click('a[href="#phase-join"]'); await page.waitForFunction(() => document.querySelectorAll('.part').length === 6); assert.equal(await page.locator('.part.on').count(), 0);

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
        if (q.kind === 'explain') { await page.fill(`#say-${l.id}-${q.id}`, 'my words'); await page.click('.reveal'); await page.click('[data-g="1"]'); }
        else { await page.click(`.ask [data-k="${correct(q)}"]`); await page.click('[data-s="1"]'); assert.match(await page.textContent('.ask .why'), /^Right/); }
      }
      await snap(`${l.id}-${i + 1}`);
      await page.click('.next');
    }
    assert.match(await page.textContent('h1'), /^You can now/);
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
  await page.goto(`${url}#review`); await page.waitForSelector('.front');
  assert.equal((await page.textContent('.front')).replace(/\W/g, ''), reading.cards.find(c => c.id === where.card).front.replace(/\W/g, '')); await page.click('.reveal'); await snap('review'); await page.click('[data-g=good]');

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
