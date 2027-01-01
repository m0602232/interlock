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

test('what you missed comes back first, today', () => {
  const s = r.emptyState();
  s.cards['a/old'] = { box: 1, due: '2026-12-01' };
  r.recordAnswer(s, 'b/q', false, true, 'b/c', 1, T);
  r.recordAnswer(s, 'b/q2', true, true, 'b/d', 2, T);
  s.cards['a/new'] = { box: 0, due: T };
  assert.deepEqual(r.dueCards(s, T), ['b/c', 'a/new', 'a/old']); // then the least known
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
  for (const k of r.dueCards(s, T)) s.cards[k] = r.gradeCard(s.cards[k], 'good', 1, T);
  assert.equal(r.dueCards(s, T).length, 0); // ten a day, and then you are done
  assert.equal(r.dueCards(s, '2027-01-05').length, 10);
});

const tasks = ['a', 'b', 'c', 'd'].flatMap(lesson => [1, 2].map(level => ({ id: lesson + level, lesson, level })));
// Plays a starting check. say(task) gives [right, sure].
const play = (say, fresh) => { const done = []; for (let t; (t = r.nextTask(tasks, done, fresh)) && done.length < 20;) { const [ok, sure] = say(t); done.push({ ...t, ok, sure }); } return done; };

test('a lesson is skipped only after two right and sure answers', () => {
  const expert = play(() => [true, true]);
  assert.equal(expert.length, 8);
  assert.deepEqual(r.knownLessons(expert), ['a', 'b', 'c', 'd']);
  const lucky = play(() => [true, false]); // right every time, but guessing
  assert.equal(lucky.length, 4);
  assert.deepEqual(r.knownLessons(lucky), []);
  assert.deepEqual(r.knownLessons(play(t => [t.id !== 'b2', true])), ['a', 'c', 'd']);
});

test('a starting check stops early for a beginner, and skips what is new', () => {
  assert.equal(play(() => [false, false]).length, 3);
  assert.equal(r.rank(play(() => [false, false]), 4), 'start');
  assert.ok(!play(() => [true, true], ['b']).some(t => t.lesson === 'b'));
  assert.equal(play(() => [true, true], ['a', 'b', 'c', 'd']).length, 0);
});

test('certainty counts only where the app asked for it', () => {
  const s = r.emptyState();
  s.answers = [{ q: 'check/x', ok: true, sure: true }, { q: 'lesson/y', ok: false, sure: true }];
  assert.deepEqual(r.calibration(s, q => q.startsWith('lesson')).sure, { n: 1, right: 0 });
});

test('cards of removed lessons stay out of the review', () => {
  const s = r.emptyState();
  s.cards = { 'gone/x': { box: 0, due: T }, 'here/y': { box: 0, due: T } };
  assert.deepEqual(r.dueCards(s, T, k => k.startsWith('here')), ['here/y']);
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
  s.prefs = { phase: 'join', goal: 'tool', own: 'x', weekly: 4, moment: 'coffee', at: 5 };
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
