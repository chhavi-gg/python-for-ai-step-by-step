import { NAME, CODE, LESSONS } from './lessons.js';
import { PARTS, PICTURES } from './pictures.js';
import { mount } from './play.js';
const $ = (id) => document.getElementById(id);
const safe = (text) => text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

// The list of steps on the left
let count = 0;
$('rail').innerHTML = PARTS.map(([name, size]) => `<h3>${name}</h3><ol start="${count + 1}">${LESSONS.slice(count, count += size).map((lesson) => {
  const n = LESSONS.indexOf(lesson) + 1;
  return `<li><a href="#${n}"><b>${n}</b><span>${lesson.title}</span></a></li>`;
}).join('')}</ol>`).join('');
const links = [...$('rail').querySelectorAll('a')];
for (const icon of new Set(PICTURES.flat().map(([name]) => name))) new Image().src = `img/${icon}.svg`;

let now = -1;
function open(i) {
  if (i === now) return;
  now = i;
  const lesson = LESSONS[i];
  document.title = `${i + 1}. ${lesson.title} | ${NAME}, step by step`;
  $('number').textContent = `Step ${i + 1} of ${LESSONS.length}`;
  $('title').textContent = lesson.title;
  $('text').textContent = lesson.text;
  $('picture').innerHTML = PICTURES[i].map(([icon, name, words]) => `<li><span><img src="img/${icon}.svg" alt=""></span><div><b>${name}</b><small>${words}</small></div></li>`).join('');
  mount($('play'), i);
  $('codename').textContent = CODE;
  $('lines').innerHTML = lesson.code.map(([line, words]) => `<li><code>${safe(line.trim())}</code><p>${words}</p></li>`).join('');
  $('file').href = `steps/${lesson.file}`;
  $('ai').textContent = lesson.ai;
  quiz(lesson.quiz);
  $('back').disabled = i === 0;
  $('next').textContent = i === LESSONS.length - 1 ? 'Start again' : `Next: ${LESSONS[i + 1].title}`;
  $('progress').style.width = `${(i + 1) / LESSONS.length * 100}%`;
  links.forEach((a, k) => { a.classList.toggle('past', k < i); if (k === i) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
  // Keep the current step in view inside the list, without moving the page.
  const rail = $('rail'), here = links[i].getBoundingClientRect(), box = rail.getBoundingClientRect();
  rail.scrollBy(here.left - box.left - (box.width - here.width) / 2, here.top < box.top || here.bottom > box.bottom ? here.top - box.top - 80 : 0);
}

function quiz([question, answers, right, why]) {
  $('question').textContent = question;
  $('answers').innerHTML = answers.map((a) => `<button>${a}</button>`).join('');
  $('why').textContent = '';
  [...$('answers').children].forEach((b, k, all) => {
    b.onclick = () => {
      all.forEach((x) => { x.className = ''; });
      b.className = k === right ? 'right' : 'wrong';
      $('why').textContent = `${k === right ? 'Right.' : 'Not quite.'} ${why}`;
    };
  });
}

$('back').onclick = () => { location.hash = now; scrollTo(0, 0); };
$('next').onclick = () => { location.hash = now === LESSONS.length - 1 ? 1 : now + 2; scrollTo(0, 0); };
const go = () => open(Math.min(LESSONS.length, Math.max(1, parseInt(location.hash.slice(1)) || 1)) - 1);
addEventListener('hashchange', go);
go();
window.ready = true;
