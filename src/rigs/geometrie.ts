// Pure 2D-geometrie voor de SVG-rigs. SVG-coördinaten: x naar rechts, y naar beneden.
// Een rig mag ook een diepte (z, + = naar de voorkant van het lichaam) meegeven. De tekening is de projectie op het
// tekenvlak; de spierlengte is de afstand in 3D.

export type Punt = { x: number; y: number };

export const klem = (v: number) => Math.max(0, Math.min(1, v));

/** Schaal een punt rond een middelpunt, zodat een lange arm in de viewBox past. */
export const schaal = (c: Punt, k: number) => (p: Punt): Punt => ({ x: c.x + (p.x - c.x) * k, y: c.y + (p.y - c.y) * k });
export type Segment = "romp" | "bovenarm" | "onderarm" | "schouderblad";
/** t: fractie langs het segment (0 = proximaal, mag iets buiten 0..1 vallen).
 *  zij: loodrechte afstand in px. Wat "positief" is, hangt af van het aanzicht: zie de ankertabellen.
 *  diepte: afstand in px loodrecht op het tekenvlak, + = naar de voorkant van het lichaam (standaard 0). Telt mee in
 *  spierLengte; in de tekening alleen via de draai van het segment (zie Pose). */
export type Anker = { segment: Segment; t: number; zij: number; diepte?: number };
/** segmenten: [begin, eind] van elk bot dat in deze rig meedoet.
 *  kant: richting van de normaal ten opzichte van de segmentrichting (1 standaard, -1 gespiegeld).
 *  diepte: per segment een verschuiving naar voren (z, px) en een draaiing om de lengteas van het segment (draai, graden;
 *  + = de zij-kant gaat naar voren). Zonder diepte ligt alles in het tekenvlak, zoals in fase 1. */
export type Pose = {
  segmenten: Partial<Record<Segment, [Punt, Punt]>>;
  kant?: 1 | -1;
  diepte?: Partial<Record<Segment, { z: number; draai: number }>>;
};
export type ArmPose = Pose & { schouder: Punt; elleboog: Punt; pols: Punt };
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
  return { schouder, elleboog, pols, kant: 1, segmenten: armSegmenten(schouder, elleboog, pols) };
}

/** Vooraanzicht van de rechterarm (die staat voor de kijker links): lateraal is -x. */
export function armVoor(abductieHoek: number, schouder: Punt = { x: 200, y: 120 }): ArmPose {
  const a = rad(abductieHoek);
  const richting = { x: -Math.sin(a), y: Math.cos(a) };
  const elleboog = plus(schouder, BOVENARM * richting.x, BOVENARM * richting.y);
  const pols = plus(elleboog, ONDERARM * richting.x, ONDERARM * richting.y);
  return { schouder, elleboog, pols, kant: -1, segmenten: armSegmenten(schouder, elleboog, pols) };
}

/** De romp staat stil en loopt vanaf de schouder recht omlaag. */
function armSegmenten(schouder: Punt, elleboog: Punt, pols: Punt): Pose["segmenten"] {
  return { romp: [schouder, plus(schouder, 0, ROMP)], bovenarm: [schouder, elleboog], onderarm: [elleboog, pols] };
}

/** Afstand van de humeruskop tot het midden van de borstkas in het bovenaanzicht. */
export const ROMP_BOVEN = 75;

/** Bovenaanzicht van de rechterschouder: voren is +y (omlaag in de SVG), lateraal is +x.
 *  De romp loopt van de humeruskop mediaal (-x) tot het midden van de borstkas.
 *  as="rotatie": de bovenarm hangt langs het lichaam, de elleboog staat op 90°. Het segment bovenarm loopt
 *  van de kop in de richting van de onderarm (lengte ONDERARM). 0 = onderarm recht naar voren, + = naar buiten.
 *  as="horizontaal": de gestrekte arm staat op 90° abductie. 0 = lateraal (+x), 90 = recht naar voren (+y). */
export function schouderBoven(as: "rotatie" | "horizontaal", hoek: number, kop: Punt = { x: 200, y: 90 }): Pose & { kop: Punt; hand: Punt } {
  const a = rad(hoek);
  const romp: [Punt, Punt] = [kop, plus(kop, -ROMP_BOVEN, 0)];
  if (as === "rotatie") {
    const hand = plus(kop, ONDERARM * Math.sin(a), ONDERARM * Math.cos(a));
    return { kop, hand, kant: 1, segmenten: { romp, bovenarm: [kop, hand] } };
  }
  const richting = { x: Math.cos(a), y: Math.sin(a) };
  const elleboog = plus(kop, BOVENARM * richting.x, BOVENARM * richting.y);
  const hand = plus(elleboog, ONDERARM * richting.x, ONDERARM * richting.y);
  return { kop, hand, kant: 1, segmenten: { romp, bovenarm: [kop, elleboog], onderarm: [elleboog, hand] } };
}

