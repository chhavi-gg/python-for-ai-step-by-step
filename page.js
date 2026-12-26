import { LESSONS } from './lessons.js';
const $ = (id) => document.getElementById(id);
const fresh = await fetch('steps/new-lines.json').then((r) => r.json());
const originals = {}, mine = {}; // the code as written, and what you changed
let now = -1, isNew = [];

LESSONS.forEach((lesson, i) => {
  const li = document.createElement('li'), a = document.createElement('a');
  a.href = `#${i + 1}`;
  a.innerHTML = `<b>${i + 1}</b><span>${lesson.title}</span>`;
  li.append(a);
  $('rail').append(li);
});

// Each file is fetched once. If that fails, the next try starts afresh.
const files = {};
const load = (i) => files[i] ??= fetch(`steps/${LESSONS[i].file}.py`)
  .then((r) => { if (!r.ok) throw new Error(`Could not load step ${i + 1}`); return r.text(); })
  .catch((error) => { delete files[i]; throw error; });

let wanted = -1;
async function open(i) {
  wanted = i;
  if (i === now) return;
  const lesson = LESSONS[i], name = `${lesson.file}.py`;
  originals[i] = await load(i);
  if (i !== wanted) return; // you went to another step while this one was loading
  now = i;
  document.title = `${i + 1}. ${lesson.title} | Python for AI, step by step`;
  $('number').textContent = `Step ${i + 1} of ${LESSONS.length}`;
  $('title').textContent = lesson.title;
  $('text').textContent = lesson.text;
  $('done').textContent = lesson.done;
  $('file').textContent = `steps/${name}`;
  $('tries').innerHTML = lesson.tries.map((t) => `<li>${t}</li>`).join('');
  $('back').disabled = i === 0;
  $('next').textContent = i === LESSONS.length - 1 ? 'Start again' : 'Next step';
  [...$('rail').querySelectorAll('a')].forEach((a, k) => { a.classList.toggle('past', k < i); if (k === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
  $('rail').children[i].scrollIntoView({ block: 'nearest', inline: 'center' });
  const lines = originals[i].split('\n');
  isNew = new Set(fresh[name].map((n) => lines[n]));
  $('editor').value = mine[i] ?? originals[i];
  mark();
  // Show the first new line, with a little of the code above it.
  $('editor').scrollTop = Math.max(0, fresh[name][0] - 3) * parseFloat(getComputedStyle($('editor')).lineHeight);
  $('editor').scrollLeft = 0;
  $('out').textContent = '';
  run();
}

// The lime marks sit behind the text, line for line.
function mark() {
  $('marks').innerHTML = $('editor').value.split('\n').map((line) => `<i${isNew.has(line) && line ? ' class="new"' : ''}>\n</i>`).join('');
  follow();
}
const follow = () => { $('marks').style.transform = `translateY(${-$('editor').scrollTop}px)`; };

// Python runs in a worker, so a loop that never ends can't freeze this page.
let worker, ready = false, turn = 0, slow;
function start() {
  ready = false;
  worker = new Worker('worker.js');
  worker.onerror = () => state('Python could not load. Check your connection and reload the page.');
  worker.onmessage = ({ data }) => {
    if (data.ready) { ready = true; if (holdRun) holdRun = false; else run(); return; }
    if (data.failed) { state('Python could not load. Check your connection and reload the page.'); return; }
    if (data.turn !== turn) return; // from an older run
    clearTimeout(slow);
    $('stop').hidden = true;
    $('out').textContent = data.text;
    if (data.error) {
      const problem = document.createElement('span');
      problem.className = 'problem';
      problem.textContent = data.error;
      $('out').append(problem);
    }
    state(data.error ? 'Stopped at an error' : 'Done');
  };
}
const state = (text) => { $('state').textContent = text; };

function run() {
  if (!ready) { state('Loading Python. The first time can take half a minute.'); return; }
  state('Running...');
  worker.postMessage({ code: $('editor').value, turn: ++turn });
  clearTimeout(slow);
  slow = setTimeout(() => { $('stop').hidden = false; }, 1500);
}
$('stop').onclick = () => {
  worker.terminate();
  turn++;
  $('stop').hidden = true;
  $('out').textContent = '';
  start();
  worker.addEventListener('message', ({ data }) => { if (data.ready) state('Stopped. Change the code and run it again.'); });
  state('Stopping...');
  holdRun = true;
};
let holdRun = false;

$('editor').addEventListener('scroll', follow);
$('editor').addEventListener('input', () => { mine[now] = $('editor').value; mark(); });
let leaving = false;
$('editor').addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') return run();
  if (e.key === 'Escape') { leaving = true; return; }
  if (e.key === 'Tab' && !leaving && !e.shiftKey) { e.preventDefault(); document.execCommand('insertText', false, '    '); }
  if (e.key !== 'Shift') leaving = false;
});
$('run').onclick = run;
$('undo').onclick = () => { delete mine[now]; $('editor').value = originals[now]; mark(); run(); };
$('back').onclick = () => { location.hash = now; };
$('next').onclick = () => { location.hash = now === LESSONS.length - 1 ? 1 : now + 2; scrollTo(0, 0); };

const go = () => open(Math.min(LESSONS.length, Math.max(1, parseInt(location.hash.slice(1)) || 1)) - 1);
addEventListener('hashchange', go);
start();
await go();
window.ready = true;

// Fetch the other steps now, so each one opens at once.
LESSONS.forEach((_, i) => load(i).catch(() => {}));
