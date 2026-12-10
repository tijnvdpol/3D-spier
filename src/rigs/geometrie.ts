// Pure 2D-geometrie voor de SVG-rigs. SVG-coördinaten: x naar rechts, y naar beneden.

export type Punt = { x: number; y: number };
export type Segment = "romp" | "bovenarm" | "onderarm";
/** t: fractie langs het segment (0 = proximaal, mag iets buiten 0..1 vallen).
 *  zij: loodrechte afstand in px, positief naar voren (zijaanzicht) of naar lateraal (vooraanzicht). */
export type Anker = { segment: Segment; t: number; zij: number };
/** kant: richting van "voren/lateraal" ten opzichte van de segmentrichting (1 standaard, -1 gespiegeld). */
export type ArmPose = { schouder: Punt; elleboog: Punt; pols: Punt; kant?: 1 | -1 };
export type SpierAnkers = { oorsprong: Anker; aanhechting: Anker };

export const BOVENARM = 110;
export const ONDERARM = 100;
export const ROMP = 150;

const rad = (graden: number) => (graden * Math.PI) / 180;

export function roteer(p: Punt, om: Punt, graden: number): Punt {
  const c = Math.cos(rad(graden)), s = Math.sin(rad(graden));
  const dx = p.x - om.x, dy = p.y - om.y;
  return { x: om.x + dx * c - dy * s, y: om.y + dx * s + dy * c };
}

const plus = (p: Punt, x: number, y: number): Punt => ({ x: p.x + x, y: p.y + y });

/** Zijaanzicht, voren is rechts. 0/0: arm hangt recht omlaag. */
export function armZij(schouderHoek: number, elleboogHoek: number, schouder: Punt = { x: 120, y: 30 }): ArmPose {
  const a = rad(schouderHoek), b = rad(schouderHoek + elleboogHoek);
  const elleboog = plus(schouder, BOVENARM * Math.sin(a), BOVENARM * Math.cos(a));
  const pols = plus(elleboog, ONDERARM * Math.sin(b), ONDERARM * Math.cos(b));
  return { schouder, elleboog, pols, kant: 1 };
}

/** Vooraanzicht van de rechterarm (die staat voor de kijker links): lateraal is -x. */
export function armVoor(abductieHoek: number, schouder: Punt = { x: 200, y: 120 }): ArmPose {
  const a = rad(abductieHoek);
  const richting = { x: -Math.sin(a), y: Math.cos(a) };
  const elleboog = plus(schouder, BOVENARM * richting.x, BOVENARM * richting.y);
  const pols = plus(elleboog, ONDERARM * richting.x, ONDERARM * richting.y);
  return { schouder, elleboog, pols, kant: -1 };
}

function segmentVan(pose: ArmPose, segment: Segment): [Punt, Punt] {
  if (segment === "bovenarm") return [pose.schouder, pose.elleboog];
  if (segment === "onderarm") return [pose.elleboog, pose.pols];
  return [pose.schouder, plus(pose.schouder, 0, ROMP)]; // de romp staat stil
}

export function ankerPositie(pose: ArmPose, anker: Anker): Punt {
  const [a, b] = segmentVan(pose, anker.segment);
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const k = pose.kant ?? 1;
  const n = { x: (k * dy) / len, y: (-k * dx) / len };
  return { x: a.x + dx * anker.t + n.x * anker.zij, y: a.y + dy * anker.t + n.y * anker.zij };
}

export function spierLengte(pose: ArmPose, a: SpierAnkers): number {
  const o = ankerPositie(pose, a.oorsprong), i = ankerPositie(pose, a.aanhechting);
  return Math.hypot(i.x - o.x, i.y - o.y);
}

const r1 = (v: number) => Math.round(v * 10) / 10;

/** Spoelvorm van oorsprong naar aanhechting; breder naarmate activatie (0–1) hoger is. */
export function spierPad(oorsprong: Punt, aanhechting: Punt, activatie: number): string {
  const dx = aanhechting.x - oorsprong.x, dy = aanhechting.y - oorsprong.y;
  const len = Math.hypot(dx, dy) || 1;
  const n = { x: -dy / len, y: dx / len };
  const breedte = 5 + 9 * Math.max(0, Math.min(1, activatie));
  const m = { x: (oorsprong.x + aanhechting.x) / 2, y: (oorsprong.y + aanhechting.y) / 2 };
  const c1 = { x: m.x + n.x * breedte * 2, y: m.y + n.y * breedte * 2 };
  const c2 = { x: m.x - n.x * breedte * 2, y: m.y - n.y * breedte * 2 };
  const p = (q: Punt) => `${r1(q.x)} ${r1(q.y)}`;
  return `M ${p(oorsprong)} Q ${p(c1)} ${p(aanhechting)} Q ${p(c2)} ${p(oorsprong)} Z`;
}

/** Vooraanzicht van de onderarm. 0 = volledig geproneerd (radius kruist ulna), 160 = volledig gesupineerd. */
export function onderarmRotatie(hoek: number): { ulna: [Punt, Punt]; radius: [Punt, Punt]; handpalmZichtbaar: boolean } {
  const ulna: [Punt, Punt] = [{ x: 150, y: 70 }, { x: 150, y: 220 }];
  const f = Math.max(0, Math.min(160, hoek)) / 160;
  const phi = Math.PI * (1 - f); // 180° geproneerd → 0° gesupineerd
  const radiusBoven = { x: 182, y: 70 };
  const radiusOnder = { x: ulna[1].x + 32 * Math.cos(phi), y: ulna[1].y };
  return { ulna, radius: [radiusBoven, radiusOnder], handpalmZichtbaar: Math.cos(phi) > 0 };
}

export function activatie(fractie: number, rol: "hoofdbeweger" | "helper"): number {
  return fractie * (rol === "hoofdbeweger" ? 1 : 0.5);
}
