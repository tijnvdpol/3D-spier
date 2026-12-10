import type { Object3D } from "three";

import type { MeshSysteem } from "../data/types";

export type MeshInfo = { zaNaam: string; systeem: MeshSysteem };

/** De GLTFLoader zet extras in userData van de node; bij meerdere primitieven is dat de ouder-groep. */
export function infoVan(obj: Object3D | null | undefined): MeshInfo | undefined {
  for (let o = obj; o; o = o.parent) {
    const { zaNaam, systeem } = o.userData as Partial<MeshInfo>;
    if (zaNaam && (systeem === "spier" || systeem === "bot" || systeem === "overig")) return { zaNaam, systeem };
  }
  return undefined;
}

/** Welke spier is aangeklikt? `treffers` is gesorteerd van dichtbij naar ver.
 *  Pezen en banden (systeem "overig") worden overgeslagen. Het eerste overgebleven onderdeel
 *  beslist: een spier geeft zijn naam, een bot selecteert niets, ook niet de spier erachter. */
export function spierUitTreffers(treffers: ReadonlyArray<{ object: Object3D }>): string | undefined {
  for (const t of treffers) {
    const info = infoVan(t.object);
    if (info?.systeem === "overig") continue;
    return info?.systeem === "spier" ? info.zaNaam : undefined;
  }
  return undefined;
}
