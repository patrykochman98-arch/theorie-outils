// CC0. Tessitures usuelles écrites (MIDI, do4=60) : [grave, aigu confortable, aigu extrême].
export const RANGES = {
  'Flûte': [59, 96, 98], 'Hautbois': [58, 91, 94], 'Clarinette en Si♭': [52, 94, 96], 'Basson': [34, 75, 79],
  'Cor en Fa': [34, 77, 84], 'Trompette en Si♭': [54, 84, 89], 'Trombone': [40, 75, 79], 'Tuba': [28, 65, 70],
  'Violon': [55, 100, 105], 'Alto (viole)': [48, 88, 93], 'Violoncelle': [36, 81, 88], 'Contrebasse': [28, 67, 72],
};
/** Verdict d'une note ÉCRITE : 'ok' | 'aigu' (inconfortable) | 'extrême' | 'trop grave' | 'trop aigu'. */
export function checkRange(inst, writtenMidi) {
  const r = RANGES[inst]; if (!r) return 'inconnu';
  if (writtenMidi < r[0]) return 'trop grave';
  if (writtenMidi <= r[1]) return 'ok';
  if (writtenMidi <= r[2]) return 'aigu';
  return 'trop aigu';
}
