# Spierfunctie: implementatieplan fase 1 (de arm)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Doel:** een webapp waarin je een 3D-lichaam draait, een armspier aanklikt en in een paneel ziet wat de spier is en doet, met een 2D-animatie per beweging. Klaar voor de grow & show van volgende week.

**Architectuur:** we zetten het Z-Anatomy-model eenmalig met een Node-script om van FBX naar één gecomprimeerde GLB. Elk onderdeel krijgt daarbij zijn originele naam mee in `extras`. De React-app laadt die GLB met react-three-fiber. Alle spier- en bewegingsinhoud staat als getypte TypeScript-data in `src/data`. De 2D-animaties zijn SVG-"rigs" die worden aangestuurd door pure geometriefuncties. Die functies zijn het hart van de tests.

**Tech stack:** Vite + React + TypeScript, Tailwind CSS (v4, `@tailwindcss/vite`), three + @react-three/fiber + @react-three/drei, Vitest + React Testing Library, `fbx2gltf` (npm) en `@gltf-transform/core|extensions|functions` + `meshoptimizer` voor de modelpijplijn, Playwright voor schermcontroles.

**Spec:** `docs/superpowers/specs/2026-12-10-spierfunctie-design.md` (ook in het Claude-project "Spierfunctie" onder `ontwerp/`).

## Globale randvoorwaarden

- De interface is Nederlands. Spieren tonen hun Latijnse naam met de Nederlandse naam erbij.
- De bronvermelding "Z-Anatomy – CC BY-SA 4.0" is altijd zichtbaar in de app.
- Het 3D-model is samen kleiner dan **15 MB** (`public/models/lichaam.glb`).
- Er is geen backend. Alle inhoud staat als databestanden in de repo.
- De app draait na `npm run build && npm run preview` volledig zonder internet. Laad dus geen fonts, decoders of andere assets van een CDN. **Daarom wordt het model met meshopt gecomprimeerd in plaats van met Draco**, zoals de spec voorstelde: de Draco-decoder van drei komt standaard van een CDN, de meshopt-decoder zit in three zelf.
- Spierstatus is `"alleen-naam" | "concept" | "gecontroleerd"`. Een conceptspier toont het label "nog niet gecontroleerd".
- Doelplatform: Chrome op een laptop, met een beamerresolutie van minimaal 1280×720.
- Bron van het model: `https://github.com/LluisV/Z-Anatomy`, bestanden `Resources/Models/FBX/MuscularSystem100.fbx` (37,3 MB) en `Resources/Models/FBX/SkeletalSystem100.fbx` (41,3 MB). De repo is publiek en de bestanden staan er direct in, niet via LFS.

## Aandachtspunten voor review

1. **Klikken op iets wat geen spier is**, zoals een bot, peesschede, slijmbeurs of de lege achtergrond. Dan wordt er niets geselecteerd en crasht de app niet. Fascia's en slijmbeurzen liggen óver de spieren en zouden klikken onderscheppen. Daarom verwijdert de pijplijn ze (test in taak 1).
2. **Een spier zonder uitwerking aanklikken** (status `alleen-naam`, bijvoorbeeld de coracobrachialis). Het paneel toont dan de naam en "nog niet uitgewerkt", zonder speler (test in taak 6).
3. **Van spier wisselen terwijl een animatie speelt.** De speler springt naar de eerste beweging van de nieuwe spier en er blijft geen oude spier uitgelicht (test in taak 6).
4. **Op de linker- of de rechterversie van een spier klikken.** Dat geeft dezelfde spier en beide kanten lichten op (tests in taak 2 en 5).
5. **Op een beamer van 1280×720.** Het 3D-lichaam, het paneel en de speler passen zonder dat de pagina scrolt (controle in taak 6).

---

## Bestandsstructuur

```
spierfunctie/
  scripts/
    download-model.mjs        # haalt de twee FBX-bestanden op naar model-bron/ (git-ignored)
    convert-model.mjs         # FBX → GLB: filteren, namen in extras, vereenvoudigen, meshopt
  model-bron/                 # (gitignore) ruwe FBX-bestanden
  public/models/lichaam.glb   # resultaat van de pijplijn (wel in git)
  src/
    data/
      types.ts                # Spier, SpierRol, Beweging, Regio, Selectie
      meshNamen.json          # gegenereerd door convert-model: alle originele namen + systeem
      bewegingen.ts           # de 6 bewegingen van fase 1
      spieren/arm.ts          # de 5 uitgewerkte armspieren
      index.ts                # opzoekfuncties
    rigs/
      geometrie.ts            # pure 2D-geometrie: poses, ankers, spierlengte
      ankers.ts               # oorsprong/aanhechting per rig-spier-id
      ArmZijRig.tsx  ArmVoorRig.tsx  OnderarmRotatieRig.tsx
    componenten/
      Lichaam3D.tsx  SpierLijst.tsx  SpierPaneel.tsx  BewegingSpeler.tsx
    App.tsx  main.tsx  index.css
  tests/                      # *.test.ts(x), spiegelt src/ + tests/model.test.ts
```

