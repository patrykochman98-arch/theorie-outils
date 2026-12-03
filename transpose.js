// CC0. Le fond : son réel = noté + t (demi-tons). Pur, déterministe, sans dépendance.
export const INSTRUMENTS = {
  'Piccolo': 12, 'Flûte': 0, 'Flûte alto': -5, 'Hautbois': 0, 'Cor anglais': -7,
  'Clarinette en Si♭': -2, 'Clarinette en La': -3, 'Clarinette en Mi♭': 3, 'Clarinette basse': -14,
  'Basson': 0, 'Contrebasson': -12, 'Sax soprano': -2, 'Sax alto': -9, 'Sax ténor': -14, 'Sax baryton': -21,
  'Cor en Fa': -7, 'Cor en Mi♭': -9, 'Cor en Mi': -8, 'Cor en Ré': -10, 'Cor en Do': -12,
  'Trompette en Do': 0, 'Trompette en Si♭': -2, 'Trompette en Ré': 2, 'Trompette en La': -3,
  'Trombone': 0, 'Tuba': 0, 'Timbales': 0, 'Glockenspiel': 24, 'Xylophone': 12, 'Célesta': 12,
  'Violon': 0, 'Alto (viole)': 0, 'Violoncelle': 0, 'Contrebasse': -12, 'Guitare': -12, 'Ténor (voix)': -12,
};
const NAMES = ['do', 'do♯', 'ré', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];
const LETTERS = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
/** "c#4", "Bb3", "mi♭4"... -> MIDI (C4 = 60) */
export function parseNote(s) {
  const m = /^([a-gA-G])([#b♯♭]?)(-?\d)$/.exec(String(s).trim());
  if (!m) throw new Error('note invalide: ' + s);
  return 12 * (Number(m[3]) + 1) + LETTERS[m[1].toLowerCase()] + (/[#♯]/.test(m[2]) ? 1 : /[b♭]/.test(m[2]) ? -1 : 0);
}
export const noteName = (p) => NAMES[((p % 12) + 12) % 12] + (Math.floor(p / 12) - 1);
/** Écrit -> réel. */
export const sounding = (written, inst) => written + INSTRUMENTS[inst];
/** Réel -> écrit (pour un instrument transpositeur). */
export const written = (sound, inst) => sound - INSTRUMENTS[inst];
/** Tonalité écrite pour un instrument quand le chef lit en do (réel -> clé en signature, en demi-tons de quintes). */
export function keyForInstrument(concertPc, inst) { return (((concertPc - INSTRUMENTS[inst]) % 12) + 12) % 12; }
