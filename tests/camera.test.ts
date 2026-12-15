import { describe, expect, test } from "vitest";
import { PerspectiveCamera, Vector3 } from "three";
import { beeldVerschuiving, cameraDoel, kiesKant, zetBeeldVerschuiving, type V3 } from "../src/componenten/camera";

const norm = (a: V3, b: V3): V3 => {
  const d: V3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const l = Math.hypot(...d);
  return [d[0] / l, d[1] / l, d[2] / l];
};
const afstand = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const huidig = { positie: [-1.1, 1.5, 1.3] as V3, doel: [-0.17, 1.2, 0] as V3 };
const klein = { min: [0, 0, 0] as V3, max: [0.2, 0.2, 0.2] as V3 };

describe("kiesKant", () => {
  test("kiest .r of namen zonder kant", () => {
    expect(kiesKant(["X.l", "X.r"])).toEqual(["X.r"]);
    expect(kiesKant(["Diaphragm"])).toEqual(["Diaphragm"]);
    expect(kiesKant(["Diaphragm", "X.l", "X.r"])).toEqual(["Diaphragm", "X.r"]);
  });
  test("blijft er niets over, dan alle namen", () => {
    expect(kiesKant(["Y.l"])).toEqual(["Y.l"]);
  });
});

describe("cameraDoel", () => {
  test("doel is het midden van de box", () => {
    const r = cameraDoel(klein, huidig);
    expect(r.doel[0]).toBeCloseTo(0.1);
    expect(r.doel[1]).toBeCloseTo(0.1);
    expect(r.doel[2]).toBeCloseTo(0.1);
  });
  test("achteraanzicht: camera achter het doel", () => {
    const r = cameraDoel(klein, huidig, "achter");
    expect(r.positie[2]).toBeLessThan(r.doel[2]);
    const r2 = cameraDoel(klein, huidig, "voor");
    expect(r2.positie[2]).toBeGreaterThan(r2.doel[2]);
    const r3 = cameraDoel(klein, huidig, "zij");
    expect(r3.positie[0]).toBeLessThan(r3.doel[0]);
  });
  test("zonder aanzicht blijft de richting behouden", () => {
    const r = cameraDoel(klein, huidig);
    const a = norm(r.positie, r.doel);
    const b = norm(huidig.positie, huidig.doel);
    a.forEach((v, i) => expect(v).toBeCloseTo(b[i]));
  });
  test("afstand is geklemd tussen 0,35 en 3", () => {
    const groot = cameraDoel({ min: [0, 0, 0], max: [10, 10, 10] }, huidig, "voor");
    expect(afstand(groot.positie, groot.doel)).toBeCloseTo(3);
    const punt = cameraDoel({ min: [1, 1, 1], max: [1, 1, 1] }, huidig, "voor");
    expect(afstand(punt.positie, punt.doel)).toBeCloseTo(0.35);
  });
  test("afstand is 2,5 x diagonaal", () => {
    const r = cameraDoel(klein, huidig, "voor");
    expect(afstand(r.positie, r.doel)).toBeCloseTo(2.5 * Math.hypot(0.2, 0.2, 0.2));
  });
});

describe("beeldVerschuiving: het draaipunt staat midden in het vrije deel rechts van de spierlijst", () => {
  test("1280×720: canvas 768 px, lijst tot 460 px → draaipunt op x = 614", () => {
    expect(beeldVerschuiving(768, 460)).toBe(230);
    expect(768 / 2 + beeldVerschuiving(768, 460)).toBe((460 + 768) / 2);
  });
  test("geen lijst of te weinig vrije ruimte: geen verschuiving", () => {
    expect(beeldVerschuiving(768, 0)).toBe(0);
    expect(beeldVerschuiving(600, 460)).toBe(0);
  });
  test("zetBeeldVerschuiving: het doel van de camera komt op het scherm op breedte/2 + dx", () => {
    const camera = new PerspectiveCamera(35, 768 / 720, 0.01, 20);
    camera.position.set(-1.1, 1.5, 1.3);
    const doel = new Vector3(-0.17, 1.2, 0);
    camera.lookAt(doel);
    camera.updateMatrixWorld();
    zetBeeldVerschuiving(camera, 768, 720, 230);
    const p = doel.clone().project(camera); // NDC, -1..1
    expect(((p.x + 1) / 2) * 768).toBeCloseTo(614);
    expect(((1 - p.y) / 2) * 720).toBeCloseTo(360);
    zetBeeldVerschuiving(camera, 768, 720, 0);
    expect(camera.view?.enabled ?? false).toBe(false);
    expect(((doel.clone().project(camera).x + 1) / 2) * 768).toBeCloseTo(384);
  });
});
