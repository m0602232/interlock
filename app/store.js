// Keeps your progress in this browser. When the app is opened as a Claude
// artifact it also keeps a private copy there, so phone and PC share it.
import { emptyState, merge } from './rules.js';

const KEY = 'interlock-progress';
let cloud = null, timer = 0;
export let state = read();
export let storageWorks = true;

function read() {
  try { return merge(emptyState(), JSON.parse(localStorage.getItem(KEY)) ?? {}); }
  catch { return emptyState(); }
}

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); storageWorks = true; }
  catch { storageWorks = false; }
  clearTimeout(timer);
  if (cloud) timer = setTimeout(saveCloud, 1500);
}

export function replace(next) { state = next; save(); }

// Every save first joins what the other device has stored, so neither
// overwrites the other. One save at a time.
let writing = Promise.resolve();
function saveCloud() {
  writing = writing.then(async () => {
    if (await pull(cloud)) await cloud.set({ json: JSON.stringify(state) });
  }).catch(() => { /* tried again at the next save */ });
  return writing;
}

// Returns false if we can't tell what is stored. Then nothing may be written.
async function pull(doc) {
  const snap = await doc.get();
  if (snap.metadata?.fromCache) return false;
  if (snap.exists) Object.assign(state, merge(state, JSON.parse(snap.data().json)));
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { storageWorks = false; }
  return true;
}

// Calls changed() if another device had newer progress.
let redraw = () => {};
export async function connect(changed) {
  redraw = changed;
  navigator.storage?.persist?.().catch(() => {});
  if (!window.claude?.use) return;
  try {
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    const id = await user?.id();
    if (!db || !id) return;
    cloud = db.doc(`data/users/${id}/progress`);
    await refresh();
  } catch { /* this browser's copy still works */ }
}
async function refresh() {
  const before = JSON.stringify(state);
  await saveCloud();
  if (JSON.stringify(state) !== before) redraw();
}
export const synced = () => !!cloud;
// Save when you leave the page, and fetch the other device's news when you return.
document.addEventListener('visibilitychange', () => {
  if (!cloud) return;
  clearTimeout(timer);
  if (document.hidden) saveCloud(); else refresh();
});
