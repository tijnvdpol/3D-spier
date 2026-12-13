import { bewegingen } from "./bewegingen";
import { latijnseNamen } from "./namen";
import { armSpieren } from "./spieren/arm";
import { schouderSpieren } from "./spieren/schouder";
import type { Beweging, Regio, Spier, SpierRol } from "./types";

export type { Aanzicht, Beweging, Regio, Selectie, Spier, SpierDeel, SpierRol, SpierStatus, RigId } from "./types";

export const alleSpieren: Spier[] = [...armSpieren, ...schouderSpieren];

/** De regio's in de volgorde van de spierlijst. */
export const regios: Array<{ id: Regio; naam: string }> = [
  { id: "schouder", naam: "Schouder, borst en bovenrug" },
  { id: "arm", naam: "Arm" },
  { id: "romp", naam: "Romp" },
  { id: "heup", naam: "Heup" },
  { id: "bovenbeen", naam: "Bovenbeen" },
  { id: "onderbeen", naam: "Onderbeen" },
];

/** De uitgewerkte spieren van een regio, oppervlakkig eerst (stabiel gesorteerd op diepte). */
export const spierenInRegio = (regio: Regio): Spier[] =>
  alleSpieren.filter((s) => s.regio === regio).sort((a, b) => a.diepte - b.diepte);
export const alleBewegingen: Beweging[] = bewegingen;

export const getSpier = (id: string) => alleSpieren.find((s) => s.id === id);
export const getBeweging = (id: string) => alleBewegingen.find((b) => b.id === id);

/** "Brachialis muscle.l" → "Brachialis muscle". Strip .l, .r, .g en .NNN aan het eind. */
export const basisNaam = (zaNaam: string) => zaNaam.replace(/\.(l|r|g|\d{3})$/, "");

/** Latijnse naam (TA) en Engelse Z-Anatomy-naam voor een mesh, of undefined als de basisnaam niet in de tabel staat. */
export function naamVoorMesh(zaNaam: string): { latijn: string; engels: string } | undefined {
  const engels = basisNaam(zaNaam);
  const latijn = latijnseNamen[engels];
  return latijn ? { latijn, engels } : undefined;
}

export function spierVoorMesh(zaNaam: string): Spier | undefined {
  const basis = basisNaam(zaNaam);
  return alleSpieren.find((s) => meshesVoorSpier(s).includes(basis));
}

/** Het deel waar de mesh bij hoort, of undefined als de mesh bij de spier zelf hoort. */
export function deelIdVoorMesh(zaNaam: string): string | undefined {
  const basis = basisNaam(zaNaam);
  for (const s of alleSpieren) for (const d of s.delen ?? []) if (d.meshIds.includes(basis)) return d.id;
  return undefined;
}

/** Aantal spieren in een verzameling mesh-basisnamen: de meshes van één uitgewerkte spier tellen samen als één,
 *  elke andere basisnaam telt apart. */
export const aantalSpieren = (basisnamen: Iterable<string>): number =>
  new Set([...basisnamen].map((n) => spierVoorMesh(n)?.id ?? `mesh:${n}`)).size;

export const meshesVoorSpier = (spier: Spier): string[] => [
  ...spier.meshIds,
  ...(spier.delen ?? []).flatMap((d) => d.meshIds),
];

export type RolMetDeel = SpierRol & { deelId?: string; deelNaam?: string };

export const rollenVan = (spier: Spier): RolMetDeel[] => [
  ...spier.rollen.map((r) => ({ ...r })),
  ...(spier.delen ?? []).flatMap((d) => d.rollen.map((r) => ({ ...r, deelId: d.id, deelNaam: d.naam }))),
];

export type Deelnemer = { spier: Spier; rol: SpierRol["rol"]; deelId?: string; voorwaarde?: string };

export const deelnemers = (bewegingId: string): Deelnemer[] =>
  alleSpieren.flatMap((spier) =>
    rollenVan(spier)
      .filter((r) => r.beweging === bewegingId)
      .map((r) => ({ spier, rol: r.rol, deelId: r.deelId, voorwaarde: r.voorwaarde })),
  );

export const rigSpierId = (spierId: string, deelId?: string) => (deelId ? `${spierId}#${deelId}` : spierId);
