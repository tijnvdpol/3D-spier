import type { Object3D } from "three";

export type MeshInfo = { zaNaam: string; systeem: "spier" | "bot" };

/** De GLTFLoader zet extras in userData van de node; bij meerdere primitieven is dat de ouder-groep. */
export function infoVan(obj: Object3D | null | undefined): MeshInfo | undefined {
  for (let o = obj; o; o = o.parent) {
    const { zaNaam, systeem } = o.userData as Partial<MeshInfo>;
    if (zaNaam && (systeem === "spier" || systeem === "bot")) return { zaNaam, systeem };
  }
  return undefined;
}

/** Welke spier is aangeklikt? `treffers` is gesorteerd van dichtbij naar ver.
 *  Alleen het dichtstbijzijnde onderdeel telt: een klik op een bot selecteert niets,
 *  ook niet de spier die erachter ligt. */
export function spierUitTreffers(treffers: ReadonlyArray<{ object: Object3D }>): string | undefined {
  const info = infoVan(treffers[0]?.object);
  return info?.systeem === "spier" ? info.zaNaam : undefined;
}
