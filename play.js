// The part of each step that you can click. "draw" makes the picture for what you chose.
import { NOTES, words, notesWith, weight, shared, score, alike, best } from './helper.js';
const mark = (note, list) => note.replace(/[A-Za-z0-9]+/g, (w) => list.includes(w.toLowerCase()) ? `<mark>${w}</mark>` : w);
const row = (html, on, side = '') => `<li class="${on ? 'on' : 'off'}"><span>${html}</span>${side === '' ? '' : `<b>${side}</b>`}</li>`;
const bar = (name, value, most, text, on) => `<div class="meter ${on ? 'on' : ''}"><span>${name}</span><i><u style="width:${Math.max(0, value / most * 100)}%"></u></i><b>${text}</b></div>`;
const say = (text) => `<p class="say">${text}</p>`;
const ASK = [['Is there free wifi?', 'Is there free wifi?'], ['I lost my card', 'I lost my card'], ['Can I park my car?', 'Can I park my car?']];
const MEANING = { 'Opening hours': [0.9, 0.1, 0.1], 'Lost card fee': [0.1, 0.9, 0.2], 'Story hour': [0.6, 0, 0.8] };
const QUESTIONS = { 'When can I come?': [0.8, 0, 0.1], 'What does it cost?': [0.1, 0.9, 0.1], 'Can my child meet others?': [0.3, 0, 0.9] };
const REPLIES = [
  { text: '{"answer": "A new card costs 5 euros.", "note": 1}', shape: true, source: true },
  { text: '{"answer": "It is free!", "note": 7}', shape: true, source: false },
  { text: 'Sure! A new card costs 5 euros.', shape: false, source: null }];

