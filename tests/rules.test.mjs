// Run with: node --test tests/rules.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import * as r from '../app/rules.js';

const T = '2027-01-04'; // a Monday

test('dates cross months, years and daylight saving', () => {
  assert.equal(r.addDays('2027-02-27', 3), '2027-03-02');
  assert.equal(r.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(r.addDays('2027-03-27', 2), '2027-03-29');
  assert.equal(r.daysBetween('2027-03-20', '2027-04-03'), 14);
});

test('a card moves up when known and starts again when missed', () => {
  let c = { box: 0, due: T };
  c = r.gradeCard(c, 'good', 1, T); assert.deepEqual([c.box, c.due], [1, '2027-01-07']);
  c = r.gradeCard(c, 'easy', 1, T); assert.deepEqual([c.box, c.due], [3, '2027-01-25']);
  c = r.gradeCard(c, 'easy', 1, T); assert.equal(c.box, 4);
  c = r.gradeCard(c, 'missed', 1, T); assert.deepEqual([c.box, c.due], [0, '2027-01-05']);
});

test('sure but wrong comes back first, today', () => {
  const s = r.emptyState();
  s.cards['a/old'] = { box: 1, due: '2026-12-01' };
  r.recordAnswer(s, 'b/q', false, true, 'b/c', 1, T);
  r.recordAnswer(s, 'b/q2', true, true, 'b/d', 2, T);
  assert.deepEqual(r.dueCards(s, T), ['b/c', 'a/old']);
  assert.equal(r.gradeCard(s.cards['b/c'], 'good', 1, T).hot, undefined);
});

test('finishing a lesson adds cards for tomorrow and never resets old ones', () => {
  const s = r.emptyState();
  s.cards['l/x'] = { box: 3, due: '2027-02-01' };
  r.addCards(s, 'l', [{ id: 'x' }, { id: 'y' }], 1, T);
  assert.equal(s.cards['l/x'].box, 3);
  assert.equal(s.cards['l/y'].due, '2027-01-05');
});

test('a long break never brings more than ten cards', () => {
  const s = r.emptyState();
  for (let i = 0; i < 30; i++) s.cards['l/' + i] = { box: 0, due: '2026-10-01' };
  assert.equal(r.dueCards(s, T).length, 10);
});

test('the week starts on Monday, and a break is counted', () => {
  const s = r.emptyState();
  s.days = { '2027-01-03': true, '2027-01-04': true, '2027-01-10': true };
  assert.equal(r.thisWeek(s, '2027-01-10'), 2);
  assert.equal(r.awayFor(s, '2027-01-20'), 10);
  assert.equal(r.awayFor(s, '2027-01-10'), 0);
});

test('backup goes out and comes back the same', () => {
  const s = r.emptyState();
  r.recordAnswer(s, 'l/q', false, true, 'l/c', 5, T);
  s.lessons.l = { done: 5, screen: 0, at: 5 };
  s.prefs = { goal: 'tool', own: 'x', weekly: 4, moment: 'coffee', at: 5 };
  assert.deepEqual(r.readBackup(JSON.stringify(s)), s);
  assert.throws(() => r.readBackup('{"hello":1}'));
  assert.throws(() => r.readBackup('nonsense'));
  assert.throws(() => r.readBackup(JSON.stringify({ ...s, cards: { a: { box: 99, due: T } } })));
});

test('two devices join without losing anything', () => {
  const a = r.emptyState(), b = r.emptyState();
  a.lessons.x = { done: 10, screen: 0, at: 10 }; b.lessons.x = { screen: 2, at: 20 };
  a.cards['x/c'] = { box: 2, due: T, at: 30 }; b.cards['x/c'] = { box: 0, due: T, at: 20 };
  a.answers.push({ q: 'x/q', ok: true, sure: true, at: 1 }); b.answers.push({ q: 'x/q', ok: true, sure: true, at: 1 }, { q: 'x/r', ok: false, sure: false, at: 2 });
  for (const m of [r.merge(a, b), r.merge(b, a)]) {
    assert.equal(m.lessons.x.done, 10); assert.equal(m.cards['x/c'].box, 2); assert.equal(m.answers.length, 2);
  }
});
