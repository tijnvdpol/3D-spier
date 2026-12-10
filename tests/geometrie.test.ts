import { describe, expect, test } from "vitest";
import { activatie, ankerPositie, armVoor, armZij, onderarmRotatie, roteer, spierLengte, spierPad, type ArmPose } from "../src/rigs/geometrie";
import { ankersVoor, ankersZij } from "../src/rigs/ankers";
import { alleSpieren, getBeweging, rigSpierId, rollenVan } from "../src/data";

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

  // vervangen door de richtingstest in taak 4
  test.skip("elke rig-spier heeft ankers in de rig van zijn bewegingen", () => {
    for (const s of alleSpieren)
      for (const r of rollenVan(s)) {
        const rig = getBeweging(r.beweging)!.rig;
        const id = rigSpierId(s.id, r.deelId);
        if (rig.startsWith("arm-zij")) expect(ankersZij[id], `${id} zij`).toBeDefined();
        if (rig === "arm-voor-schouder") expect(ankersVoor[id], `${id} voor`).toBeDefined();
      }
  });
});