/** Wervelkolom in het achteraanzicht: van de tweede halswervel (y = 0) tot de eerste lendenwervel (y = 240). */
export const WERVELKOLOM: [Punt, Punt] = [{ x: 150, y: 0 }, { x: 150, y: 240 }];
const SCHOUDERBLAD_RUST = {
  angulusSuperior: { x: 192, y: 72 }, // hoogte T2, ongeveer 7 cm naast de wervelkolom
  angulusInferior: { x: 198, y: 162 }, // hoogte T7–T8
  acromion: { x: 262, y: 64 },
};
/** Het acromion ligt ongeveer 6 cm voor het vlak van de margo medialis (het schouderblad staat schuin op de borstkas). */
const ACROMION_DIEPTE = 35;
/** Draaipunt van de opwaartse rotatie: het laterale deel van de spina scapulae, richting het AC-gewricht. In werkelijkheid
 *  schuift het draaipunt tijdens de beweging van de wortel van de spina naar het AC-gewricht; dit vaste punt houdt het
 *  acromion op zijn plaats (het gaat iets omhoog) en laat de wortel van de spina zakken (de trekrichting van de
 *  trapezius ascendens). */
export const SCHOUDERBLAD_DRAAIPUNT: Punt = { x: 229, y: 71 };
/** Van achteren gezien lijkt de opwaartse rotatie ongeveer half zo groot als in het vlak van het schouderblad: het
 *  schouderblad kantelt tegelijk naar achteren en de onderpunt glijdt om de borstkas naar voren. Met de volle hoek
 *  zou de onderpunt bij 60° ruim 18 cm naar lateraal gaan, voorbij het acromion. Zo komt hij ongeveer 8 cm lateraal,
 *  bij de zijkant van de borstkas. */
export const ZICHTBARE_ROTATIE = 0.5;
/** Een punt van het schouderblad in rust, uitgedrukt als anker op het segment schouderblad. */
function schouderbladAnker(p: Punt, diepte: number): Anker {
  const { angulusSuperior: a, angulusInferior: b } = SCHOUDERBLAD_RUST;
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const rx = p.x - a.x, ry = p.y - a.y;
  return { segment: "schouderblad", t: (rx * dx + ry * dy) / (len * len), zij: (rx * dy - ry * dx) / len, diepte };
}
const ACROMION_ANKER = schouderbladAnker(SCHOUDERBLAD_RUST.acromion, ACROMION_DIEPTE);
/** Pro- en retractie: het schouderblad glijdt om de borstkas. Per graad protractie draait het 1° om de margo medialis
 *  (de laterale kant met het ravenbeksuitsteeksel gaat naar voren) en schuift het 40·sin px naar voren. */
const GLIJ_NAAR_VOREN = 40;

/** Achteraanzicht van de rechterkant van de rug: lateraal is +x, de wervelkolom staat stil op x = 150. Diepte + = naar
 *  de voorkant van het lichaam (van de kijker af), 0 = het vlak van de margo medialis in rust.
 *  Alle waarden in graden. elevatie > 0: omhoog (90·sin px). retractie > 0: naar de wervelkolom (90·sin px),
 *  negatief is protractie; daarbij glijdt het schouderblad ook om de borstkas naar voren (zie GLIJ_NAAR_VOREN).
 *  rotatie > 0: opwaarts, de angulus inferior naar lateraal en het acromion omhoog. */
export function schouderbladPose(stand: { elevatie?: number; retractie?: number; rotatie?: number }): Pose & {
  acromion: Punt;
  angulusSuperior: Punt;
  angulusInferior: Punt;
} {
  const retractie = stand.retractie ?? 0;
  const dx = -90 * Math.sin(rad(retractie)), dy = -90 * Math.sin(rad(stand.elevatie ?? 0));
  // In SVG-coördinaten (y omlaag) is opwaartse rotatie van de rechterkant, van achteren gezien, tegen de klok in.
  const zet = (p: Punt) => plus(roteer(p, SCHOUDERBLAD_DRAAIPUNT, -ZICHTBARE_ROTATIE * (stand.rotatie ?? 0)), dx, dy);
  const angulusSuperior = zet(SCHOUDERBLAD_RUST.angulusSuperior);
  const angulusInferior = zet(SCHOUDERBLAD_RUST.angulusInferior);
  const pose: Pose = {
    kant: 1,
    segmenten: { romp: WERVELKOLOM, schouderblad: [angulusSuperior, angulusInferior] },
    diepte: { schouderblad: { z: -GLIJ_NAAR_VOREN * Math.sin(rad(retractie)), draai: -retractie } },
  };
  // Het acromion is een vast punt van het schouderblad: via het segment, zodat het de glijbeweging om de borstkas volgt.
  return { ...pose, acromion: ankerPositie(pose, ACROMION_ANKER), angulusSuperior, angulusInferior };
}