---

### Taak 1: Project opzetten en modelpijplijn (risicostap eerst)

**Bestanden:**
- Maak: het Vite-project (`package.json`, `vite.config.ts`, `tsconfig*.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`), `.gitignore` (met `model-bron/`, `node_modules/`, `dist/`), `scripts/download-model.mjs`, `scripts/convert-model.mjs`
- Gegenereerd: `public/models/lichaam.glb`, `src/data/meshNamen.json`
- Test: `tests/model.test.ts`

**Interfaces:**
- Produceert: `public/models/lichaam.glb`. Hierin heeft elke mesh-node `extras.zaNaam` (originele Z-Anatomy-naam, bv. `"Brachialis muscle.l"`) en `extras.systeem` (`"spier" | "bot"`). Let op: de GLTFLoader van three past `node.name` aan (spaties worden `_`, punten verdwijnen). **Gebruik daarom altijd `object.userData.zaNaam`, nooit `object.name`.**
- Produceert: `src/data/meshNamen.json` in de vorm `{ naam: string; systeem: "spier" | "bot" }[]`, met unieke originele namen, inclusief de achtervoegsels `.l`/`.r`.

- [ ] **Stap 1:** `git init`. Maak het Vite-project met de template react-ts. Installeer Tailwind v4 met `@tailwindcss/vite`, Vitest, jsdom, @testing-library/react en @testing-library/jest-dom. Voeg `"test": "vitest run"` toe. Bevestig met een lege `App` die "Spierfunctie" toont en met `npm run build` zonder fouten.
- [ ] **Stap 2:** schrijf `scripts/download-model.mjs`. Dat script doet een shallow clone van `https://github.com/LluisV/Z-Anatomy` met `--filter=blob:none --sparse` en een sparse-checkout van alleen `Resources/Models/FBX/MuscularSystem100.fbx` en `SkeletalSystem100.fbx`, en kopieert die naar `model-bron/`. Bevestig met `ls -la model-bron` (≈37 MB en ≈41 MB).
- [ ] **Stap 3: schrijf de falende test** `tests/model.test.ts`. Die leest de GLB met `NodeIO` van `@gltf-transform/core`, met `EXTMeshoptCompression` en `MeshoptDecoder` uit `meshoptimizer` geregistreerd:

```ts
test("lichaam.glb blijft onder 15 MB", () => {
  expect(statSync("public/models/lichaam.glb").size).toBeLessThan(15 * 1024 * 1024);
});
test("bevat alle armspieren van fase 1, links en rechts", async () => {
  const namen = await zaNamen(); // alle extras.zaNaam
  for (const basis of ["Long head of biceps brachii","Short head of biceps brachii","Brachialis muscle",
    "Brachioradialis muscle","Long head of triceps brachii","Lateral head of triceps brachii",
    "Medial head of triceps brachii","Clavicular part of deltoid muscle","Acromial part of deltoid muscle",
    "Scapular spinal part of deltoid muscle"])
    for (const kant of [".l", ".r"]) expect(namen).toContain(basis + kant);
});
test("geen fascia, slijmbeurzen of peesscheden die klikken onderscheppen", async () => {
  expect((await zaNamen()).filter(n => /fascia|bursa|sheath|aponeurosis/i.test(n))).toEqual([]);
});
test("elke mesh heeft een systeem en meshNamen.json komt overeen met de GLB", async () => { /* set-gelijkheid */ });
```

