import { describe, expect, test } from "vitest";
import meshNamen from "../src/data/meshNamen.json";
import { latijnseNamen } from "../src/data/namen";
import {
  aantalSpieren,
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
  regios,
  rollenVan,
  spierenInRegio,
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

  test("aantalSpieren telt een spier met delen één keer en een onbekende mesh apart", () => {
    expect(aantalSpieren([])).toBe(0);
    expect(aantalSpieren(meshesVoorSpier(getSpier("deltoideus")!))).toBe(1);
    expect(aantalSpieren([...meshesVoorSpier(getSpier("trapezius")!), "Temporalis muscle", "Masseter muscle"])).toBe(3);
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
  test("de zes bewegingen van fase 1 blijven, gevolgd door de elf nieuwe", () => {
    expect(alleBewegingen.slice(0, 6).map((b) => [b.id, b.rig, b.bereik])).toEqual([
      ["elleboog-flexie", "arm-zij-elleboog", [0, 140]],
      ["elleboog-extensie", "arm-zij-elleboog", [140, 0]],
      ["onderarm-supinatie", "onderarm-rotatie", [0, 160]],
      ["schouder-anteflexie", "arm-zij-schouder", [0, 150]],
      ["schouder-retroflexie", "arm-zij-schouder", [0, -50]],
      ["schouder-abductie", "arm-voor-schouder", [0, 150]],
    ]);
    expect(getBeweging("onderarm-supinatie")?.naam).toBe("onderarm naar buiten draaien (handpalm omhoog)");
    expect(alleBewegingen.slice(6).map((b) => [b.id, b.rig, b.bereik])).toEqual([
      ["onderarm-pronatie", "onderarm-rotatie", [160, 0]],
      ["schouder-adductie", "arm-voor-schouder", [150, 0]],
      ["schouder-exorotatie", "schouder-boven-rotatie", [0, 60]],
      ["schouder-endorotatie", "schouder-boven-rotatie", [0, -80]],
      ["schouder-horizontale-adductie", "schouder-boven-horizontaal", [0, 110]],
      ["schouder-horizontale-abductie", "schouder-boven-horizontaal", [90, -20]],
      ["schouderblad-elevatie", "schouderblad-elevatie", [0, 30]],
      ["schouderblad-depressie", "schouderblad-elevatie", [0, -10]],
      ["schouderblad-retractie", "schouderblad-retractie", [0, 20]],
      ["schouderblad-protractie", "schouderblad-retractie", [0, -25]],
      ["schouderblad-opwaartse-rotatie", "schouderblad-rotatie", [0, 60]],
    ]);
    expect(getBeweging("onderarm-pronatie")?.naam).toBe("onderarm naar binnen draaien (handpalm omlaag)");
    expect(getBeweging("schouderblad-protractie")?.naam).toBe("schouderblad naar voren, om de borstkas");
    for (const b of alleBewegingen) expect(b.gewricht.length, b.id).toBeGreaterThan(3);
  });

  test("regio's en spieren per regio, gesorteerd op diepte", () => {
    expect(regios.map((r) => r.id)).toEqual(["schouder", "arm", "romp", "heup", "bovenbeen", "onderbeen"]);
    expect(regios.map((r) => r.naam)).toEqual([
      "Schouder, borst en bovenrug", "Arm", "Romp", "Heup", "Bovenbeen", "Onderbeen",
    ]);
    expect(spierenInRegio("schouder").map((s) => s.id).sort()).toEqual([
      "latissimus-dorsi", "levator-scapulae", "pectoralis-major", "pectoralis-minor", "rhomboidei", "serratus-anterior",
      "subscapularis", "supraspinatus", "teres-major", "teres-minor", "trapezius", "infraspinatus",
    ].sort());
    expect(spierenInRegio("arm").map((s) => s.id).sort()).toEqual([
      "biceps-brachii", "brachialis", "brachioradialis", "coracobrachialis", "deltoideus", "pronator-teres",
      "supinator", "triceps-brachii",
    ]);
    expect(spierenInRegio("heup")).toEqual([]);
    for (const r of regios) {
      const d = spierenInRegio(r.id).map((s) => s.diepte);
      expect(d, r.id).toEqual([...d].sort((a, b) => a - b));
    }
    expect(spierenInRegio("arm")[0].id).toBe("deltoideus");
  });

  test("elke rol verwijst naar een bestaande beweging en elke beweging heeft een hoofdbeweger", () => {
    for (const s of alleSpieren)
      for (const r of rollenVan(s)) expect(getBeweging(r.beweging), `${s.id} → ${r.beweging}`).toBeDefined();
    for (const b of alleBewegingen)
      expect(deelnemers(b.id).some((d) => d.rol === "hoofdbeweger"), b.id).toBe(true);
  });

  test("uitgewerkte spieren hebben alle velden en een tweede bron naast Kenhub", () => {
    const fase1 = ["biceps-brachii", "brachialis", "brachioradialis", "triceps-brachii", "deltoideus"];
    expect(alleSpieren).toHaveLength(20);
    expect(new Set(alleSpieren.map((s) => s.id)).size).toBe(20);
    for (const s of alleSpieren) {
      expect(s.status, s.id).not.toBe("alleen-naam");
      expect(s.status, s.id).toBe(fase1.includes(s.id) ? "gecontroleerd" : "concept");
      expect(s.latijn, s.id).toMatch(/^Muscul(us|i) /);
      expect(s.aanzicht, s.id).toMatch(/^(voor|achter|zij)$/);
      for (const veld of [s.nederlands, s.vorm, s.oorsprong, s.aanhechting, s.uitleg]) expect(veld?.length, s.id).toBeGreaterThan(3);
      expect(s.gewrichten).toBeGreaterThanOrEqual(1);
      expect(s.oefeningen.length, s.id).toBeGreaterThanOrEqual(3);
      expect(s.bronnen.length, s.id).toBeGreaterThanOrEqual(2);
      for (const b of s.bronnen) expect(b).toMatch(/^https:\/\//);
      expect(s.bronnen.filter((b) => !b.includes("kenhub.com")).length, s.id).toBeGreaterThanOrEqual(1);
      for (const b of s.bijnamen ?? []) expect(b, s.id).toBe(b.toLowerCase());
    }
  });

  test("fase-1-spieren krijgen aanzicht en bijnamen", () => {
    expect(["biceps-brachii", "brachialis", "brachioradialis", "triceps-brachii", "deltoideus"].map((id) => getSpier(id)!.aanzicht))
      .toEqual(["voor", "voor", "voor", "achter", "zij"]);
    expect(getSpier("deltoideus")!.bijnamen).toEqual(["delts"]);
    expect(getSpier("biceps-brachii")!.bijnamen).toEqual(["biceps"]);
    expect(getSpier("triceps-brachii")!.bijnamen).toEqual(["triceps"]);
    expect(getSpier("deltoideus")!.regio).toBe("arm");
    expect(getSpier("pectoralis-major")!.bijnamen).toEqual(["pecs", "borst", "borstspier"]);
    expect(getSpier("infraspinatus")!.bijnamen).toEqual(["rotator cuff", "rotatorenmanchet"]);
  });

  const H = "hoofdbeweger";
  const rollencontract: Record<string, string[]> = {
    "elleboog-flexie": [`biceps-brachii:${H}`, `brachialis:${H}`, "brachioradialis:helper", "pronator-teres:helper"],
    "elleboog-extensie": [`triceps-brachii:${H}`],
    "onderarm-supinatie": [`biceps-brachii:${H}`, `supinator:${H}`],
    "schouder-anteflexie": [
      // Brief: clavicularis helper. Kenhub (schoudergewricht) noemt deltoideus voorste deel en pectoralis major
      // pars clavicularis samen de "prime flexors"; de bron wint.
      "biceps-brachii:helper", `deltoideus#voorste:${H}`, `pectoralis-major#clavicularis:${H}`, "coracobrachialis:helper",
    ],
    "schouder-retroflexie": [
      "triceps-brachii#lange-kop:helper", `deltoideus#achterste:${H}`, `latissimus-dorsi:${H}`, "teres-major:helper",
    ],
    // Brief: supraspinatus helper. Inhoudscontrole schouder (bevinding 13): Kenhub (schoudergewricht) "The prime
    // abductors of the arm are the supraspinatus and deltoid muscles", EMG en zenuwblokkades idem; de bron wint.
    "schouder-abductie": [`deltoideus#middelste:${H}`, "deltoideus#voorste:helper", `supraspinatus:${H}`],
    "onderarm-pronatie": [`pronator-teres:${H}`],
    "schouder-adductie": [
      // Brief: teres-major helper. Inhoudscontrole schouder (bevinding 5): Ackland 2008 noemt hem een van de
      // effectiefste adductoren, Kenhub "powerful adductors", UW "Adducts"; de bron wint.
      `pectoralis-major#sternocostalis:${H}`, `latissimus-dorsi:${H}`, `teres-major:${H}`, "coracobrachialis:helper",
    ],
    "schouder-exorotatie": [`infraspinatus:${H}`, `teres-minor:${H}`, "deltoideus#achterste:helper"],
    "schouder-endorotatie": [
      // Brief: teres-major helper. Kenhub (schoudergewricht): "Internal rotation is primarily performed by the
      // subscapularis and teres major muscles"; de bron wint.
      `subscapularis:${H}`, "pectoralis-major#clavicularis:helper", "pectoralis-major#sternocostalis:helper",
      "latissimus-dorsi:helper", `teres-major:${H}`, "deltoideus#voorste:helper",
    ],
    "schouder-horizontale-adductie": [
      `pectoralis-major#clavicularis:${H}`, `pectoralis-major#sternocostalis:${H}`, "deltoideus#voorste:helper",
      "coracobrachialis:helper",
    ],
    "schouder-horizontale-abductie": [`deltoideus#achterste:${H}`, "infraspinatus:helper", "teres-minor:helper"],
    "schouderblad-elevatie": [`trapezius#descendens:${H}`, `levator-scapulae:${H}`, "rhomboidei:helper"],
    "schouderblad-depressie": [`trapezius#ascendens:${H}`, "pectoralis-minor:helper"],
    "schouderblad-retractie": [`trapezius#transversa:${H}`, `rhomboidei:${H}`],
    "schouderblad-protractie": [`serratus-anterior:${H}`, "pectoralis-minor:helper"],
    "schouderblad-opwaartse-rotatie": [`trapezius#descendens:${H}`, `trapezius#ascendens:${H}`, `serratus-anterior:${H}`],
  };

  test("het rollencontract dekt elke beweging", () => {
    expect(Object.keys(rollencontract).sort()).toEqual(alleBewegingen.map((b) => b.id).sort());
  });

  test.each(Object.entries(rollencontract))("rollencontract %s", (beweging, verwacht) => {
    expect(deelnemers(beweging).map((d) => `${rigSpierId(d.spier.id, d.deelId)}:${d.rol}`).sort()).toEqual(
      [...verwacht].sort(),
    );
  });

  test("voorwaarden bij de nieuwe rollen", () => {
    const voorwaarde = (beweging: string, id: string) =>
      deelnemers(beweging).find((d) => rigSpierId(d.spier.id, d.deelId) === id)?.voorwaarde;
    // Inhoudscontrole schouder (bevinding 21): de supinator is niet "het sterkst" met gestrekte elleboog (Kenhub).
    expect(voorwaarde("onderarm-supinatie", "supinator")).toBe(
      "werkt in elke stand van de elleboog; bij langzaam draaien zonder weerstand en met gestrekte elleboog doet hij het vrijwel alleen",
    );
    // Inhoudscontrole schouder (bevinding 12): EMG (Reed 2013, Wickham 2010) en zenuwblokkades (Howell 1986) laten
    // zien dat hij door de hele abductie meewerkt, niet "vooral aan het begin".
    expect(voorwaarde("schouder-abductie", "supraspinatus")).toBe(
      "vanaf het begin en door de hele beweging, samen met de deltoideus",
    );
    expect(voorwaarde("schouder-anteflexie", "pectoralis-major#clavicularis")).toMatch(/^vooral tot ongeveer schouderhoogte/);
    expect(voorwaarde("schouder-retroflexie", "teres-major")).toMatch(/^vooral vanuit een naar voren geheven arm/);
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
      ["latissimus-dorsi", "hoofdbeweger", undefined],
      ["teres-major", "helper", undefined],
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
