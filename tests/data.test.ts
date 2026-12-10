import { describe, expect, test } from "vitest";
import meshNamen from "../src/data/meshNamen.json";
import { latijnseNamen } from "../src/data/namen";
import {
  alleBewegingen,
  alleSpieren,
  basisNaam,
  deelIdVoorMesh,
  deelnemers,
  getBeweging,
  getSpier,
  meshesVoorSpier,
  naamVoorMesh,
  rigSpierId,
  rollenVan,
  spierVoorMesh,
} from "../src/data";

describe("namen", () => {
  test("basisNaam strip kant- en volgnummers", () => {
    expect(basisNaam("Brachialis muscle.l")).toBe("Brachialis muscle");
    expect(basisNaam("Deltoid muscle.g")).toBe("Deltoid muscle");
    expect(basisNaam("X.001")).toBe("X");
    expect(basisNaam("Frontal bone")).toBe("Frontal bone");
  });

  test("links en rechts geven dezelfde spier", () => {
    expect(spierVoorMesh("Brachialis muscle.l")?.id).toBe("brachialis");
    expect(spierVoorMesh("Brachialis muscle.r")?.id).toBe("brachialis");
    expect(spierVoorMesh("Clavicular part of deltoid muscle.r")?.id).toBe("deltoideus");
    expect(spierVoorMesh("Long head of triceps brachii.l")?.id).toBe("triceps-brachii");
    expect(spierVoorMesh("Temporalis muscle.l")).toBeUndefined();
  });

  test("deelIdVoorMesh vindt het deel, of niets bij de spier zelf", () => {
    expect(deelIdVoorMesh("Clavicular part of deltoid muscle.l")).toBe("voorste");
    expect(deelIdVoorMesh("Acromial part of deltoid muscle.r")).toBe("middelste");
    expect(deelIdVoorMesh("Long head of triceps brachii.r")).toBe("lange-kop");
    expect(deelIdVoorMesh("Lateral head of triceps brachii.r")).toBeUndefined();
    expect(deelIdVoorMesh("Temporalis muscle.l")).toBeUndefined();
  });

  test("elke meshId bestaat in het model", () => {
    const basis = new Set(meshNamen.map((m) => basisNaam(m.naam)));
    for (const s of alleSpieren) for (const id of meshesVoorSpier(s)) expect(basis).toContain(id);
  });

  test("meshesVoorSpier bevat spier en delen", () => {
    expect(meshesVoorSpier(getSpier("triceps-brachii")!).sort()).toEqual([
      "Lateral head of triceps brachii",
      "Long head of triceps brachii",
      "Medial head of triceps brachii",
    ]);
  });
});

