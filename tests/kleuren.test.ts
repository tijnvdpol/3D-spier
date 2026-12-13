import { describe, expect, test } from "vitest";
import { kleurVoorMesh } from "../src/componenten/kleuren";

describe("kleurVoorMesh", () => {
  const leeg = new Set<string>();
  const brachialis = new Set(["Brachialis muscle"]);

  test("geselecteerde spier is koraal en dekkend, links en rechts", () => {
    for (const zaNaam of ["Brachialis muscle.l", "Brachialis muscle.r"])
      expect(kleurVoorMesh({ zaNaam, systeem: "spier" }, brachialis)).toEqual({ kleur: "#D85A30", dekking: 1 });
  });

  test("bot is altijd botkleurig en dekkend", () => {
    expect(kleurVoorMesh({ zaNaam: "Humerus.r", systeem: "bot" }, leeg)).toEqual({ kleur: "#E8E2D4", dekking: 1 });
    expect(kleurVoorMesh({ zaNaam: "Humerus.r", systeem: "bot" }, brachialis)).toEqual({ kleur: "#E8E2D4", dekking: 1 });
  });

  test("andere spieren: dekkend zonder selectie, doorzichtig met selectie", () => {
    const biceps = { zaNaam: "Long head of biceps brachii.l", systeem: "spier" as const };
    expect(kleurVoorMesh(biceps, leeg)).toEqual({ kleur: "#B5524A", dekking: 1 });
    expect(kleurVoorMesh(biceps, brachialis)).toEqual({ kleur: "#B5524A", dekking: 0.35 });
  });

  test("pezen en banden zijn botkleurig en dekkend, ook bij een selectie", () => {
    expect(kleurVoorMesh({ zaNaam: "Linea alba", systeem: "overig" }, leeg)).toEqual({ kleur: "#E8E2D4", dekking: 1 });
    expect(kleurVoorMesh({ zaNaam: "Linea alba", systeem: "overig" }, brachialis)).toEqual({ kleur: "#E8E2D4", dekking: 1 });
  });

  test("doorzichtige spier is bijna onzichtbaar, ook als hij geselecteerd is", () => {
    const m = { zaNaam: "Brachialis muscle.l", systeem: "spier" as const };
    const doorzichtig = new Set(["Brachialis muscle"]);
    expect(kleurVoorMesh(m, leeg, doorzichtig)).toEqual({ kleur: "#B5524A", dekking: 0.08 });
    expect(kleurVoorMesh(m, brachialis, doorzichtig)).toEqual({ kleur: "#B5524A", dekking: 0.08 });
  });
});