- [ ] **Stap 4:** voer `npm test -- tests/model.test.ts` uit. Verwacht: FAIL, want de GLB bestaat nog niet.
- [ ] **Stap 5:** schrijf `scripts/convert-model.mjs`. Per FBX doet het script het volgende:
  1. `fbx2gltf` (npm-pakket, meegeleverde binary) → tijdelijke `.glb`;
  2. inlezen met gltf-transform en nodes verwijderen waarvan de naam overeenkomt met `/fascia|bursa|sheath|aponeurosis|retinaculum/i`, en ook nodes zonder mesh die daardoor leeg worden;
  3. per mesh-node `extras.zaNaam = originele naam` en `extras.systeem` zetten (`"spier"` voor de spieren-FBX, `"bot"` voor de skelet-FBX);
  4. beide documenten samenvoegen, dan `dedup()`, `weld()`, `simplify({ simplifier: MeshoptSimplifier, ratio, error: 0.001 })`, `prune()`, `quantize()` en `meshopt({ encoder: MeshoptEncoder, level: "medium" })`;
  5. schrijven naar `public/models/lichaam.glb` en `src/data/meshNamen.json`.

  Begin met `ratio: 0.25` en verlaag die tot de groottetest slaagt. Noteer de gekozen ratio bovenaan in het script.
  **Valt `fbx2gltf` uit**, door een crash of door ontbrekende namen: gebruik dan Blender als Python-module (`pip install bpy --break-system-packages`) met `bpy.ops.import_scene.fbx` + `bpy.ops.export_scene.gltf(export_extras=True)` voor stap 1 en laat de rest gelijk. Meld dit in de commit.
- [ ] **Stap 6:** voer `node scripts/convert-model.mjs && npm test -- tests/model.test.ts` uit. Verwacht: PASS. Noteer de uiteindelijke GLB-grootte.
- [ ] **Stap 7:** maak een snelle visuele controle. Start een tijdelijke pagina met `useGLTF("/models/lichaam.glb", false, true)` + `OrbitControls` via `npm run dev` en maak een screenshot met Playwright (Chromium, `--use-gl=swiftshader`). Controleer dat het hele lichaam herkenbaar is en de arm niet aan flarden is vereenvoudigd. **Stop hier en meld het aan Tijn als het model onbruikbaar oogt.** Dit is het beslispunt voor de deadline.
- [ ] **Stap 8: commit** `feat: projectopzet en Z-Anatomy-modelpijplijn`. Commit de spec mee, en `lichaam.glb` en `meshNamen.json` ook.

---

### Taak 2: Datamodel en de vijf armspieren

**Bestanden:**
- Maak: `src/data/types.ts`, `src/data/bewegingen.ts`, `src/data/spieren/arm.ts`, `src/data/index.ts`
- Test: `tests/data.test.ts`

**Interfaces:**
- Consumeert: `src/data/meshNamen.json` (taak 1).
- Produceert de typen uit spec §6.3, met deze aanvullingen:
  - `Spier.meshIds` en `deel.meshIds` bevatten **basisnamen**: zonder `.l`/`.r`/`.g`/`.NNN`.
  - Een deel krijgt een `id: string`.
  - `Beweging.rig: "arm-zij-elleboog" | "arm-zij-schouder" | "arm-voor-schouder" | "onderarm-rotatie"`.
  - `Beweging.bereik: [start, eind]` in graden. De animatie loopt van start naar eind en terug.
  - `type Selectie = { soort: "spier"; spierId: string } | { soort: "onbekend"; zaNaam: string } | null`.
- Produceert in `src/data/index.ts`:
  - `alleSpieren: Spier[]`, `alleBewegingen: Beweging[]`
  - `getSpier(id: string): Spier | undefined`, `getBeweging(id: string): Beweging | undefined`
  - `basisNaam(zaNaam: string): string`
  - `spierVoorMesh(zaNaam: string): Spier | undefined`, die ook de delen doorzoekt
  - `deelIdVoorMesh(zaNaam: string): string | undefined`, bv. `"voorste"` voor `"Clavicular part of deltoid muscle.l"`. Geeft `undefined` als de mesh bij de spier zelf hoort.
  - `meshesVoorSpier(spier: Spier): string[]`, de basisnamen van de spier en al zijn delen
  - `rollenVan(spier: Spier): Array<SpierRol & { deelId?: string; deelNaam?: string }>`, met de rollen op spierniveau en per deel samen
  - `deelnemers(bewegingId: string): Array<{ spier: Spier; rol: SpierRol["rol"]; deelId?: string }>`
  - `rigSpierId(spierId: string, deelId?: string): string`, in de vorm `"biceps-brachii"` of `"deltoideus#voorste"`

**De bewegingen van fase 1** (`id` · naam · rig · bereik):

