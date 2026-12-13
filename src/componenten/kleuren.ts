import { basisNaam } from "../data";
import type { MeshSysteem } from "../data/types";

export const KLEUR_GESELECTEERD = "#D85A30";
export const KLEUR_BOT = "#E8E2D4";
export const KLEUR_SPIER = "#B5524A";

export function kleurVoorMesh(
  m: { zaNaam: string; systeem: MeshSysteem },
  geselecteerd: Set<string> /* basisnamen */,
  doorzichtig: Set<string> = new Set(),
): { kleur: string; dekking: number } {
  if (m.systeem !== "spier") return { kleur: KLEUR_BOT, dekking: 1 };
  if (doorzichtig.has(basisNaam(m.zaNaam))) return { kleur: KLEUR_SPIER, dekking: 0.08 };
  if (geselecteerd.has(basisNaam(m.zaNaam))) return { kleur: KLEUR_GESELECTEERD, dekking: 1 };
  return { kleur: KLEUR_SPIER, dekking: geselecteerd.size === 0 ? 1 : 0.35 };
}
