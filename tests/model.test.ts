// @vitest-environment node
import { existsSync, readFileSync, statSync } from "node:fs";
import { NodeIO } from "@gltf-transform/core";
import { EXTMeshoptCompression, KHRMeshQuantization } from "@gltf-transform/extensions";
import { MeshoptDecoder } from "meshoptimizer";
import { basisNaam } from "../src/data";
import { describe, expect, test } from "vitest";

const GLB = "public/models/lichaam.glb";

type Info = { naam: string; systeem: unknown; heeftMesh: boolean };
let cache: Promise<Info[]> | undefined;

function leesNodes(): Promise<Info[]> {
  cache ??= (async () => {
    await MeshoptDecoder.ready;
    const io = new NodeIO()
      .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
      .registerDependencies({ "meshopt.decoder": MeshoptDecoder });
    const doc = await io.read(GLB);
    return doc
      .getRoot()
      .listNodes()
      .filter((n) => n.getMesh())
      .map((n) => {
        const extras = n.getExtras() as { zaNaam?: string; systeem?: unknown };
        return { naam: extras.zaNaam ?? "", systeem: extras.systeem, heeftMesh: true };
      });
  })();
  return cache;
}
const zaNamen = async () => (await leesNodes()).map((n) => n.naam);

describe("modelpijplijn", () => {
  test("lichaam.glb blijft onder 15 MB", () => {
    expect(existsSync(GLB)).toBe(true);
    expect(statSync(GLB).size).toBeLessThan(15 * 1024 * 1024);
  });

  test("bevat alle armspieren van fase 1, links en rechts", async () => {
    const namen = await zaNamen();
    for (const basis of [
      "Long head of biceps brachii", "Short head of biceps brachii", "Brachialis muscle",
      "Brachioradialis muscle", "Long head of triceps brachii", "Lateral head of triceps brachii",
      "Medial head of triceps brachii", "Clavicular part of deltoid muscle", "Acromial part of deltoid muscle",
      "Scapular spinal part of deltoid muscle",
    ])
      for (const kant of [".l", ".r"]) expect(namen).toContain(basis + kant);
  });

  test("geen fascia, slijmbeurzen of peesscheden die klikken onderscheppen", async () => {
    expect((await zaNamen()).filter((n) => /fascia|bursa|sheath|aponeurosis/i.test(n))).toEqual([]);
  });

  test("pezen en banden hebben systeem overig", async () => {
    const nodes = await leesNodes();
    for (const naam of ["Iliotibial tract.l", "Iliotibial tract.r", "Linea alba", "Calcaneal tendon.r"])
      expect(nodes.find((n) => n.naam === naam)?.systeem, naam).toBe("overig");
  });

  test("precies 231 unieke spieren", async () => {
    const nodes = await leesNodes();
    expect(new Set(nodes.filter((n) => n.systeem === "spier").map((n) => basisNaam(n.naam))).size).toBe(231);
  });

  test("elke mesh heeft een systeem en meshNamen.json komt overeen met de GLB", async () => {
    const nodes = await leesNodes();
    for (const n of nodes) {
      expect(n.naam).not.toBe("");
      expect(["spier", "bot", "overig"]).toContain(n.systeem);
    }
    const json = JSON.parse(readFileSync("src/data/meshNamen.json", "utf8")) as { naam: string; systeem: string }[];
    expect(new Set(json.map((m) => m.naam)).size).toBe(json.length);
    expect(new Set(json.map((m) => `${m.naam}|${m.systeem}`))).toEqual(
      new Set(nodes.map((n) => `${n.naam}|${n.systeem}`)),
    );
  });
});