| id | naam | rig | bereik |
|---|---|---|---|
| `elleboog-flexie` | elleboog buigen | arm-zij-elleboog | [0, 140] |
| `elleboog-extensie` | elleboog strekken | arm-zij-elleboog | [140, 0] |
| `onderarm-supinatie` | onderarm naar buiten draaien (handpalm omhoog) | onderarm-rotatie | [0, 160] |
| `schouder-anteflexie` | arm naar voren heffen | arm-zij-schouder | [0, 150] |
| `schouder-retroflexie` | arm naar achteren bewegen | arm-zij-schouder | [0, -50] |
| `schouder-abductie` | arm zijwaarts heffen | arm-voor-schouder | [0, 150] |

**De spieren en hun rollen.** Dit staat vast. De teksten schrijft de bouwer.

| spier `id` | Latijn | meshIds (basisnaam) | rollen |
|---|---|---|---|
| `biceps-brachii` | Musculus biceps brachii | Long head of biceps brachii, Short head of biceps brachii | elleboog-flexie **hoofd** (voorwaarde: "het sterkst met de handpalm naar boven"); onderarm-supinatie **hoofd** (voorwaarde: "vooral krachtig met gebogen elleboog"); schouder-anteflexie helper |
| `brachialis` | Musculus brachialis | Brachialis muscle | elleboog-flexie **hoofd** (voorwaarde: "werkt in elke stand van de onderarm") |
| `brachioradialis` | Musculus brachioradialis | Brachioradialis muscle | elleboog-flexie helper (voorwaarde: "het sterkst met de duim naar boven, zoals bij een hamer curl") |
| `triceps-brachii` | Musculus triceps brachii | Lateral head of triceps brachii, Medial head of triceps brachii (+ deel) | elleboog-extensie **hoofd**; deel `lange-kop` (Long head of triceps brachii): elleboog-extensie **hoofd** + schouder-retroflexie helper |
| `deltoideus` | Musculus deltoideus | — (alleen delen) | deel `voorste` (Clavicular part…): schouder-anteflexie **hoofd**, schouder-abductie helper; deel `middelste` (Acromial part…): schouder-abductie **hoofd**; deel `achterste` (Scapular spinal part…): schouder-retroflexie **hoofd** |

Per spier vult de bouwer in het Nederlands in: `nederlands`, `vorm`, `gewrichten`, `oorsprong`, `aanhechting`, `uitleg` (2–3 zinnen: hoe de ligging de functie verklaart) en `oefeningen` (3–4). De bouwer **controleert oorsprong, aanhechting en rollen tegen de Kenhub-pagina van de spier (WebFetch)** en zet die URL in `bronnen`. Wijkt Kenhub af van de tabel hierboven, dan geldt Kenhub en meldt de bouwer het verschil. `status: "concept"`.

- [ ] **Stap 1: schrijf de falende tests** `tests/data.test.ts`:

```ts
test("basisNaam strip kant- en volgnummers", () => {
  expect(basisNaam("Brachialis muscle.l")).toBe("Brachialis muscle");
  expect(basisNaam("Deltoid muscle.g")).toBe("Deltoid muscle");
  expect(basisNaam("X.001")).toBe("X");
});
test("links en rechts geven dezelfde spier", () => {
  expect(spierVoorMesh("Brachialis muscle.l")?.id).toBe("brachialis");
  expect(spierVoorMesh("Brachialis muscle.r")?.id).toBe("brachialis");
  expect(spierVoorMesh("Clavicular part of deltoid muscle.r")?.id).toBe("deltoideus");
  expect(spierVoorMesh("Coracobrachialis muscle.l")).toBeUndefined();
});
test("elke meshId bestaat in het model", () => {
  const basis = new Set(meshNamen.map(m => basisNaam(m.naam)));
  for (const s of alleSpieren) for (const id of meshesVoorSpier(s)) expect(basis).toContain(id);
});
test("elke rol verwijst naar een bestaande beweging en elke beweging heeft een hoofdbeweger", () => { /* … */ });
test("uitgewerkte spieren hebben alle velden en minstens één bron-URL", () => { /* oorsprong, aanhechting, uitleg, oefeningen.length >= 3, bronnen[0] begint met https:// */ });
test("deelnemers van elleboog-flexie", () => {
  expect(deelnemers("elleboog-flexie").map(d => [d.spier.id, d.rol]))
    .toEqual(expect.arrayContaining([["biceps-brachii","hoofdbeweger"],["brachialis","hoofdbeweger"],["brachioradialis","helper"]]));
});
```

