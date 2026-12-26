import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { LESSONS } from '../lessons.js';
import { PARTS, PICTURES } from '../pictures.js';
import { NOTES, weight, score, alike, best } from '../helper.js';
const at = (p) => new URL(`../${p}`, import.meta.url);

test('every step has its file, pictures and a quiz with a right answer', () => {
  assert.deepEqual(readdirSync(at('steps')).filter((f) => f.endsWith('.py')).sort(), LESSONS.map((l) => l.file));
  assert.equal(PICTURES.length, LESSONS.length);
  assert.equal(PARTS.reduce((n, p) => n + p[1], 0), LESSONS.length);
  for (const l of LESSONS) assert.ok(l.quiz[1][l.quiz[2]] && l.quiz[3] && l.ai, l.title);
});
test('every line shown on the page is really in the Python file', () => {
  for (const l of LESSONS) { const lines = readFileSync(at(`steps/${l.file}`), 'utf8').split(/\r?\n/).map((x) => x.replace(/\s+# .*$/, '')); for (const [line] of l.code) assert.ok(lines.includes(line), `${l.file}: ${line}`); }
});
test('the page gives the same numbers as the Python', () => {
  assert.equal(weight('the').toFixed(2), '0.69'); assert.equal(weight('wifi').toFixed(2), '1.79'); assert.equal(weight('parking').toFixed(2), '0.00');
  assert.equal(score('Is there free wifi?', NOTES[2]).toFixed(2), '3.58'); assert.equal(score('Can I park my car?', NOTES[1]).toFixed(2), '1.10');
  assert.equal(alike([0.8, 0, 0.1], [0.9, 0.1, 0.1]).toFixed(2), '0.99'); assert.equal(alike([0.8, 0, 0.1], [0.6, 0, 0.8]).toFixed(2), '0.69');
  assert.equal(best('I lost my card. What now?')[0], NOTES[4]); assert.equal(best('Where can I park?').length, 0);
});
