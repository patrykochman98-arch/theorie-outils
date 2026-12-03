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
import { writtenKey } from './key.js'; import { checkRange } from './range.js';
import { barsToSeconds, fmt, bpmFromTaps, termFor } from './tempo.js';
// concert mi♭ majeur (pc 3), clarinette si♭ -> fa majeur écrit, 1♭... (pc 5, armure -1)
assert.deepEqual(writtenKey(3, 'Clarinette en Si♭'), { pc: 5, name: 'fa', signature: -1, hard: false });
assert.equal(writtenKey(0, 'Cor en Fa').name, 'sol');
assert.equal(checkRange('Flûte', 55), 'trop grave'); assert.equal(checkRange('Flûte', 80), 'ok'); assert.equal(checkRange('Flûte', 97), 'aigu'); assert.equal(checkRange('Flûte', 105), 'trop aigu');
assert.equal(barsToSeconds(32, 4, 120), 64); assert.equal(fmt(64), '1:04'); assert.equal(fmt(59.7), '1:00');
assert.equal(bpmFromTaps([0, 0.5, 1.0, 1.5, 2.0]), 120); assert.equal(bpmFromTaps([0, 0.5, 1.0, 1.9, 2.4, 2.9]), 120); assert.equal(termFor(100), 'Andante');
console.log('ok 2');