- [ ] **Stap 2:** voer `npm test -- tests/data.test.ts` uit. Verwacht: FAIL (modules ontbreken).
- [ ] **Stap 3:** maak de typen, de bewegingen en de opzoekfuncties. `basisNaam` gebruikt de regex `/\.(l|r|g|\d{3})$/`.
- [ ] **Stap 4:** schrijf de inhoud van de vijf spieren, met de Kenhub-controle per spier.
- [ ] **Stap 5:** voer `npm test -- tests/data.test.ts` uit. Verwacht: PASS.
- [ ] **Stap 6: commit** `feat: datamodel en inhoud vijf armspieren (concept)`.

---

### Taak 3: 2D-geometrie en de drie rigs

**Bestanden:**
- Maak: `src/rigs/geometrie.ts`, `src/rigs/ankers.ts`, `src/rigs/ArmZijRig.tsx`, `src/rigs/ArmVoorRig.tsx`, `src/rigs/OnderarmRotatieRig.tsx`
- Test: `tests/geometrie.test.ts`, `tests/rigs.test.tsx`

**Interfaces:**
- Consumeert: `rigSpierId` (taak 2).
- Produceert in `geometrie.ts`:
  - `type Punt = { x: number; y: number }`
  - `roteer(p: Punt, om: Punt, graden: number): Punt`
  - `type Segment = "romp" | "bovenarm" | "onderarm"`, `type Anker = { segment: Segment; t: number; zij: number }`. Hier is `t` de fractie langs het segment (0 = proximaal) en `zij` de loodrechte afstand in px, positief naar voren of naar lateraal.
  - `type ArmPose = { schouder: Punt; elleboog: Punt; pols: Punt }`
  - `armZij(schouderHoek: number, elleboogHoek: number): ArmPose`: zijaanzicht, kijkrichting naar rechts is voren. Bij 0/0 hangt de arm recht omlaag. Een positieve schouderhoek draait de arm naar voren, een positieve elleboogshoek buigt de onderarm naar voren.
  - `armVoor(abductieHoek: number): ArmPose`: vooraanzicht van de rechterarm. Een positieve hoek draait de arm zijwaarts omhoog.
  - `ankerPositie(pose: ArmPose, anker: Anker): Punt`
  - `spierLengte(pose: ArmPose, a: { oorsprong: Anker; aanhechting: Anker }): number`
  - `spierPad(oorsprong: Punt, aanhechting: Punt, activatie: number): string` geeft een SVG-pad: een spoelvorm die breder wordt naarmate `activatie` (0–1) hoger is.
  - `onderarmRotatie(hoek: number): { ulna: [Punt, Punt]; radius: [Punt, Punt]; handpalmZichtbaar: boolean }`: vooraanzicht. Bij 0 is de onderarm volledig geproneerd en kruist de radius de ulna. Bij 160 is hij volledig gesupineerd en liggen radius en ulna parallel.
  - `activatie(fractie: number, rol: "hoofdbeweger" | "helper"): number`, met de formule `fractie × (hoofdbeweger ? 1 : 0.5)`.
- Produceert in `ankers.ts`: `ankersZij`, `ankersVoor`: `Record<string /* rigSpierId */, { oorsprong: Anker; aanhechting: Anker }>`. Elke rig-spier van taak 2 heeft ankers in de rig(s) van zijn bewegingen. De `t`/`zij`-waarden kiest de bouwer zo dat ze anatomisch plausibel zijn. De tests hieronder leggen de richting vast.
- Produceert componenten met de props `{ hoek: number; uitgelicht: string; meedoen: Array<{ rigSpierId: string; rol: "hoofdbeweger" | "helper" }> }`:
  - `ArmZijRig` krijgt een extra prop `as: "elleboog" | "schouder"`.
  - De uitgelichte spier krijgt een koraalkleur (`#D85A30`) met dekking volgens `activatie`. De andere deelnemers zijn grijs en halfdoorzichtig.
  - Oorsprong en aanhechting van de uitgelichte spier worden als stippen getekend, met de labels "oorsprong" en "aanhechting".

- [ ] **Stap 1: schrijf de falende geometrietests.** Deze leggen vast dat de spieren in de juiste richting werken:

