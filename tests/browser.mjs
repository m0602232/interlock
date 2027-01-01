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

try {
  await page.goto(url); await snap('home-first');
  // Starting check, all "Not sure"
  await page.click('.go'); await page.click('.next');
  for (let i = 0; i < 6; i++) await page.click('.unsure');
  assert.equal(await page.textContent('h1'), '0 of 6');
  await page.click('.next'); await page.click('[data-goal=machine]'); await snap('me');

  for (const p of [...index.lessons, ...index.missions]) {
    const l = await read(p), kind = p.startsWith('missions') ? 'mission' : 'lesson';
    await page.goto(`${url}#${kind}-${l.id}`); await page.waitForSelector('.lesson');
    for (let i = 0; i < l.screens.length; i++) {
      assert.equal(await page.textContent('h1'), l.screens[i].title);
      for (const part of l.screens[i].parts.filter(x => x.type === 'ask')) {
        const q = l.questions.find(x => x.id === part.id);
        if (q.kind === 'explain') { await page.fill(`#say-${l.id}-${q.id}`, 'my words'); await page.click('.reveal'); await page.click('[data-g="1"]'); }
        else { await page.click(`[data-k="${q.answer}"]`); await page.click('[data-s="1"]'); assert.match(await page.textContent('.ask .why'), /^Right/); }
      }
      await snap(`${l.id}-${i + 1}`);
      await page.click('.next');
    }
    assert.match(await page.textContent('h1'), /^You can now/);
  }
  await snap('finished');

  // The circuit follows real LinuxCNC results
  await page.goto(`${url}#lesson-hal`); await page.waitForSelector('.circuit');
  const permit = async () => /spindle-permit (\w+)/.exec(await page.textContent('figcaption'))[1];
  const [door, start] = [page.locator('.switches button').nth(0), page.locator('.switches button').nth(1)];
  await start.click(); assert.equal(await permit(), 'FALSE'); await door.click(); assert.equal(await permit(), 'TRUE'); await door.click(); assert.equal(await permit(), 'FALSE');

  // Sure and wrong: the card is waiting at once
  const hal = await read('lessons/hal.md');
  await page.click('[data-k="2"]'); await page.click('[data-s="1"]');
  await page.goto(`${url}#review`); await page.waitForSelector('.front');
  assert.equal(await page.textContent('.front'), hal.cards[0].front); await page.click('.reveal'); await snap('review'); await page.click('[data-g=good]');

  // Final check opens, and part 2 stays shut
  await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); await snap('home-done');
  assert.match(await page.textContent('.shut'), /week/);
  const fin = await read(index.final[0]);
  await page.goto(`${url}#check-final-a`); await page.click('.next');
  for (const q of fin.questions) { await snap(`final-${q.id}`); await page.click(`[data-k="${q.answer}"]`); }
  assert.equal(await page.textContent('h1'), '5 of 5');

  // Backup, wipe, restore
  await page.goto(`${url}#me`); await page.click('#export'); const backup = await page.evaluate(() => navigator.clipboard.readText());
  await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForSelector('#import');
  await page.fill('#import', 'rubbish'); await page.click('#load'); assert.match(await page.textContent('#loaded'), /not a backup/);
  await page.fill('#import', backup); await page.click('#load'); assert.match(await page.textContent('#loaded'), /Added/); await snap('me-restored');
  await page.goto(`${url}#home`); await page.waitForSelector('.wiring'); assert.equal(await page.locator('.part.on').count(), 6);

  // A week later part 2 opens
  await page.evaluate(() => { const s = JSON.parse(localStorage['interlock-progress']); s.checks['final-a'].at -= 8 * 864e5; localStorage['interlock-progress'] = JSON.stringify(s); });
  await page.reload(); await page.waitForSelector('a[href="#check-final-b"]');

  // Offline
  await page.evaluate(() => navigator.serviceWorker.ready); await page.waitForTimeout(300);
  await new Promise(r => { server.close(r); server.closeAllConnections(); });
  await page.goto(`${url}?again#lesson-git`); await page.waitForSelector('.lesson'); assert.equal(await page.textContent('h1'), 'It worked yesterday');

  if (pics) {
    await page.emulateMedia({ colorScheme: 'dark' }); await page.goto(`${url}?d#home`); await page.waitForSelector('.wiring'); await snap('dark-home');
    await page.goto(`${url}?d#lesson-hal`); await page.waitForSelector('.circuit'); await snap('dark-hal');
    await page.emulateMedia({ colorScheme: 'light' }); await page.setViewportSize({ width: 1200, height: 800 }); await page.goto(`${url}?w#home`); await page.waitForSelector('.wiring'); await snap('wide-home');
    await page.setViewportSize({ width: 360, height: 740 }); for (const h of ['home', 'me', 'lesson-hal', 'mission-simulator']) { await page.goto(`${url}?s${h}#${h}`); await page.waitForSelector('h1'); await snap(`small-${h}`); }
  }
  assert.deepEqual(errors, []);
  console.log('Everything worked.');
} catch (e) { if (pics) await page.screenshot({ path: `${pics}/failed.png` }); console.error(errors.join('\n')); throw e; } finally { await browser.close(); server.close(); }
