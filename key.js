// CC0. Tonalité écrite pour un instrument transpositeur, et armure (nombre de ♯ >0 / ♭ <0).
import { INSTRUMENTS } from './transpose.js';
const MAJ = { 0: 0, 7: 1, 2: 2, 9: 3, 4: 4, 11: 5, 6: 6, 1: -5, 8: -4, 3: -3, 10: -2, 5: -1 }; // pc tonique -> armure (majeur)
const PCNAME = ['do', 'do♯/ré♭', 'ré', 'mi♭', 'mi', 'fa', 'fa♯/sol♭', 'sol', 'la♭', 'la', 'si♭', 'si'];
/** tonique réelle (pc 0-11, majeur) -> { pc écrit, armure } ; mineur : passer le pc de la tonique relative majeure (tonique+3). */
export function writtenKey(concertMajorPc, inst) {
  const pc = (((concertMajorPc - INSTRUMENTS[inst]) % 12) + 12) % 12;
  let sig = MAJ[pc];
  if (pc === 6) sig = 6; if (pc === 1) sig = -5; // choix usuel : fa♯ (6♯), ré♭ (5♭)
  return { pc, name: PCNAME[pc], signature: sig, hard: Math.abs(sig) > 5 };
}