```ts
const L = (id: string, p: ArmPose) => spierLengte(p, ankersZij[id]);
test("biceps en brachialis worden korter bij elleboog buigen, triceps langer", () => {
  for (const id of ["biceps-brachii", "brachialis", "brachioradialis"])
    expect(L(id, armZij(0, 120))).toBeLessThan(L(id, armZij(0, 0)));
  expect(L("triceps-brachii", armZij(0, 120))).toBeGreaterThan(L("triceps-brachii", armZij(0, 0)));
});
test("voorste deltoid korter bij anteflexie, achterste langer; omgekeerd bij retroflexie", () => { /* 90 en -40 */ });
test("middelste deltoid korter bij abductie", () => {
  expect(spierLengte(armVoor(90), ankersVoor["deltoideus#middelste"])).toBeLessThan(spierLengte(armVoor(0), ankersVoor["deltoideus#middelste"]));
});
test("onderarmrotatie: gekruist bij 0, parallel en handpalm zichtbaar bij 160", () => {
  const p = onderarmRotatie(0), s = onderarmRotatie(160);
  expect(p.radius[1].x).toBeLessThan(p.ulna[1].x); expect(p.handpalmZichtbaar).toBe(false);
  expect(s.radius[1].x).toBeGreaterThan(s.ulna[1].x); expect(s.handpalmZichtbaar).toBe(true);
});
test("activatie", () => { expect(activatie(1, "hoofdbeweger")).toBe(1); expect(activatie(1, "helper")).toBe(0.5); });
```

- [ ] **Stap 2:** voer `npm test -- tests/geometrie.test.ts` uit. Verwacht: FAIL.
- [ ] **Stap 3:** implementeer `geometrie.ts` en `ankers.ts`. De segmentlengtes zijn 110 px voor de bovenarm en 100 px voor de onderarm, in een viewBox van 320×260.
- [ ] **Stap 4:** voer de tests uit. Verwacht: PASS.
- [ ] **Stap 5: schrijf de falende rig-test** `tests/rigs.test.tsx`. Render `ArmZijRig` met `uitgelicht="biceps-brachii"`. Er is precies één element `[data-spier="biceps-brachii"][data-uitgelicht="true"]`, de deelnemers hebben `data-uitgelicht="false"`, en de teksten "oorsprong" en "aanhechting" staan erin. Doe hetzelfde voor `OnderarmRotatieRig`.
- [ ] **Stap 6:** maak de drie rig-componenten. Ze zijn puur afgeleid van hun props en hebben geen eigen animatiestatus. Bij `OnderarmRotatieRig` is de biceps een gebogen lijn naar de radius, en die lijn wikkelt zichtbaar af bij supinatie.
- [ ] **Stap 7:** voer `npm test` uit. Verwacht: alles PASS.
- [ ] **Stap 8: commit** `feat: 2D-geometrie en arm-rigs`.

---

### Taak 4: BewegingSpeler

**Bestanden:**
- Maak: `src/componenten/BewegingSpeler.tsx`
- Test: `tests/BewegingSpeler.test.tsx`

**Interfaces:**
- Consumeert: `getBeweging`, `deelnemers`, `rigSpierId` (taak 2), de rigs en `activatie` (taak 3).
- Produceert: `BewegingSpeler(props: { bewegingId: string; uitgelicht: string /* rigSpierId */ })`. Speelt standaard automatisch af en loopt heen en weer over `bereik`. Er is een knop afspelen/pauzeren (`aria-label="Afspelen"` of `"Pauzeren"`) en een schuifbalk (`aria-label="Hoek"`, in hele graden). Verschuiven pauzeert de animatie. Bij een nieuwe `bewegingId` springt de hoek naar `bereik[0]` en speelt de animatie opnieuw af. Onder de rig staat de legenda: de uitgelichte spier met zijn rol ("hoofdbeweger" of "helper") en `voorwaarde` als die er is, en daaronder "doen ook mee:" met de andere deelnemers.

- [ ] **Stap 1: schrijf de falende tests**, met nep-timers voor `requestAnimationFrame`:
  - de juiste rig wordt gerenderd per `rig`-waarde;
  - "hoofdbeweger" en de voorwaarde-tekst van de biceps verschijnen bij `elleboog-flexie`;
  - de brachialis en de brachioradialis staan onder "doen ook mee";
  - een schuifbalkwaarde van 90 geeft een rig met `hoek` 90 en daarna stilstand;
  - een nieuwe `bewegingId` zet de schuifbalk op `bereik[0]` van de nieuwe beweging.
- [ ] **Stap 2:** voer de tests uit. Verwacht: FAIL.
- [ ] **Stap 3:** implementeer de speler. Gebruik een `requestAnimationFrame`-lus van ±2,5 s per richting, en ruim de lus op bij unmount en bij een wissel.
- [ ] **Stap 4:** voer de tests uit. Verwacht: PASS.
- [ ] **Stap 5: commit** `feat: bewegingspeler`.

---

### Taak 5: 3D-lichaam en spierlijst

