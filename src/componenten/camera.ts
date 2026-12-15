import type { PerspectiveCamera } from "three";
import type { Aanzicht } from "../data/types";

export type V3 = [number, number, number];
export type { Aanzicht };
export type Focus = { basisnamen: string[]; volgnummer: number; aanzicht?: Aanzicht };

/** Eén kant van een spier: `.r` (ligt op −x, de kant waar de startcamera naar kijkt) of namen zonder kant.
 *  Blijft er niets over, dan alle namen. */
export function kiesKant(zaNamen: string[]): string[] {
  const kant = zaNamen.filter((n) => n.endsWith(".r") || !/\.[lr]$/.test(n));
  return kant.length ? kant : zaNamen;
}

const RICHTING: Record<Aanzicht, V3> = {
  voor: [-0.5, 0.25, 1],
  achter: [-0.5, 0.25, -1],
  zij: [-1, 0.25, 0.15],
};

const klem = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const normaliseer = (v: V3): V3 => {
  const l = Math.hypot(...v) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};

export function cameraDoel(
  box: { min: V3; max: V3 },
  huidig: { positie: V3; doel: V3 },
  aanzicht?: Aanzicht,
): { positie: V3; doel: V3 } {
  const doel: V3 = [0, 1, 2].map((i) => (box.min[i] + box.max[i]) / 2) as V3;
  const diagonaal = Math.hypot(box.max[0] - box.min[0], box.max[1] - box.min[1], box.max[2] - box.min[2]);
  const afstand = klem(2.5 * diagonaal, 0.35, 3);
  const richting = normaliseer(
    aanzicht ? RICHTING[aanzicht] : ([0, 1, 2].map((i) => huidig.positie[i] - huidig.doel[i]) as V3),
  );
  return { doel, positie: [0, 1, 2].map((i) => doel[i] + richting[i] * afstand) as V3 };
}

/** Minimale breedte (px) van het vrije deel rechts van de spierlijst; is het smaller, dan verschuiven we niet. */
export const MIN_VRIJ = 240;

/** Horizontale verschuiving (px) van het beeld, zodat het draaipunt van de camera (het midden van de gekozen spier)
 *  midden in het vrije deel van het canvas komt, rechts van de spierlijst. `bedektLinks` is hoe ver de lijst vanaf de
 *  linkerrand van het canvas reikt. Het midden van het vrije deel ligt bedektLinks/2 rechts van het canvasmidden. */
export function beeldVerschuiving(breedte: number, bedektLinks: number): number {
  if (bedektLinks <= 0 || breedte - bedektLinks < MIN_VRIJ) return 0;
  return bedektLinks / 2;
}

/** Schuif wat de camera ziet `dx` px naar rechts (setViewOffset). Het draaipunt van OrbitControls blijft het doel,
 *  alleen staat het niet meer in het midden van het canvas; draaien, zoomen en klikken (raycasting) werken gewoon. */
export function zetBeeldVerschuiving(camera: PerspectiveCamera, breedte: number, hoogte: number, dx: number) {
  if (dx && breedte > 0 && hoogte > 0) camera.setViewOffset(breedte, hoogte, -dx, 0, breedte, hoogte);
  else camera.clearViewOffset();
  camera.updateProjectionMatrix();
}
