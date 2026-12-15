import { alleSpieren, meshesVoorSpier } from "./index";
import { latijnseNamen } from "./namen";

export type Zoekresultaat =
  | { soort: "spier"; spierId: string; latijn: string; nederlands: string }
  | { soort: "naam"; basisNaam: string; latijn: string };

const normaliseer = (t: string) =>
  t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** 0 = match aan het begin van een woord, 1 = midden in een woord, null = geen match. */
function score(velden: string[], term: string): 0 | 1 | null {
  let best: 0 | 1 | null = null;
  for (const veld of velden) {
    const v = normaliseer(veld);
    if (v.startsWith(term) || v.includes(" " + term) || v.includes("-" + term) || v.includes("(" + term)) return 0;
    if (v.includes(term)) best = 1;
  }
  return best;
}

const opLatijn = (a: { latijn: string }, b: { latijn: string }) => a.latijn.localeCompare(b.latijn);

export function zoek(term: string, max = 8): Zoekresultaat[] {
  const t = normaliseer(term);
  if (t.length < 2) return [];

  const gedekt = new Set<string>();
  const spieren = alleSpieren.flatMap((s) => {
    const meshes = meshesVoorSpier(s);
    meshes.forEach((m) => gedekt.add(m));
    const velden = [
      s.latijn,
      s.nederlands,
      ...(s.bijnamen ?? []),
      ...meshes,
      // De TA-namen van de eigen meshes en de namen van de delen, zodat bv. "rhomboideus" of "pars descendens" de
      // uitgewerkte spier vindt (die meshes zijn hieronder geen los naamresultaat meer).
      ...meshes.flatMap((m) => latijnseNamen[m] ?? []),
      ...(s.delen ?? []).map((d) => d.naam),
    ];
    const sc = score(velden, t);
    return sc === null ? [] : [{ sc, r: { soort: "spier" as const, spierId: s.id, latijn: s.latijn, nederlands: s.nederlands } }];
  });

  const namen = Object.entries(latijnseNamen).flatMap(([basisNaam, latijn]) => {
    if (gedekt.has(basisNaam)) return [];
    const sc = score([latijn, basisNaam], t);
    return sc === null ? [] : [{ sc, r: { soort: "naam" as const, basisNaam, latijn } }];
  });

  const sorteer = <R extends { latijn: string }>(l: Array<{ sc: number; r: R }>): R[] =>
    l.sort((a, b) => a.sc - b.sc || opLatijn(a.r, b.r)).map((x) => x.r);

  return [...sorteer(spieren), ...sorteer(namen)].slice(0, max);
}