const STEPS = [
  { ask: 'Pick a place and a number. Watch the sentences change.', start: { place: 'the river library', books: 1200 },
    controls: [{ key: 'place', label: 'place', chips: [['the river library', 'the river library'], ['the town museum', 'the town museum'], ['our school', 'our school']] }, { key: 'books', label: 'books', chips: [[1200, '1,200'], [300, '300'], [45, '45']] }],
    draw: (s) => say(`Welcome to <mark>${s.place}</mark>.<br>We have <mark>${s.books}</mark> books.<br>If every visitor takes 3, that is enough for <mark>${Math.floor(s.books / 3)}</mark> visitors.`) },
  { ask: 'Move the clock. Only one path is taken.', start: { hour: 18 },
    controls: [{ key: 'hour', label: 'hour', range: [0, 23], text: (v) => `${v}:00` }],
    draw: ({ hour }) => { const path = hour < 10 ? 0 : hour < 18 ? 1 : 2;
      return `<ul class="rows">${[['Before 10?', 'We open at 10.'], ['Before 18?', 'Come in!'], ['Anything else', `We are closed. We open again in ${24 - hour + 10} hours.`]].map(([q, a], i) => row(`<strong>${q}</strong> ${i === path ? `<mark>${a}</mark>` : i < path ? 'No, go on.' : 'Not reached.'}`, i === path, i === path ? 'Yes' : i < path ? 'No' : '')).join('')}</ul>`; } },
  { ask: 'Take the notes one by one, like the loop does.', start: { n: 1 },
    controls: [{ button: (s) => s.n < 5 ? 'Next note' : 'Start again', press: (s) => { s.n = s.n % 5 + 1; } }],
    draw: ({ n }) => `<ul class="rows">${NOTES.map((note, i) => row(note, i === n - 1, i < n ? i + 1 : '')).join('')}</ul><p class="tell">${n < 5 ? `The loop is at note ${n}.` : 'That was the last note, so the loop ends.'}</p>` },
  { ask: 'Put a word into the machine.', start: { word: 'wifi' },
    controls: [{ key: 'word', label: 'word', chips: [['wifi', 'wifi'], ['book', 'book'], ['at', 'at'], ['parking', 'parking']] }],
    draw: ({ word }) => { const hits = NOTES.filter((n) => n.toLowerCase().includes(word)).length;
      return `<ul class="rows">${NOTES.map((n) => row(n.replace(new RegExp(word, 'gi'), '<mark>$&</mark>'), n.toLowerCase().includes(word))).join('')}</ul><p class="tell">${hits ? `${hits} ${hits === 1 ? 'note comes' : 'notes come'} out.` : 'Nothing found.'}</p>`; } },
  { ask: 'Pick a question. See its pieces, and the words it shares with each note.', start: { q: 'How long can I keep a BOOK?' },
    controls: [{ key: 'q', chips: [['How long can I keep a BOOK?', 'How long can I keep a BOOK?'], ['When does the library close?', 'When does the library close?']] }],
    draw: ({ q }) => `<p class="pieces">${words(q).map((w) => `<span>${w}</span>`).join('')}</p><ul class="rows">${NOTES.map((n) => { const both = shared(q, n); return row(mark(n, both), both.length > 1, both.length); }).join('')}</ul>` },
  { ask: 'Click any word in the notes.', start: { word: 'the' }, controls: [],
    draw: ({ word }) => `<ul class="rows click">${NOTES.map((n) => row(n.replace(/[A-Za-z0-9]+/g, (w) => `<button data-set="word" data-value="${w.toLowerCase()}" ${w.toLowerCase() === word ? 'class="hit"' : ''}>${w}</button>`), words(n).includes(word))).join('')}</ul><p class="tell">“${word}” is in <mark>${notesWith(word)}</mark> of 5 notes.</p>` },
  { ask: 'Make a word more common, and see how much it counts.', start: { n: 1 },
    controls: [{ key: 'n', label: 'notes with the word', range: [1, 5], text: (v) => `${v} of 5` }],
    draw: ({ n }) => { const now = Math.log(6 / n); return bar('Your word', now, 1.8, now.toFixed(2), true) + ['wifi', 'can', 'the'].map((w) => bar(`“${w}”, in ${notesWith(w)}`, weight(w), 1.8, weight(w).toFixed(2))).join('') + `<p class="tell">${n === 1 ? 'Rare: a strong hint.' : n < 4 ? 'More common: a weaker hint.' : 'Almost everywhere: hardly a hint at all.'}</p>`; } },
  { ask: 'Ask a question. The notes sort themselves.', start: { q: 'Is there free wifi?' }, controls: [{ key: 'q', chips: ASK }],
    draw: ({ q }) => { const list = [...NOTES].sort((a, b) => score(q, b) - score(q, a)), top = score(q, list[0]);
      return `<ul class="rows">${list.map((n, i) => row(mark(n, shared(q, n)), i === 0 && top > 1.5, score(q, n).toFixed(2))).join('')}</ul><p class="tell">${top > 1.5 ? 'The right note is on top.' : 'All scores are low. None of these notes has the answer.'}</p>`; } },
  { ask: 'Pick a question and see which meaning is closest.', start: { q: 'When can I come?' }, controls: [{ key: 'q', chips: Object.keys(QUESTIONS).map((k) => [k, k]) }],
    draw: ({ q }) => { const v = QUESTIONS[q], all = Object.entries(MEANING).map(([k, m]) => [k, alike(v, m)]), top = Math.max(...all.map((a) => a[1]));
      return `<div class="pair"><div><h4>The question in numbers</h4>${['Time', 'Money', 'People'].map((k, i) => bar(k, v[i], 1, v[i].toFixed(1))).join('')}</div><div><h4>How alike are they?</h4>${all.map(([k, a]) => bar(k, a, 1, a.toFixed(2), a === top)).join('')}</div></div>`; } },
  { ask: 'Take a part away. What does the model still know?', start: { rules: true, notes: true, question: true },
    controls: [{ key: 'rules', toggle: 'Rules' }, { key: 'notes', toggle: 'Notes' }, { key: 'question', toggle: 'Question' }],
    draw: (s) => { const parts = [s.rules && 'Answer with the notes below and nothing else.\nIf the notes don\'t have the answer, say "I don\'t know".', s.notes && 'NOTES\n[1] A lost card costs 5 euros.\n[2] You can keep a book for three weeks.', s.question && 'QUESTION\nWhat if I lose my card?'].filter(Boolean), text = parts.join('\n\n');
      return `<pre class="paper">${text || 'An empty page'}</pre><p class="tell">${!s.question ? 'Without a question, it doesn’t know what you want.' : !s.notes ? 'Without the notes, it can only guess your prices.' : !s.rules ? 'Without the rules, it may add things that aren’t in the notes.' : `Everything is there. About ${Math.floor(text.length / 4)} tokens.`}</p>`; } },
  { ask: 'Three replies come back. Click each one to check it.', start: { r: 0 }, controls: [{ key: 'r', chips: [[0, 'Reply 1'], [1, 'Reply 2'], [2, 'Reply 3']] }],
    draw: ({ r }) => { const x = REPLIES[r], test = (name, ok) => `<li class="${ok ? 'good' : ok === false ? 'bad' : 'off'}"><img src="img/${ok ? 'checkmark-circle' : ok === false ? 'dismiss-circle' : 'question-circle'}.svg" alt="${ok ? 'Yes' : ok === false ? 'No' : 'Not checked'}"><span>${name}</span></li>`;
      return `<pre class="paper">${x.text}</pre><ul class="tests">${test('It has the right shape', x.shape)}${test(x.source === false ? 'Note 7 exists. You sent only two.' : 'The note it names exists', x.source)}${test('Safe to show', !!(x.shape && x.source))}</ul>`; } },
  { ask: 'Ask your helper, and follow the question through each part.', start: { q: 'Is there free wifi?', n: 1 },
    controls: [{ key: 'q', chips: [['Is there free wifi?', 'Is there free wifi?'], ['I lost my card. What now?', 'I lost my card. What now?'], ['Where can I park?', 'Where can I park?']], also: (s) => { s.n = 1; } }, { button: (s) => s.n < 4 ? 'Next part' : 'Start again', press: (s) => { s.n = s.n % 4 + 1; } }],
    draw: ({ q, n }) => { const found = best(q), parts = [['Search', found.length ? found.join(' ') : 'No note scores high enough.'], ['Prompt', `The rules, ${found.length === 1 ? 'the note' : found.length ? `${found.length} notes` : 'no notes'} and “${q}”`], ['Ask', found.length ? 'The model answers with note 1.' : 'The model says that it has no answer.'], ['Check', `<mark>${found[0] ?? 'I don’t know.'}</mark>`]];
      return `<ul class="rows stages">${parts.map(([name, text], i) => row(`<strong>${name}</strong> ${i < n ? text : ''}`, i === n - 1)).join('')}</ul>`; } }
];

