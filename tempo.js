// CC0. Outils du chef : durée d'un nombre de mesures, tempo à partir de tapotements, termes italiens.
export const TERMS = { Largo: [40, 60], Adagio: [66, 76], Andante: [76, 108], Moderato: [108, 120], Allegro: [120, 156], Vivace: [156, 176], Presto: [168, 200] };
/** secondes pour `bars` mesures de `num` temps à `bpm` (noire = temps ; pour 6/8 passer num=2, bpm = pointée). */
export const barsToSeconds = (bars, num, bpm) => (bars * num * 60) / bpm;
export const fmt = (s) => { const t = Math.round(s); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
/** BPM à partir d'instants de tapotement (secondes) : médiane des intervalles, robuste aux ratés. */
export function bpmFromTaps(times) {
  if (times.length < 3) return null;
  const d = times.slice(1).map((t, i) => t - times[i]).sort((a, b) => a - b);
  return Math.round(60 / d[Math.floor(d.length / 2)]);
}
export const termFor = (bpm) => Object.entries(TERMS).find(([, [a, b]]) => bpm >= a && bpm < b)?.[0] ?? (bpm < 40 ? 'Grave' : 'Prestissimo');
