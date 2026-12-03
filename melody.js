// CC0. Une ligne entière : analyse, transposition pour un instrument, contrôle de tessiture, fichier MIDI (SMF 0).
import { parseNote, noteName, sounding, written, INSTRUMENTS } from './transpose.js';
import { checkRange } from './range.js';
/** "c4 d4/2 e4" -> [{midi,beats}] ; /2 = moitié, *2 = double ; "r" = silence (midi null). */
export function parseLine(s) {
  return String(s).trim().split(/\s+/).filter(Boolean).map((tok) => {
    const m = /^([^/*]+)(?:([/*])(\d+(?:\.\d+)?))?$/.exec(tok); if (!m) throw new Error('jeton invalide: ' + tok);
    const beats = m[2] === '/' ? 1 / Number(m[3]) : m[2] === '*' ? Number(m[3]) : 1;
    return { midi: /^r$/i.test(m[1]) ? null : parseNote(m[1]), beats };
  });
}
/** Ligne réelle (concert) -> partie écrite pour l'instrument, avec verdict par note. */
export function partFor(line, inst) {
  return line.map((n) => n.midi == null ? { ...n, verdict: 'ok' } : { ...n, midi: written(n.midi, inst), name: noteName(written(n.midi, inst)), verdict: checkRange(inst, written(n.midi, inst)) });
}
export const problems = (part) => part.filter((n) => n.verdict !== 'ok' && n.verdict !== 'inconnu');
/** Octets d'un fichier MIDI (type 0, 480 ppq) du son réel de la ligne. */
export function toMidi(line, bpm = 100) {
  const ppq = 480, ev = []; let t = 0, rest = 0;
  for (const n of line) { const d = Math.round(n.beats * ppq); if (n.midi == null) { rest += d; continue; } ev.push([t + rest, 0x90, n.midi, 80], [t + rest + Math.round(d * 0.95), 0x80, n.midi, 0]); t += rest + d; rest = 0; }
  const tr = []; const vlq = (v) => { const b = [v & 127]; while ((v >>= 7)) b.unshift((v & 127) | 128); return b; };
  const mpq = Math.round(60000000 / bpm); tr.push(0, 0xff, 0x51, 3, mpq >> 16 & 255, mpq >> 8 & 255, mpq & 255);
  let last = 0; for (const [at, st, p, v] of ev.sort((a, b) => a[0] - b[0] || a[1] - b[1])) { tr.push(...vlq(at - last), st, p, v); last = at; }
  tr.push(0, 0xff, 0x2f, 0);
  const u32 = (v) => [v >>> 24, v >>> 16 & 255, v >>> 8 & 255, v & 255];
  return Uint8Array.from([0x4d, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1, ppq >> 8, ppq & 255, 0x4d, 0x54, 0x72, 0x6b, ...u32(tr.length), ...tr]);
}
export const allParts = (line) => Object.keys(INSTRUMENTS).map((inst) => { const p = partFor(line, inst); return { inst, part: p, problems: problems(p).length }; });
