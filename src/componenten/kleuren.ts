import { basisNaam } from "../data";

export const KLEUR_GESELECTEERD = "#D85A30";
export const KLEUR_BOT = "#E8E2D4";
export const KLEUR_SPIER = "#B5524A";

export function kleurVoorMesh(
  m: { zaNaam: string; systeem: "spier" | "bot" },
  geselecteerd: Set<string> /* basisnamen */,
): { kleur: string; dekking: number } {
  if (m.systeem === "bot") return { kleur: KLEUR_BOT, dekking: 1 };
  if (geselecteerd.has(basisNaam(m.zaNaam))) return { kleur: KLEUR_GESELECTEERD, dekking: 1 };
  return { kleur: KLEUR_SPIER, dekking: geselecteerd.size === 0 ? 1 : 0.35 };
}
