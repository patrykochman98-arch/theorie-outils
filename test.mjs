import assert from 'node:assert';
import { parseNote, noteName, sounding, written, INSTRUMENTS, keyForInstrument } from './transpose.js';
assert.equal(noteName(sounding(parseNote('c4'), 'Clarinette en Si♭')), 'si♭3');
assert.equal(noteName(sounding(parseNote('c4'), 'Cor en Fa')), 'fa3');
assert.equal(noteName(sounding(parseNote('c4'), 'Piccolo')), 'do5');
assert.equal(noteName(sounding(parseNote('c4'), 'Sax alto')), 'mi♭3');
assert.equal(noteName(written(parseNote('Bb3'), 'Clarinette en Si♭')), 'do4');
assert.equal(keyForInstrument(0, 'Clarinette en Si♭'), 2); // concert do -> clarinette ré
for (const k of Object.keys(INSTRUMENTS)) assert.equal(written(sounding(60, k), k), 60);
console.log('ok', Object.keys(INSTRUMENTS).length, 'instruments');
