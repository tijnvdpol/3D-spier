// FBX → GLB: filteren, namen in extras, vereenvoudigen, meshopt.
//
// Gekozen vereenvoudiging: RATIO = 0.25, ERROR = 0.001 → lichaam.glb 7,40 MB, 866 330 driehoeken, 764 onderdelen.
// (De error-grens remt de vereenvoudiging af, maar de groottetest slaagt ruim; ratio verlagen was niet nodig.)
// Bron: Z-Anatomy (https://github.com/LluisV/Z-Anatomy), CC BY-SA 4.0.
//
// Gebruik: node scripts/download-model.mjs && node scripts/convert-model.mjs
import { mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import convert from "fbx2gltf";
import { NodeIO } from "@gltf-transform/core";
import { EXTMeshoptCompression, KHRMeshQuantization } from "@gltf-transform/extensions";
import {
  dedup, flatten, meshopt, mergeDocuments, prune, quantize, simplify, unpartition, weld,
} from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";

const RATIO = Number(process.env.RATIO ?? 0.25);
const ERROR = Number(process.env.ERROR ?? 0.001);

const BRONNEN = [
  { fbx: "model-bron/MuscularSystem100.fbx", systeem: "spier" },
  { fbx: "model-bron/SkeletalSystem100.fbx", systeem: "bot" },
];

// Fascia's, slijmbeurzen, peesscheden e.d. liggen óver de spieren en zouden klikken onderscheppen.
// Tussenspierschotten (septum) liggen tussen de armspieren aan de oppervlakte: ook weg.
const WEG = /fascia|bursa|sheath|aponeurosis|retinaculum|septum/i;
// Pezen en banden uit de spieren-FBX: systeem "overig" (botkleurig, klik gaat erdoorheen).
const OVERIG = new RegExp(
  "^(" +
    [
      "Linea alba", "Iliotibial tract", "Inguinal ligament", "Calcaneal tendon", "Tendon of extensor digitorum longus",
      "Superior tarsus", "Inferior tarsus", "Common tendinous ring", "Trochlea of superior oblique muscle",
      "Intermediate tendon of digastric muscle", "Iliopectineal arch", "Tendinous arch of levator ani",
      "Superficial transverse metacarpal ligament", "Superficial transverse metatarsal ligament",
    ].join("|") +
    ")(\\.(l|r))?$",
);
// Alleen echte onderdelen houden: achtervoegsel .l / .r of geen achtervoegsel.
// Het skelet bevat daarnaast annotatielagen die over de botten heen liggen:
// .j/.i/.t (labelankers), .o*/.e* (spieraanhechtingsvlakken). Die gaan eruit.
const isEcht = (naam) => !/\.[a-z0-9]+$/i.test(naam) || /\.(l|r)$/.test(naam);

const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
  .registerDependencies({ "meshopt.decoder": MeshoptDecoder, "meshopt.encoder": MeshoptEncoder });

async function laad({ fbx, systeem }, tmp) {
  const glb = join(tmp, `${systeem}.glb`);
  await convert(fbx, glb, ["--binary"]);
  const doc = await io.read(glb);
  await doc.transform(flatten());

  const root = doc.getRoot();
  const materiaal = doc.createMaterial(systeem).setBaseColorFactor(systeem === "spier" ? [0.71, 0.32, 0.29, 1] : [0.91, 0.89, 0.83, 1]);
  const botMateriaal = systeem === "spier" ? doc.createMaterial("overig").setBaseColorFactor([0.91, 0.89, 0.83, 1]) : materiaal;
  let weg = 0;
  for (const node of root.listNodes()) {
    const naam = node.getName();
    const mesh = node.getMesh();
    if (!mesh || WEG.test(naam) || !isEcht(naam)) {
      node.dispose();
      weg++;
      continue;
    }
    const nodeSysteem = systeem === "spier" && OVERIG.test(naam) ? "overig" : systeem;
    node.setExtras({ zaNaam: naam, systeem: nodeSysteem });
    for (const prim of mesh.listPrimitives()) prim.setMaterial(nodeSysteem === "spier" ? materiaal : botMateriaal);
  }
  console.log(`${systeem}: ${root.listNodes().length} onderdelen over, ${weg} nodes verwijderd`);
  return doc;
}

const tmp = mkdtempSync(join(tmpdir(), "convert-model-"));
try {
  await MeshoptDecoder.ready;
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;

  const [doc, ...rest] = await Promise.all(BRONNEN.map((b) => laad(b, tmp)));
  const scene = doc.getRoot().listScenes()[0];
  for (const ander of rest) {
    const map = mergeDocuments(doc, ander);
    for (const s of ander.getRoot().listScenes()) {
      const kopie = map.get(s);
      for (const kind of kopie.listChildren()) scene.addChild(kind);
      kopie.dispose();
    }
  }
  doc.getRoot().setDefaultScene(scene);

  await doc.transform(
    unpartition(),
    dedup(),
    weld(),
    simplify({ simplifier: MeshoptSimplifier, ratio: RATIO, error: ERROR }),
    prune(),
    quantize(),
    meshopt({ encoder: MeshoptEncoder, level: "medium" }),
  );

  mkdirSync("public/models", { recursive: true });
  await io.write("public/models/lichaam.glb", doc);

  const gezien = new Map();
  for (const node of doc.getRoot().listNodes()) {
    if (!node.getMesh()) continue;
    const { zaNaam, systeem } = node.getExtras();
    gezien.set(zaNaam, systeem);
  }
  const namen = [...gezien].map(([naam, systeem]) => ({ naam, systeem })).sort((a, b) => a.naam.localeCompare(b.naam));
  mkdirSync("src/data", { recursive: true });
  writeFileSync("src/data/meshNamen.json", JSON.stringify(namen, null, 1) + "\n");

  let tri = 0;
  for (const m of doc.getRoot().listMeshes()) for (const p of m.listPrimitives()) tri += (p.getIndices()?.getCount() ?? 0) / 3;
  const mb = statSync("public/models/lichaam.glb").size / 1024 / 1024;
  console.log(`lichaam.glb: ${mb.toFixed(2)} MB, ${tri} driehoeken, ${namen.length} unieke namen (ratio ${RATIO}, error ${ERROR})`);
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
