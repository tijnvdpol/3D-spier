import { describe, expect, test } from "vitest";
import {
  activatie, ankerPositie, armVoor, armZij, onderarmRotatie, roteer, schouderBoven, schouderbladPose, spierLengte, spierPad, type ArmPose,
} from "../src/rigs/geometrie";
import { ankersVoor, ankersZij } from "../src/rigs/ankers";
import { spierLengteInRig } from "../src/rigs/lengte";
import { alleBewegingen, deelnemers, getBeweging, rigSpierId } from "../src/data";

const L = (id: string, p: ArmPose) => spierLengte(p, ankersZij[id]);
const dichtbij = (a: { x: number; y: number }, b: { x: number; y: number }) => {
  expect(a.x).toBeCloseTo(b.x, 6);
  expect(a.y).toBeCloseTo(b.y, 6);
};

describe("basisgeometrie", () => {
  test("roteer draait om een punt", () => {
    dichtbij(roteer({ x: 1, y: 0 }, { x: 0, y: 0 }, 90), { x: 0, y: 1 });
    dichtbij(roteer({ x: 5, y: 5 }, { x: 5, y: 5 }, 37), { x: 5, y: 5 });
  });

  test("armZij: 0/0 hangt recht omlaag met segmentlengtes 110 en 100", () => {
    const p = armZij(0, 0);
    expect(p.elleboog.x).toBeCloseTo(p.schouder.x);
    expect(p.elleboog.y - p.schouder.y).toBeCloseTo(110);
    expect(p.pols.y - p.elleboog.y).toBeCloseTo(100);
  });

  test("armZij: positieve hoeken gaan naar voren (+x)", () => {
    expect(armZij(90, 0).elleboog.x).toBeGreaterThan(armZij(0, 0).elleboog.x + 100);
    const gebogen = armZij(0, 90);
    expect(gebogen.pols.x - gebogen.elleboog.x).toBeCloseTo(100);
    expect(gebogen.pols.y).toBeCloseTo(gebogen.elleboog.y);
  });

  test("armVoor: abductie draait de arm zijwaarts omhoog", () => {
    const p0 = armVoor(0), p90 = armVoor(90);
    expect(p0.pols.y).toBeGreaterThan(p0.schouder.y);
    expect(p90.pols.y).toBeCloseTo(p90.schouder.y);
    expect(Math.abs(p90.pols.x - p90.schouder.x)).toBeCloseTo(210);
    expect(armVoor(150).pols.y).toBeLessThan(p90.schouder.y);
  });

  test("ankerPositie volgt het segment", () => {
    const p = armZij(0, 0);
    dichtbij(ankerPositie(p, { segment: "bovenarm", t: 0.5, zij: 0 }), { x: p.schouder.x, y: p.schouder.y + 55 });
    expect(ankerPositie(p, { segment: "bovenarm", t: 0.5, zij: 10 }).x).toBeCloseTo(p.schouder.x + 10);
    expect(ankerPositie(armVoor(0), { segment: "bovenarm", t: 0.5, zij: 10 }).x).toBeCloseTo(armVoor(0).schouder.x - 10);
  });

  test("spierPad is een gesloten pad en wordt breder bij activatie", () => {
    const o = { x: 0, y: 0 }, a = { x: 0, y: 100 };
    expect(spierPad(o, a, 0)).toMatch(/^M .* Z$/);
    const breedte = (d: string) => Math.max(...d.match(/-?\d+(\.\d+)?/g)!.map(Number).filter((_, i) => i % 2 === 0).map(Math.abs));
    expect(breedte(spierPad(o, a, 1))).toBeGreaterThan(breedte(spierPad(o, a, 0)));
  });
});

