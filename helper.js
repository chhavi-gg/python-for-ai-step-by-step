// The same small functions as in steps/, so the page shows what the Python really does.
export const NOTES = ['The library opens at 10 and closes at 18.', 'You can keep a book for three weeks.', 'The reading room has 24 chairs and free wifi.', 'Children can join the story hour on Saturday.', 'A lost card costs 5 euros.'];
export const words = (text) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
export const notesWith = (word) => NOTES.filter((note) => words(note).includes(word)).length;
export const weight = (word) => Math.log((NOTES.length + 1) / (notesWith(word) || NOTES.length + 1));
export const shared = (question, note) => [...new Set(words(question))].filter((word) => words(note).includes(word));
export const score = (question, note) => shared(question, note).reduce((sum, word) => sum + weight(word), 0);
export const alike = (a, b) => a.reduce((sum, x, i) => sum + x * b[i], 0) / (Math.hypot(...a) * Math.hypot(...b));
export const best = (question) => NOTES.filter((n) => score(question, n) > 1.5).sort((a, b) => score(question, b) - score(question, a)).slice(0, 2);