export function mount(box, i) {
  const step = STEPS[i], s = { ...step.start };
  box.innerHTML = `<p class="ask">${step.ask}</p><div class="controls">${step.controls.map((c, k) => c.chips ? `<div class="chips">${c.label ? `<b>${c.label}</b>` : ''}${c.chips.map(([v, t]) => `<button data-set="${c.key}" data-value="${v}">${t}</button>`).join('')}</div>`
    : c.range ? `<label class="range"><b>${c.label}</b><input type="range" min="${c.range[0]}" max="${c.range[1]}" value="${s[c.key]}" data-range="${k}"><output></output></label>`
    : c.toggle ? `<button data-toggle="${c.key}">${c.toggle}</button>` : `<button class="main" data-press="${k}"></button>`).join('')}</div><div class="out" aria-live="polite"></div>`;
  const out = box.querySelector('.out');
  const paint = () => {
    out.innerHTML = step.draw(s);
    box.querySelectorAll('.controls [data-set]').forEach((b) => b.setAttribute('aria-pressed', String(s[b.dataset.set]) === b.dataset.value));
    box.querySelectorAll('[data-toggle]').forEach((b) => b.setAttribute('aria-pressed', s[b.dataset.toggle]));
    box.querySelectorAll('[data-press]').forEach((b) => { b.textContent = step.controls[b.dataset.press].button(s); });
    box.querySelectorAll('[data-range]').forEach((r) => { const c = step.controls[r.dataset.range]; r.nextElementSibling.textContent = c.text(s[c.key]); });
  };
  box.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const inPicture = out.contains(b), place = [...out.querySelectorAll('button')].indexOf(b);
    if (b.dataset.set) {
      s[b.dataset.set] = typeof step.start[b.dataset.set] === 'number' ? Number(b.dataset.value) : b.dataset.value;
      step.controls.find((c) => c.key === b.dataset.set)?.also?.(s);
    } else if (b.dataset.toggle) s[b.dataset.toggle] = !s[b.dataset.toggle];
    else step.controls[b.dataset.press].press(s);
    paint();
    if (inPicture) out.querySelectorAll('button')[place].focus();
  };
  box.oninput = (e) => { const c = step.controls[e.target.dataset.range]; s[c.key] = Number(e.target.value); paint(); };
  paint();
}