describe("spieren werken in de juiste richting", () => {
  test("biceps en brachialis worden korter bij elleboog buigen, triceps langer", () => {
    for (const id of ["biceps-brachii", "brachialis", "brachioradialis"])
      expect(L(id, armZij(0, 120)), id).toBeLessThan(L(id, armZij(0, 0)));
    expect(L("triceps-brachii", armZij(0, 120))).toBeGreaterThan(L("triceps-brachii", armZij(0, 0)));
    expect(L("triceps-brachii#lange-kop", armZij(0, 120))).toBeGreaterThan(L("triceps-brachii#lange-kop", armZij(0, 0)));
  });

  test("voorste deltoid korter bij anteflexie, achterste langer; omgekeerd bij retroflexie", () => {
    const rust = armZij(0, 0), voor = armZij(90, 0), achter = armZij(-40, 0);
    expect(L("deltoideus#voorste", voor)).toBeLessThan(L("deltoideus#voorste", rust));
    expect(L("deltoideus#achterste", voor)).toBeGreaterThan(L("deltoideus#achterste", rust));
    expect(L("deltoideus#voorste", achter)).toBeGreaterThan(L("deltoideus#voorste", rust));
    expect(L("deltoideus#achterste", achter)).toBeLessThan(L("deltoideus#achterste", rust));
    expect(L("triceps-brachii#lange-kop", achter)).toBeLessThan(L("triceps-brachii#lange-kop", rust));
    expect(L("biceps-brachii", voor)).toBeLessThan(L("biceps-brachii", rust));
  });

  test("middelste deltoid korter bij abductie", () => {
    expect(spierLengte(armVoor(90), ankersVoor["deltoideus#middelste"])).toBeLessThan(
      spierLengte(armVoor(0), ankersVoor["deltoideus#middelste"]),
    );
  });

  test("onderarmrotatie: gekruist bij 0, parallel en handpalm zichtbaar bij 160", () => {
    const p = onderarmRotatie(0), s = onderarmRotatie(160);
    expect(p.radius[1].x).toBeLessThan(p.ulna[1].x);
    expect(p.handpalmZichtbaar).toBe(false);
    expect(s.radius[1].x).toBeGreaterThan(s.ulna[1].x);
    expect(s.handpalmZichtbaar).toBe(true);
    expect(s.radius[1].x - s.radius[0].x).toBeCloseTo(s.ulna[1].x - s.ulna[0].x);
  });

  test("activatie", () => {
    expect(activatie(1, "hoofdbeweger")).toBe(1);
    expect(activatie(1, "helper")).toBe(0.5);
    expect(activatie(0.5, "hoofdbeweger")).toBe(0.5);
  });
});

describe("rigs van fase 2a", () => {
  test("schouderBoven: rotatie draait de onderarm naar buiten (+x), horizontaal naar voren (+y)", () => {
    const r0 = schouderBoven("rotatie", 0), r60 = schouderBoven("rotatie", 60), rMin = schouderBoven("rotatie", -80);
    expect(r0.hand.x).toBeCloseTo(r0.kop.x); expect(r0.hand.y).toBeGreaterThan(r0.kop.y);
    expect(r60.hand.x).toBeGreaterThan(r0.kop.x); expect(rMin.hand.x).toBeLessThan(r0.kop.x);
    const h0 = schouderBoven("horizontaal", 0), h90 = schouderBoven("horizontaal", 90);
    expect(h0.hand.y).toBeCloseTo(h0.kop.y); expect(h0.hand.x).toBeGreaterThan(h0.kop.x);
    expect(h90.hand.x).toBeCloseTo(h90.kop.x); expect(h90.hand.y).toBeGreaterThan(h90.kop.y);
  });
  test("schouderbladPose: elevatie omhoog, retractie mediaal, rotatie draait de angulus inferior lateraal", () => {
    const rust = schouderbladPose({});
    expect(schouderbladPose({ elevatie: 30 }).acromion.y).toBeLessThan(rust.acromion.y);
    expect(schouderbladPose({ retractie: 20 }).angulusInferior.x).toBeLessThan(rust.angulusInferior.x);
    expect(schouderbladPose({ retractie: -25 }).angulusInferior.x).toBeGreaterThan(rust.angulusInferior.x);
    const rot = schouderbladPose({ rotatie: 60 });
    expect(rot.angulusInferior.x).toBeGreaterThan(rust.angulusInferior.x);
    expect(rot.acromion.y).toBeLessThan(rust.acromion.y);
  });
  test("armZij vult de segmenten", () => {
    const p = armZij(30, 40);
    expect(p.segmenten.bovenarm).toEqual([p.schouder, p.elleboog]);
    expect(p.segmenten.onderarm).toEqual([p.elleboog, p.pols]);
  });
  // De algemene richtingstest: elke deelnemer wordt korter bij zijn eigen beweging.
  const gevallen = alleBewegingen.flatMap((b) => deelnemers(b.id).map((d) => [b.id, rigSpierId(d.spier.id, d.deelId)] as const));
  const wordtKorter = (bewegingId: string, id: string) => {
    const b = getBeweging(bewegingId)!;
    const l0 = spierLengteInRig(b.rig, id, b.bereik[0]), l1 = spierLengteInRig(b.rig, id, b.bereik[1]);
    expect(l0, `ankers voor ${id} in ${b.rig}`).toBeDefined();
    expect(l1!).toBeLessThan(l0! - 1); // minstens 1 px: zichtbaar in de rig
  };
  // Bekende uitzondering (taak 4): de pectoralis minor trekt het schouderblad naar voren, om de borstkas heen. Die beweging
  // gaat de diepte in. In het achteraanzicht schuift de ravenbek bij protractie alleen naar lateraal, weg van de ribben 3–5,
  // die mediaal ervan liggen. Geen anatomisch juist anker maakt hem daar korter. test.fails: wordt rood zodra het wel lukt.
  const uitzondering = (bewegingId: string, id: string) => bewegingId === "schouderblad-protractie" && id === "pectoralis-minor";
  test.each(gevallen.filter(([b, id]) => !uitzondering(b, id)))("%s: %s wordt korter", wordtKorter);
  test.fails.each(gevallen.filter(([b, id]) => uitzondering(b, id)))("%s: %s wordt korter (bekende uitzondering)", wordtKorter);
});