describe("inhoud", () => {
  test("de zes bewegingen van fase 1", () => {
    expect(alleBewegingen.map((b) => [b.id, b.rig, b.bereik])).toEqual([
      ["elleboog-flexie", "arm-zij-elleboog", [0, 140]],
      ["elleboog-extensie", "arm-zij-elleboog", [140, 0]],
      ["onderarm-supinatie", "onderarm-rotatie", [0, 160]],
      ["schouder-anteflexie", "arm-zij-schouder", [0, 150]],
      ["schouder-retroflexie", "arm-zij-schouder", [0, -50]],
      ["schouder-abductie", "arm-voor-schouder", [0, 150]],
    ]);
    expect(getBeweging("onderarm-supinatie")?.naam).toBe("onderarm naar buiten draaien (handpalm omhoog)");
  });

  test("elke rol verwijst naar een bestaande beweging en elke beweging heeft een hoofdbeweger", () => {
    for (const s of alleSpieren)
      for (const r of rollenVan(s)) expect(getBeweging(r.beweging), `${s.id} → ${r.beweging}`).toBeDefined();
    for (const b of alleBewegingen)
      expect(deelnemers(b.id).some((d) => d.rol === "hoofdbeweger"), b.id).toBe(true);
  });

  test("uitgewerkte spieren hebben alle velden en een tweede bron naast Kenhub", () => {
    expect(alleSpieren.map((s) => s.id)).toEqual([
      "biceps-brachii", "brachialis", "brachioradialis", "triceps-brachii", "deltoideus",
    ]);
    for (const s of alleSpieren) {
      expect(s.status).toBe("gecontroleerd");
      expect(s.latijn).toMatch(/^Musculus /);
      for (const veld of [s.nederlands, s.vorm, s.oorsprong, s.aanhechting, s.uitleg]) expect(veld?.length).toBeGreaterThan(3);
      expect(s.gewrichten).toBeGreaterThanOrEqual(1);
      expect(s.oefeningen.length).toBeGreaterThanOrEqual(3);
      for (const b of s.bronnen) expect(b).toMatch(/^https:\/\//);
      expect(s.bronnen.filter((b) => !b.includes("kenhub.com")).length, s.id).toBeGreaterThanOrEqual(1);
    }
  });

  test("deelnemers van elleboog-flexie", () => {
    expect(deelnemers("elleboog-flexie").map((d) => [d.spier.id, d.rol])).toEqual(
      expect.arrayContaining([
        ["biceps-brachii", "hoofdbeweger"],
        ["brachialis", "hoofdbeweger"],
        ["brachioradialis", "helper"],
      ]),
    );
  });

  test("deelnemers geven het deel mee", () => {
    expect(deelnemers("schouder-abductie").map((d) => [d.spier.id, d.rol, d.deelId])).toEqual(
      expect.arrayContaining([
        ["deltoideus", "hoofdbeweger", "middelste"],
        ["deltoideus", "helper", "voorste"],
      ]),
    );
    expect(deelnemers("schouder-retroflexie").map((d) => [d.spier.id, d.rol, d.deelId])).toEqual([
      ["triceps-brachii", "helper", "lange-kop"],
      ["deltoideus", "hoofdbeweger", "achterste"],
    ]);
  });

  test("rollenVan: eerst de spier zelf, dan de delen, met deelnaam", () => {
    const t = rollenVan(getSpier("triceps-brachii")!);
    expect(t[0]).toMatchObject({ beweging: "elleboog-extensie", rol: "hoofdbeweger" });
    expect(t[0].deelId).toBeUndefined();
    expect(t.map((r) => [r.beweging, r.deelId])).toEqual([
      ["elleboog-extensie", undefined],
      ["schouder-retroflexie", "lange-kop"],
    ]);
    expect(t[1].deelNaam).toBeTruthy();
    expect(rollenVan(getSpier("biceps-brachii")!).map((r) => r.beweging)).toEqual([
      "elleboog-flexie", "onderarm-supinatie", "schouder-anteflexie",
    ]);
    expect(rollenVan(getSpier("biceps-brachii")!)[0].voorwaarde).toBe("het sterkst met de handpalm naar boven");
  });

  test("rigSpierId", () => {
    expect(rigSpierId("biceps-brachii")).toBe("biceps-brachii");
    expect(rigSpierId("deltoideus", "voorste")).toBe("deltoideus#voorste");
  });
});

describe("latijnse namen", () => {
  const spierBasisnamen = new Set(
    (meshNamen as { naam: string; systeem: string }[]).filter((m) => m.systeem === "spier").map((m) => basisNaam(m.naam)),
  );

  test("precies één naam per spier-basisnaam", () => {
    expect(new Set(Object.keys(latijnseNamen))).toEqual(spierBasisnamen);
  });

  test("elke naam is Latijn en geen Engels", () => {
    for (const [sleutel, latijn] of Object.entries(latijnseNamen)) {
      expect(latijn, sleutel).toMatch(/^[A-Z(]/);
      expect(latijn, sleutel).not.toContain(" muscle");
    }
  });

  test("steekproeven", () => {
    expect(latijnseNamen["Temporalis muscle"]).toBe("Musculus temporalis");
    expect(latijnseNamen["Clavicular part of deltoid muscle"]).toBe("Pars clavicularis musculi deltoidei");
    expect(latijnseNamen["Diaphragm"]).toBe("Diaphragma");
    expect(latijnseNamen["Rotatores"]).toBe("Musculi rotatores");
    expect(latijnseNamen["(Adductor minimus)"]).toBe("Musculus adductor minimus");
  });

  test("naamVoorMesh", () => {
    expect(naamVoorMesh("Temporalis muscle.l")).toEqual({ latijn: "Musculus temporalis", engels: "Temporalis muscle" });
    expect(naamVoorMesh("Onbekend ding.l")).toBeUndefined();
  });
});