**Bestanden:**
- Maak: `src/componenten/Lichaam3D.tsx`, `src/componenten/SpierLijst.tsx`, `src/componenten/kleuren.ts`
- Test: `tests/kleuren.test.ts`, `tests/SpierLijst.test.tsx`

**Interfaces:**
- Consumeert: `lichaam.glb` en `userData.zaNaam`/`userData.systeem` (taak 1), `basisNaam`, `meshesVoorSpier`, `alleSpieren` (taak 2).
- Produceert:
  - `kleurVoorMesh(m: { zaNaam: string; systeem: "spier" | "bot" }, geselecteerd: Set<string> /* basisnamen */): { kleur: string; dekking: number }`. Een geselecteerde spier wordt `#D85A30` met dekking 1. Een bot wordt `#E8E2D4` met dekking 1. Andere spieren worden `#B5524A`, met dekking 1 als er niets is geselecteerd en anders 0,35.
  - `Lichaam3D(props: { geselecteerd: Set<string>; onKlik: (zaNaam: string) => void })`:
    - Canvas met OrbitControls, waarbij de camera bij het starten de rechterarm en schouder schuin van voren in beeld heeft.
    - `useGLTF("/models/lichaam.glb", false, true)`, dus zonder Draco en met meshopt.
    - Eén gekloond materiaal per mesh. Kleuren worden bijgewerkt via `kleurVoorMesh` als `geselecteerd` verandert.
    - `onPointerDown` + `onPointerUp` met minder dan 5 px verschuiving telt als klik, zodat draaien geen selectie oplevert. De klik gaat naar het dichtstbijzijnde onderdeel met `systeem === "spier"`; botten worden overgeslagen.
    - Tijdens het laden toont een `Suspense`-fallback de tekst "Lichaam laden…".
  - `SpierLijst(props: { geselecteerdId: string | null; onKies: (spierId: string) => void })`: knoppen voor de vijf uitgewerkte spieren, gesorteerd van oppervlakkig naar diep. Zo is de brachialis altijd bereikbaar.

- [ ] **Stap 1: schrijf de falende tests.**
  - `kleurVoorMesh`: test de drie gevallen uit de interface. Test ook dat `"Brachialis muscle.l"` en `".r"` allebei geselecteerd zijn bij `geselecteerd = new Set(["Brachialis muscle"])`.
  - `SpierLijst`: een klik op "Musculus brachialis" roept `onKies("brachialis")` aan, en de geselecteerde knop heeft `aria-pressed="true"`.
- [ ] **Stap 2:** voer de tests uit. Verwacht: FAIL.
- [ ] **Stap 3:** implementeer `kleuren.ts`, `SpierLijst.tsx` en `Lichaam3D.tsx`.
- [ ] **Stap 4:** voer `npm test` uit. Verwacht: PASS.
- [ ] **Stap 5: controleer handmatig.** Gebruik een tijdelijke `App` met alleen `Lichaam3D` en een state `geselecteerd`. Maak met Playwright (swiftshader) een screenshot na een klik midden op de bovenarm voorkant: de biceps moet koraalkleurig zijn, links en rechts. Bewaar de screenshot als `docs/screens/taak5.png`.
- [ ] **Stap 6: commit** `feat: 3D-lichaam met selectie en spierlijst`.

---

### Taak 6: Uitlegpaneel, app-indeling en status

**Bestanden:**
- Maak: `src/componenten/SpierPaneel.tsx`
- Wijzig: `src/App.tsx`
- Test: `tests/SpierPaneel.test.tsx`, `tests/App.test.tsx`

**Interfaces:**
- Consumeert: alles uit taak 2 t/m 5. In `App.test.tsx` wordt `Lichaam3D` gemockt, omdat jsdom geen WebGL heeft.
- Produceert:
  - `SpierPaneel(props: { selectie: Selectie; actieveBeweging: string | null; onKiesBeweging: (id: string) => void })`, met de inhoud in de volgorde van spec §6.1:
    1. Latijnse naam (h2), Nederlandse naam, "vorm · N gewrichten";
    2. het label "nog niet gecontroleerd" als de status `concept` is;
    3. de `BewegingSpeler`;
    4. de lijst "Bewegingen" met per rol een knop: naam, rol, en de deelnaam als die er is;
    5. Oorsprong, Aanhechting, de uitleg;
    6. Oefeningen;
    7. Bronnen, als inklapbare `<details>`.
  - Bij `{ soort: "onbekend" }` toont het paneel alleen de `basisNaam` en "Nog niet uitgewerkt". Er is dan geen speler.
  - Bij `null` toont het paneel de uitnodiging "Klik op een spier om te zien wat hij doet".
  - `App`: een grid met twee kolommen die de volle hoogte vullen (`h-screen`). Links staan `Lichaam3D` en `SpierLijst`, met in de linkeronderhoek "Bron: Z-Anatomy – CC BY-SA 4.0". Rechts staat het `SpierPaneel` en dat scrolt alleen intern. Er is state voor `selectie` en `actieveBeweging`. Bij een nieuwe spier wordt `actieveBeweging` de eerste rol uit `rollenVan`, en de uitgelichte rig-spier wordt `rigSpierId(spier.id, rol.deelId)`.

