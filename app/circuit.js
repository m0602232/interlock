// The little interlock you can operate. kind: and | or | stopped
let count = 0;
export function circuit(kind) {
  const n = ++count, gate = kind === 'or' ? 'OR' : 'AND', runs = kind !== 'stopped';
  const s = { door: false, start: false };
  const box = document.createElement('figure');
  box.className = 'circuit';
  box.innerHTML = `
  <svg viewBox="0 0 360 190" role="img" aria-labelledby="c${n}">
    <title id="c${n}">Door and start signals enter ${gate === 'OR' ? 'an OR' : 'an AND'} gate that controls the spindle</title>
    <path class="wire" data-w="door" d="M84 48H130V78H166"/>
    <path class="wire" data-w="start" d="M84 142H130V112H166"/>
    <path class="wire" data-w="out" d="M230 95H282"/>
    <g class="door"><rect x="22" y="20" width="62" height="56" rx="3"/><path data-leaf/><circle cx="74" cy="48" r="3"/></g>
    <g class="start"><rect x="22" y="114" width="62" height="56" rx="3"/><circle data-btn cx="53" cy="142" r="17"/></g>
    <path class="gate" d="${gate === 'OR' ? 'M160 61C172 82 172 108 160 129C196 129 216 116 230 95C216 74 196 61 160 61Z' : 'M166 61H196A34 34 0 0 1 196 129H166Z'}"/>
    <text x="194" y="100" text-anchor="middle">${gate}</text>
    ${runs ? '' : '<text class="idle" x="196" y="150" text-anchor="middle">never run</text>'}
    <g class="spindle"><rect x="282" y="44" width="52" height="58" rx="4"/><path d="M294 102H322V118H294Z"/><g data-tool><path d="M303 118H313V152L308 160L303 152Z"/><path class="flute" d="M303 126L313 133M303 136L313 143"/></g></g>
  </svg>
  <div class="switches">
    <button type="button" id="door${n}" aria-pressed="false"></button>
    <button type="button" id="start${n}" aria-pressed="false"></button>
  </div>
  <figcaption aria-live="polite"></figcaption>`;
  const $ = q => box.querySelector(q);
  const [door, start] = box.querySelectorAll('button');
  function draw() {
    const out = runs && (gate === 'OR' ? s.door || s.start : s.door && s.start);
    for (const [k, v] of Object.entries({ door: s.door, start: s.start, out })) $(`[data-w=${k}]`).classList.toggle('on', v);
    $('[data-leaf]').setAttribute('d', s.door ? 'M28 26H78V70H28Z' : 'M28 26L46 34V78L28 70Z');
    $('.start').classList.toggle('on', s.start);
    $('.spindle').classList.toggle('on', out);
    door.textContent = s.door ? 'Open the door' : 'Close the door';
    start.textContent = s.start ? 'Cancel start' : 'Request start';
    door.setAttribute('aria-pressed', s.door); start.setAttribute('aria-pressed', s.start);
    const word = v => (v ? 'TRUE' : 'FALSE');
    $('figcaption').textContent = `door-closed ${word(s.door)}, start-request ${word(s.start)}, spindle-permit ${word(out)}`;
  }
  door.onclick = () => { s.door = !s.door; draw(); };
  start.onclick = () => { s.start = !s.start; draw(); };
  draw();
  return box;
}
