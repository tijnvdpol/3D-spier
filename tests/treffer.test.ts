import { Group, Mesh } from "three";
import { describe, expect, test } from "vitest";
import { spierUitTreffers } from "../src/componenten/treffer";

const deel = (zaNaam: string, systeem: "spier" | "bot", meerdereprimitieven = false) => {
  if (!meerdereprimitieven) {
    const m = new Mesh();
    m.userData = { zaNaam, systeem };
    return m;
  }
  const g = new Group();
  g.userData = { zaNaam, systeem };
  const m = new Mesh();
  g.add(m);
  return m;
};

describe("spierUitTreffers", () => {
  test("de dichtstbijzijnde spier wordt gekozen, ook als userData op de ouder staat", () => {
    expect(spierUitTreffers([{ object: deel("Long head of biceps brachii.r", "spier", true) }, { object: deel("Humerus.r", "bot") }])).toBe(
      "Long head of biceps brachii.r",
    );
  });

  test("klik op een bot selecteert niets, ook niet de spier erachter", () => {
    expect(spierUitTreffers([{ object: deel("Ulna.r", "bot") }, { object: deel("Brachialis muscle.r", "spier") }])).toBeUndefined();
  });

  test("klik op de lege achtergrond selecteert niets", () => {
    expect(spierUitTreffers([])).toBeUndefined();
  });
});