- [ ] **Stap 1: schrijf de falende tests**, met de aandachtspunten 2 en 3 als tests:
  - het paneel toont voor de biceps de Latijnse naam, "nog niet gecontroleerd", drie bewegingsknoppen, de oorsprong en de oefeningen;
  - `{ soort: "onbekend", zaNaam: "Coracobrachialis muscle.l" }` toont "Coracobrachialis muscle" en "Nog niet uitgewerkt", en geen element met `aria-label="Hoek"`;
  - in `App`: kies de biceps, kies "onderarm naar buiten draaien" en kies daarna de triceps via `SpierLijst`. De actieve beweging is nu `elleboog-extensie` en er is geen element meer met `data-spier="biceps-brachii"` en `data-uitgelicht="true"`;
  - bij de deltoideus geeft de knop "arm zijwaarts heffen" de rig-spier `deltoideus#middelste` als uitgelichte spier.
- [ ] **Stap 2:** voer de tests uit. Verwacht: FAIL.
- [ ] **Stap 3:** implementeer `SpierPaneel` en `App`. Een klik in 3D wordt via `spierVoorMesh` omgezet naar `{ soort: "spier" }`. Is het resultaat `undefined`, dan wordt het `{ soort: "onbekend", zaNaam }`. Een klik op een deel (`deelIdVoorMesh` geeft een waarde) kiest meteen de eerste rol van dat deel als `actieveBeweging`.
- [ ] **Stap 4:** voer `npm test` uit. Verwacht: alles PASS.
- [ ] **Stap 5: controleer aandachtspunt 5 (beamer).** Zet Playwright op een viewport van 1280×720, met `npm run build && npm run preview`. Selecteer de biceps. Controleer dat `document.documentElement.scrollHeight <= 720` en dat de speler zichtbaar is zonder scrollen. Bewaar de screenshot als `docs/screens/taak6-1280x720.png`.
- [ ] **Stap 6: commit** `feat: uitlegpaneel en app-indeling`.

---

### Taak 7: Offline-controle, publicatie en demo

**Bestanden:**
- Maak: `README.md` (wat het is, hoe je het lokaal start en offline draait, de bronvermelding en licentie van het model), `docs/demo.md` (het demoscript van één minuut)
- Test: `tests/offline.spec.ts` (Playwright)

**Interfaces:**
- Consumeert: de volledige app.

- [ ] **Stap 1: schrijf de offline-test.** Start `npm run preview`, blokkeer met Playwright elk verzoek dat niet naar `localhost` gaat (`route("**/*", …)`), laad de pagina en wacht tot "Lichaam laden…" verdwijnt. De test controleert dat er geen geblokkeerde verzoeken zijn geweest en geen console-fouten.
- [ ] **Stap 2:** voer `npx playwright test tests/offline.spec.ts` uit. Verwacht: PASS. Een fout hier betekent een CDN-afhankelijkheid: vervang die en draai opnieuw.
- [ ] **Stap 3:** schrijf `README.md` en `docs/demo.md`. Het demoscript volgt spec §7: lichaam draaien → biceps aanklikken → "onderarm naar buiten draaien" → brachialis kiezen in de lijst → "elleboog buigen" → laten zien dat dezelfde beweging nu een andere spier uitlicht.
- [ ] **Stap 4: commit** `docs: README en demoscript; test: offline`.
- [ ] **Stap 5: publiceren. Vraag Tijn eerst om toestemming.** Maak met zijn akkoord de GitHub-repo `tijnvdpol/spierfunctie` aan en push. Maak daarna het Vercel-project vanuit die repo aan (framework Vite, build `npm run build`, output `dist`). Controleer op de live URL dat het model laadt en dat een klik op de biceps het paneel vult.
- [ ] **Stap 6:** meld Tijn de live URL, het commando voor de offline-reserve (`npm run build && npm run preview`) en de lijst met spieren die nog op `concept` staan en die hij moet nalezen.
