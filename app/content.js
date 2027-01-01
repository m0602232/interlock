// Reads a lesson file: settings between the --- lines, then the text.
import { load as readYaml } from '../vendor/js-yaml.js';

export function parseLesson(text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text);
  if (!m) throw new Error('The file must start with settings between two --- lines');
  const lesson = readYaml(m[1]);
  lesson.questions ??= [];
  lesson.cards ??= [];
  // Every "## Heading" starts a new screen.
  lesson.screens = m[2].split(/^(?=## )/m).filter(s => s.trim()).map(s => {
    const [head, ...rest] = s.split('\n');
    return { title: head.replace(/^## /, '').trim(), parts: splitParts(rest.join('\n')) };
  });
  return lesson;
}

// Text, [[ask:id]], [[circuit:kind]], and :::simpler / :::deeper blocks. A name after :::deeper becomes its button.
function splitParts(body) {
  const parts = [];
  const mark = /^\[\[(ask|circuit):([a-z0-9-]+)\]\]\s*$|^:::(simpler|deeper)(?: +(.+))?\n([\s\S]*?)^:::\s*$/gm;
  let at = 0, m;
  const text = s => { if (s.trim()) parts.push({ type: 'text', text: s }); };
  while ((m = mark.exec(body))) {
    text(body.slice(at, m.index));
    parts.push(m[1] ? { type: m[1], id: m[2] } : { type: m[3], title: m[4]?.trim(), text: m[5] });
    at = mark.lastIndex;
  }
  text(body.slice(at));
  return parts;
}
