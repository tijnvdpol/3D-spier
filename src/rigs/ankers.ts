import type { RigId } from "../data/types";
import type { SpierAnkers } from "./geometrie";

// Zijaanzicht: zij > 0 is voorkant. Romp-t < 0 ligt boven het schoudergewricht (sleutelbeen, acromion, schouderbladkam).
export const ankersZij: Record<string, SpierAnkers> = {
  "biceps-brachii": {
    oorsprong: { segment: "romp", t: -0.02, zij: 9 },
    aanhechting: { segment: "onderarm", t: 0.12, zij: 5 },
  },
  brachialis: {
    oorsprong: { segment: "bovenarm", t: 0.5, zij: 6 },
    aanhechting: { segment: "onderarm", t: 0.08, zij: 4 },
  },
  brachioradialis: {
    oorsprong: { segment: "bovenarm", t: 0.68, zij: 8 },
    aanhechting: { segment: "onderarm", t: 0.95, zij: 5 },
  },
  "triceps-brachii": {
    oorsprong: { segment: "bovenarm", t: 0.25, zij: -8 },
    aanhechting: { segment: "onderarm", t: -0.05, zij: -8 },
  },
  "triceps-brachii#lange-kop": {
    oorsprong: { segment: "romp", t: 0.04, zij: -8 },
    aanhechting: { segment: "onderarm", t: -0.05, zij: -8 },
  },
  "deltoideus#voorste": {
    oorsprong: { segment: "romp", t: -0.07, zij: 14 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
  "deltoideus#middelste": {
    oorsprong: { segment: "romp", t: -0.09, zij: 0 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 0 },
  },
  "deltoideus#achterste": {
    oorsprong: { segment: "romp", t: -0.07, zij: -14 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: -4 },
  },
  // Mediale epicondylus en de rand erboven, net voor de elleboogas → midden van het spaakbeen, aan de voorkant.
  "pronator-teres": {
    oorsprong: { segment: "bovenarm", t: 0.95, zij: 3 },
    aanhechting: { segment: "onderarm", t: 0.45, zij: 4 },
  },
  // Punt van de processus coracoideus, vóór het schoudergewricht → binnenkant van de humerus, halverwege.
  coracobrachialis: {
    oorsprong: { segment: "romp", t: -0.03, zij: 13 },
    aanhechting: { segment: "bovenarm", t: 0.5, zij: 2 },
  },
  // Binnenste helft van het sleutelbeen: van opzij gezien ver vóór het gewricht en iets erboven → crista tuberculi majoris (voorkant).
  // Ver naar voren, zodat de aanhechting er rond 90° anteflexie niet vlak langs schiet.
  "pectoralis-major#clavicularis": {
    oorsprong: { segment: "romp", t: -0.04, zij: 34 },
    aanhechting: { segment: "bovenarm", t: 0.15, zij: 3 },
  },
  // Doornuitsteeksels van de onderste borstwervels, aan de rugzijde → bodem van de sulcus intertubercularis (voorkant).
  // De spier loopt over de onderpunt van het schouderblad naar de arm; het werkzame oorsprongspunt in dit zijaanzicht
  // ligt daar net onder (t 0.45, achterkant van de romp). Met een lager punt werd hij in de tweede helft van
  // "arm naar achteren bewegen" weer langer.
  "latissimus-dorsi": {
    oorsprong: { segment: "romp", t: 0.45, zij: -36 },
    aanhechting: { segment: "bovenarm", t: 0.25, zij: 8 },
  },
  // Angulus inferior van het schouderblad, achter en onder het gewricht → crista tuberculi minoris (voorkant).
  "teres-major": {
    oorsprong: { segment: "romp", t: 0.32, zij: -22 },
    aanhechting: { segment: "bovenarm", t: 0.2, zij: 3 },
  },
};

// Vooraanzicht van de rechterarm: zij > 0 is lateraal.
export const ankersVoor: Record<string, SpierAnkers> = {
  // Buitenrand van het acromion: boven de kop en iets lateraal (het acromion hangt over de kop heen).
  "deltoideus#middelste": {
    oorsprong: { segment: "romp", t: -0.11, zij: 8 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 8 },
  },
  "deltoideus#voorste": {
    oorsprong: { segment: "romp", t: -0.06, zij: -2 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
  "deltoideus#achterste": {
    oorsprong: { segment: "romp", t: -0.06, zij: 4 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
  // Fossa supraspinata, boven en mediaal van het gewricht → bovenste facet van het tuberculum majus (lateraal op de kop).
  supraspinatus: {
    oorsprong: { segment: "romp", t: -0.06, zij: -22 },
    aanhechting: { segment: "bovenarm", t: -0.02, zij: 9 },
  },
  // Punt van de processus coracoideus, mediaal van de kop → binnenkant van de humerus, halverwege.
  coracobrachialis: {
    oorsprong: { segment: "romp", t: 0.0, zij: -14 },
    aanhechting: { segment: "bovenarm", t: 0.5, zij: -4 },
  },
  // Borstbeen en ribkraakbeen → crista tuberculi majoris. Een geheven arm wordt vooral door de onderste vezels omlaag
  // getrokken; het werkzame oorsprongspunt ligt daarom laag, bij het ribkraakbeen van rib 5–6 net naast het borstbeen
  // (het midden van de borst is zij ≈ -78).
  "pectoralis-major#sternocostalis": {
    oorsprong: { segment: "romp", t: 0.5, zij: -62 },
    aanhechting: { segment: "bovenarm", t: 0.2, zij: 2 },
  },
  // Onderrug en bekkenkam, van voren geprojecteerd: laag en mediaal → bodem van de sulcus intertubercularis.
  "latissimus-dorsi": {
    oorsprong: { segment: "romp", t: 0.9, zij: -40 },
    aanhechting: { segment: "bovenarm", t: 0.18, zij: 0 },
  },
  // Angulus inferior van het schouderblad, van voren geprojecteerd → crista tuberculi minoris (mediaal).
  "teres-major": {
    oorsprong: { segment: "romp", t: 0.32, zij: -41 },
    aanhechting: { segment: "bovenarm", t: 0.18, zij: -3 },
  },
};

// Bovenaanzicht van de rechterschouder (schouderBoven): voren is +y, lateraal is +x.
// Romp: t loopt van de humeruskop (0) mediaal naar het midden van de borstkas (1 = 75 px); zij > 0 is voren, zij < 0 is achter.
// De oorsprongen op de romp zijn in beide schouder-boven-rigs dezelfde.
const bovenRomp = {
  ravenbek: { segment: "romp", t: 0.15, zij: 9 }, // punt van de processus coracoideus, voor-mediaal van de kop
  sleutelbeenLateraal: { segment: "romp", t: 0.16, zij: 4 }, // voorrand van het buitenste derde van het sleutelbeen
  sleutelbeenMediaal: { segment: "romp", t: 0.67, zij: 10 }, // binnenste helft van het sleutelbeen
  borstbeen: { segment: "romp", t: 0.9, zij: 22 }, // borstbeen en ribkraakbeen, vlak naast het midden
  spina: { segment: "romp", t: 0.05, zij: -16 }, // onderrand van het laterale deel van de schouderbladkam, vrijwel recht achter de kop
  infraspinata: { segment: "romp", t: 0.4, zij: -20 }, // fossa infraspinata, achterkant van het schouderblad
  subscapularis: { segment: "romp", t: 0.4, zij: -12 }, // fossa subscapularis, voorkant van het schouderblad
  margoLateralis: { segment: "romp", t: 0.24, zij: -12 }, // bovenste deel van de buitenrand van het schouderblad
  angulusInferior: { segment: "romp", t: 0.56, zij: -22 }, // onderpunt van het schouderblad, bij de binnenrand
  onderrug: { segment: "romp", t: 0.73, zij: -35 }, // doornuitsteeksels en fascia thoracolumbalis, achter
} as const;

// as="rotatie": het segment bovenarm loopt van de humeruskop (t = 0) in de richting van de onderarm (100 px).
// Bij hoek 0 (onderarm naar voren) is t > 0 voren en zij > 0 lateraal. De aanhechtingen liggen rond de kop (|t| ≤ 0.1) en draaien mee.
export const ankersBovenRotatie: Record<string, SpierAnkers> = {
  infraspinatus: { oorsprong: bovenRomp.infraspinata, aanhechting: { segment: "bovenarm", t: -0.04, zij: 8 } }, // middelste facet tuberculum majus
  "teres-minor": { oorsprong: bovenRomp.margoLateralis, aanhechting: { segment: "bovenarm", t: -0.07, zij: 6 } }, // onderste facet, achter
  "deltoideus#achterste": { oorsprong: bovenRomp.spina, aanhechting: { segment: "bovenarm", t: 0, zij: 5 } }, // tuberositas deltoidea, lateraal
  "deltoideus#voorste": { oorsprong: bovenRomp.sleutelbeenLateraal, aanhechting: { segment: "bovenarm", t: 0, zij: 5 } },
  subscapularis: { oorsprong: bovenRomp.subscapularis, aanhechting: { segment: "bovenarm", t: 0.08, zij: -3 } }, // tuberculum minus, voor-mediaal
  "teres-major": { oorsprong: bovenRomp.angulusInferior, aanhechting: { segment: "bovenarm", t: 0.07, zij: -2 } }, // crista tuberculi minoris
  "latissimus-dorsi": { oorsprong: bovenRomp.onderrug, aanhechting: { segment: "bovenarm", t: 0.08, zij: 0 } }, // bodem van de sulcus intertubercularis
  "pectoralis-major#clavicularis": { oorsprong: bovenRomp.sleutelbeenMediaal, aanhechting: { segment: "bovenarm", t: 0.08, zij: 3 } }, // crista tuberculi majoris
  "pectoralis-major#sternocostalis": { oorsprong: bovenRomp.borstbeen, aanhechting: { segment: "bovenarm", t: 0.08, zij: 3 } },
};

// as="horizontaal": de gestrekte arm op 90° abductie; bovenarm loopt van de kop (t = 0) naar de elleboog (110 px).
// zij > 0 is de achterkant van de arm (bij hoek 0 naar achter, bij hoek 90 naar lateraal), zij < 0 de voorkant.
export const ankersBovenHorizontaal: Record<string, SpierAnkers> = {
  "pectoralis-major#clavicularis": { oorsprong: bovenRomp.sleutelbeenMediaal, aanhechting: { segment: "bovenarm", t: 0.2, zij: -5 } }, // crista tuberculi majoris
  "pectoralis-major#sternocostalis": { oorsprong: bovenRomp.borstbeen, aanhechting: { segment: "bovenarm", t: 0.2, zij: -5 } },
  "deltoideus#voorste": { oorsprong: bovenRomp.sleutelbeenLateraal, aanhechting: { segment: "bovenarm", t: 0.45, zij: -3 } }, // tuberositas deltoidea
  coracobrachialis: { oorsprong: bovenRomp.ravenbek, aanhechting: { segment: "bovenarm", t: 0.5, zij: -2 } }, // binnenkant, halverwege
  "deltoideus#achterste": { oorsprong: bovenRomp.spina, aanhechting: { segment: "bovenarm", t: 0.45, zij: 3 } },
  infraspinatus: { oorsprong: bovenRomp.infraspinata, aanhechting: { segment: "bovenarm", t: 0.06, zij: 5 } }, // middelste facet tuberculum majus
  "teres-minor": { oorsprong: bovenRomp.margoLateralis, aanhechting: { segment: "bovenarm", t: 0.06, zij: 7 } }, // onderste facet, achter
};

// Achteraanzicht van de rechterkant van de rug (schouderbladPose): lateraal is +x, ongeveer 6 px per cm.
// Romp = wervelkolom (x = 150) van y = 0 (C2) tot y = 240 (L1); een borstwervel is ongeveer 15 px (C7 ≈ 45, T1 ≈ 60, T8 ≈ 165).
//   zij > 0 is lateraal.
// Schouderblad: t loopt langs de binnenrand van de angulus superior (0) naar de angulus inferior (1, 90 px); zij > 0 is lateraal.
//   Ter oriëntatie in rust: acromion ≈ (t -0.04, zij 70), wortel van de spina ≈ (t 0.2, zij 3).
// diepte > 0 is naar de voorkant van het lichaam (van de kijker af); 0 = het vlak van de binnenrand van het schouderblad en de
//   doornuitsteeksels. De borstkas is hier ongeveer 13–18 cm diep. Bij protractie glijdt het schouderblad om de borstkas naar
//   voren (zie schouderbladPose); daarom hebben de ankers aan de voorkant (ravenbek, ribben) een diepte.
export const ankersSchouderblad: Record<string, SpierAnkers> = {
  // Nekband en achterhoofd (hoogte C2–C3) → buitenste derde van het sleutelbeen, vlak mediaal van het acromion (≈ 7 cm naar voren).
  "trapezius#descendens": {
    oorsprong: { segment: "romp", t: 0.05, zij: 8 },
    aanhechting: { segment: "schouderblad", t: -0.11, zij: 59, diepte: 40 },
  },
  // Doornuitsteeksels C7–T3 → acromion en bovenrand van de spina (≈ 4 cm naar voren).
  "trapezius#transversa": {
    oorsprong: { segment: "romp", t: 0.25, zij: 0 },
    aanhechting: { segment: "schouderblad", t: 0.03, zij: 48, diepte: 25 },
  },
  // Doornuitsteeksels T4–T12 (zwaartepunt rond T9, waar de vezels steiler omhoog lopen) → wortel van de spina scapulae.
  "trapezius#ascendens": { oorsprong: { segment: "romp", t: 0.75, zij: 0 }, aanhechting: { segment: "schouderblad", t: 0.2, zij: 3 } },
  // Doornuitsteeksels C7–T5 → binnenrand van de spina tot de onderpunt.
  rhomboidei: { oorsprong: { segment: "romp", t: 0.31, zij: 0 }, aanhechting: { segment: "schouderblad", t: 0.6, zij: 0 } },
  // Dwarsuitsteeksels C1–C4, iets naast en voor de doornuitsteeksels → bovenhoek tot de spina.
  "levator-scapulae": {
    oorsprong: { segment: "romp", t: 0.03, zij: 22, diepte: 20 },
    aanhechting: { segment: "schouderblad", t: 0.08, zij: 0 },
  },
  // Voorkant: slippen op de zijkant van de ribben 6–8, van achteren gezien op de zijkant van de borstkas (≈ 16 cm naast de
  // wervelkolom, ≈ 10 cm naar voren) → voorkant van de binnenrand, vooral bij de onderpunt.
  "serratus-anterior": {
    oorsprong: { segment: "romp", t: 0.67, zij: 97, diepte: 60 },
    aanhechting: { segment: "schouderblad", t: 0.85, zij: 2, diepte: 3 },
  },
  // Voorkant: ribben 3–5 bij het ribkraakbeen (van achteren geprojecteerd ≈ 9 cm naast het midden, rond T7; ≈ 16 cm naar voren)
  // → punt van de processus coracoideus (≈ 9 cm naar voren). De spier loopt schuin omhoog naar lateraal en naar achteren.
  "pectoralis-minor": {
    oorsprong: { segment: "romp", t: 0.63, zij: 54, diepte: 95 },
    aanhechting: { segment: "schouderblad", t: 0.08, zij: 44, diepte: 55 },
  },
};

/** De ankertabel van een rig; undefined voor de onderarm-rig, die zijn spieren zelf berekent (onderarmSpier). */
export function ankersVoorRig(rig: RigId): Record<string, SpierAnkers> | undefined {
  switch (rig) {
    case "arm-zij-elleboog":
    case "arm-zij-schouder":
      return ankersZij;
    case "arm-voor-schouder":
      return ankersVoor;
    case "schouder-boven-rotatie":
      return ankersBovenRotatie;
    case "schouder-boven-horizontaal":
      return ankersBovenHorizontaal;
    case "schouderblad-elevatie":
    case "schouderblad-retractie":
    case "schouderblad-rotatie":
      return ankersSchouderblad;
    case "onderarm-rotatie":
      return undefined;
  }
}