/** Plaats van een anker in 3D: x en y in het tekenvlak, z de diepte (+ = naar voren). */
export function ankerPositie3D(pose: Pose, anker: Anker): Punt & { z: number } {
  const segment = pose.segmenten[anker.segment];
  if (!segment) throw new Error(`Segment "${anker.segment}" ontbreekt in deze pose`);
  const [a, b] = segment;
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const k = pose.kant ?? 1;
  const n = { x: (k * dy) / len, y: (-k * dx) / len };
  // Draai (zij, diepte) om de lengteas van het segment; zonder diepte is zij ongewijzigd en z = 0.
  const { z: z0, draai } = pose.diepte?.[anker.segment] ?? { z: 0, draai: 0 };
  const c = Math.cos(rad(draai)), s = Math.sin(rad(draai)), w = anker.diepte ?? 0;
  const zij = anker.zij * c - w * s;
  return { x: a.x + dx * anker.t + n.x * zij, y: a.y + dy * anker.t + n.y * zij, z: z0 + anker.zij * s + w * c };
}

/** Plaats van een anker in het tekenvlak (de projectie van ankerPositie3D). */
export function ankerPositie(pose: Pose, anker: Anker): Punt {
  const { x, y } = ankerPositie3D(pose, anker);
  return { x, y };
}

/** Rechte afstand tussen oorsprong en aanhechting, in 3D als de ankers of de pose diepte hebben. */
export function spierLengte(pose: Pose, a: SpierAnkers): number {
  const o = ankerPositie3D(pose, a.oorsprong), i = ankerPositie3D(pose, a.aanhechting);
  return Math.hypot(i.x - o.x, i.y - o.y, i.z - o.z);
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

export type OnderarmSpier = { oorsprong: Punt; aanhechting: Punt; pad: string; lengte: number };

/** Spieren in het vooraanzicht van onderarmRotatie (hoek 0 = geproneerd, 160 = gesupineerd).
 *  lengte = rechte afstand + 8·θ, met θ de hoek waarover de spier om het spaakbeen gewikkeld is. */
export function onderarmSpier(hoek: number, id: string): OnderarmSpier | undefined {
  const f = klem(hoek / 160);
  const { radius } = onderarmRotatie(hoek);
  const langsRadius = (t: number, lateraal: number): Punt => ({
    x: radius[0].x + (radius[1].x - radius[0].x) * t + lateraal,
    y: radius[0].y + (radius[1].y - radius[0].y) * t,
  });
  const lengte = (o: Punt, a: Punt, theta: number) => Math.hypot(a.x - o.x, a.y - o.y) + 8 * theta;

  if (id === "biceps-brachii") {
    // Pees naar de tuberositas radii: die draait mee met het spaakbeen, van achter (geproneerd) naar voren-mediaal.
    const opgerold = 1 - f;
    const oorsprong = { x: 176, y: 8 };
    const aanhechting = { x: radius[0].x - 4 + 10 * opgerold, y: radius[0].y + 22 };
    const pad =
      `M ${oorsprong.x} ${oorsprong.y} C ${oorsprong.x} 40, ${aanhechting.x + 4 + 34 * opgerold} ${aanhechting.y - 30 + 8 * opgerold}, ` +
      `${aanhechting.x + 30 * opgerold} ${aanhechting.y + 2} S ${aanhechting.x - 10 * opgerold} ${aanhechting.y + 14 * opgerold}, ${aanhechting.x} ${aanhechting.y}`;
    return { oorsprong, aanhechting, pad, lengte: lengte(oorsprong, aanhechting, Math.PI * opgerold) };
  }
  if (id === "supinator") {
    // Laterale epicondylus → buitenkant van het bovenste kwart van het spaakbeen; bij pronatie om het spaakbeen gewikkeld.
    const oorsprong = { x: 194, y: 62 };
    const aanhechting = langsRadius(0.25, 5);
    return { oorsprong, aanhechting, pad: gewikkeld(oorsprong, aanhechting, 1 - f), lengte: lengte(oorsprong, aanhechting, Math.PI * (1 - f)) };
  }
  if (id === "pronator-teres") {
    // Mediale epicondylus (mediaal van de ellepijp) → midden van de buitenkant van het spaakbeen; bij supinatie gewikkeld.
    const oorsprong = { x: 136, y: 60 };
    const aanhechting = langsRadius(0.5, 4);
    return { oorsprong, aanhechting, pad: gewikkeld(oorsprong, aanhechting, f), lengte: lengte(oorsprong, aanhechting, Math.PI * f) };
  }
  return undefined;
}

/** Open pad van o naar a dat uitbuigt naarmate de spier verder om het spaakbeen gewikkeld is (wikkel 0–1). */
function gewikkeld(o: Punt, a: Punt, wikkel: number): string {
  const dx = a.x - o.x, dy = a.y - o.y;
  const len = Math.hypot(dx, dy) || 1;
  const n = { x: dy / len, y: -dx / len };
  const uit = 14 * wikkel;
  const c1 = { x: o.x + dx / 3 + n.x * uit, y: o.y + dy / 3 + n.y * uit };
  const c2 = { x: o.x + (2 * dx) / 3 + n.x * uit, y: o.y + (2 * dy) / 3 + n.y * uit };
  const p = (q: Punt) => `${r1(q.x)} ${r1(q.y)}`;
  return `M ${p(o)} C ${p(c1)}, ${p(c2)}, ${p(a)}`;
}

export function activatie(fractie: number, rol: "hoofdbeweger" | "helper"): number {
  return fractie * (rol === "hoofdbeweger" ? 1 : 0.5);
}
