# Spierfunctie: implementatieplan fase 2a (basiswerk + schouder, borst en bovenrug)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Doel:** het hele lichaam wordt "levend" (elke spier aanklikbaar met Latijnse naam, zoeken, doorzichtig maken, camera naar de spier, lijst per regio) en er komen 15 uitgewerkte spieren bij: 12 van schouder, borst en bovenrug en 3 van de arm. Daarbij horen 11 nieuwe bewegingen en twee nieuwe rigs.

**Architectuur:** we bouwen voort op fase 1. De pijplijn krijgt een derde systeem `"overig"` voor pezen en banden. Namen van niet-uitgewerkte spieren staan in een losse tabel per mesh (`namen.ts`). De 2D-geometrie wordt algemener: een `Pose` heeft benoemde segmenten in plaats van vaste armvelden. Eén functie `spierLengteInRig` maakt een algemene richtingstest mogelijk: elke deelnemer van elke beweging wordt korter tussen `bereik[0]` en `bereik[1]`. Een `RigVoor`-component kiest de rig per beweging.

**Bewuste afwijkingen van de spec:** (1) §4.2 spreekt van een `Spier`-record met status `alleen-naam` per spier. Een `Spier` heeft ±15 verplichte inhoudsvelden, dus niet-uitgewerkte spieren krijgen in plaats daarvan één regel in een naamtabel per mesh-basisnaam. Het paneel toont hetzelfde. (2) §3 noemt de rigs `schouder-boven` en `schouderblad-achter` met een `as`-prop. Als component heten ze zo (`SchouderBovenRig`, `SchouderbladRig`). Als `RigId` volgen ze het patroon van fase 1, één id per `as` (`schouder-boven-rotatie`, …), zoals `arm-zij-elleboog` en `arm-zij-schouder`.

**Tech stack:** ongewijzigd t.o.v. fase 1: Vite + React + TypeScript, Tailwind v4, three + @react-three/fiber + drei, Vitest + Testing Library, gltf-transform + meshoptimizer, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-10-spierfunctie-fase2-voorstel.md` (§2a, §3 eerste vier rijen, §4, §5, §6). Het plan van fase 1 (`docs/superpowers/plans/2026-12-10-spierfunctie-fase1-plan.md`) beschrijft de bestaande code.

## Globale randvoorwaarden

- Alles uit fase 1 blijft gelden: Nederlandse interface, bronvermelding "Z-Anatomy – CC BY-SA 4.0" altijd zichtbaar, `lichaam.glb` < 15 MB, geen backend, volledig offline na `npm run build && npm run preview`, Chrome op een laptop.
- Op de beamer past alles op **1280×720 zonder dat de pagina scrolt**. In de spierlijst is **één regio tegelijk open**.
- Spierstatus blijft `"alleen-naam" | "concept" | "gecontroleerd"`. Nieuwe spieren krijgen `concept`. **Alleen Tijn zet een spier op `gecontroleerd`.**
- Een Nederlandse naam krijgen alleen uitgewerkte spieren. Niet-uitgewerkte spieren krijgen alleen een Latijnse naam (Terminologia Anatomica). Hun Engelse Z-Anatomy-naam is de zoekterm.
- Inhoud: elke uitgewerkte spier is gecontroleerd tegen **minstens twee bronnen** (Kenhub + StatPearls of TeachMeAnatomy). Wijkt een bron af van de rollentabel in taak 3, dan geldt de bron. De bouwer past dan tabel en test aan en meldt het verschil.
- `Regio` = `"arm" | "schouder" | "romp" | "heup" | "bovenbeen" | "onderbeen"`. De data staat in `spieren/arm.ts` en `spieren/schouder.ts`. `romp.ts` en `been.ts` volgen in 2b en 2c.
- Gebruik voor meshes altijd `userData.zaNaam`, nooit `object.name` (zie fase 1).
- Kleuren: geselecteerd `#D85A30`, spier `#B5524A`, bot/overig `#E8E2D4`.

## Aandachtspunten voor review

1. **Klik op een pees of band die óver een spier ligt** (tractus iliotibialis over de vastus lateralis, linea alba tussen de rectus abdominis). De klik gaat door naar de spier eronder. Een klik op een bot selecteert nog steeds niets (test in taak 1).
2. **Een doorzichtige spier opnieuw kiezen via lijst of zoeken.** Die wordt weer zichtbaar en geselecteerd. Een klik in 3D op een doorzichtige spier gaat door naar de laag eronder (tests in taak 7).
3. **Zoeken met hoofdletters, accenten, spaties of zonder resultaat.** "Deltoïdeus " vindt de deltoideus. Bij geen resultaat staat er "Geen spier gevonden" en doet Enter niets (test in taak 6).
4. **Camera naar een spier die geen rechter-mesh heeft** (een mesh zonder `.l`/`.r`, zoals "Diaphragm"). De camera vliegt naar wat er wel is en crasht niet (test in taak 7).
5. **Beamer 1280×720 met de schouderregio open** (12 knoppen) en een lang paneel (pectoralis major, 6 bewegingen). De pagina scrolt niet en de speler is zichtbaar (controle in taak 8).

---

## Bestandsstructuur (nieuw of gewijzigd)

```
scripts/convert-model.mjs           # + systeem "overig"
public/models/lichaam.glb  src/data/meshNamen.json   # opnieuw gegenereerd
src/data/
  types.ts                          # Regio (6), RigId (+5), Spier.bijnamen/aanzicht, MeshSysteem
  namen.ts                          # NIEUW: Latijnse naam per spier-basisnaam (231)
  bewegingen.ts                     # + 11 bewegingen
  spieren/arm.ts                    # + coracobrachialis, pronator-teres, supinator; + rollen op fase-1-spieren
  spieren/schouder.ts               # NIEUW: 12 spieren
  index.ts                          # + regios, naamVoorMesh, spierenInRegio
  zoeken.ts                         # NIEUW: zoek()
src/rigs/
  geometrie.ts                      # Pose met segmenten; schouderBoven, schouderbladPose, onderarmSpier
  ankers.ts                         # + ankersBovenRotatie, ankersBovenHorizontaal, ankersSchouderblad; ankersVoorRig()
  lengte.ts                         # NIEUW: poseVoorRig, spierLengteInRig
  SchouderBovenRig.tsx  SchouderbladRig.tsx  RigVoor.tsx   # NIEUW
  OnderarmRotatieRig.tsx            # tekent biceps, supinator, pronator teres
src/componenten/
  treffer.ts  kleuren.ts            # overig + doorzichtig
  camera.ts                         # NIEUW: kiesKant, cameraDoel (puur)
  Lichaam3D.tsx                     # doorzichtig, focus/cameravlucht
  SpierLijst.tsx                    # per regio, inklapbaar
  SpierZoeker.tsx                   # NIEUW
  SpierPaneel.tsx  BewegingSpeler.tsx
src/App.tsx
docs/inhoud/2026-12-xx-inhoudscontrole-schouder.md   # NIEUW (taak 8)
```

---

### Task 1: Pezen en banden als systeem "overig"

**Bestanden:**
- Wijzig: `scripts/convert-model.mjs`, `src/componenten/treffer.ts`, `src/componenten/kleuren.ts`, `src/data/types.ts`
- Gegenereerd: `public/models/lichaam.glb`, `src/data/meshNamen.json`
- Test: `tests/model.test.ts`, `tests/treffer.test.ts`, `tests/kleuren.test.ts`

**Interfaces:**
- Produceert: `type MeshSysteem = "spier" | "bot" | "overig"` in `types.ts`. `MeshInfo.systeem` en het argument van `kleurVoorMesh` krijgen dat type.
- Produceert: in de GLB en `meshNamen.json` hebben precies deze 14 basisnamen (met `.l`/`.r` waar aanwezig) `systeem: "overig"`: Linea alba, Iliotibial tract, Inguinal ligament, Calcaneal tendon, Tendon of extensor digitorum longus, Superior tarsus, Inferior tarsus, Common tendinous ring, Trochlea of superior oblique muscle, Intermediate tendon of digastric muscle, Iliopectineal arch, Tendinous arch of levator ani, Superficial transverse metacarpal ligament, Superficial transverse metatarsal ligament.
- Produceert: `spierUitTreffers(treffers)` slaat treffers met `systeem === "overig"` over en kijkt naar de volgende. Het eerste overgebleven onderdeel beslist: een spier geeft zijn `zaNaam`, een bot geeft `undefined`.

- [ ] **Stap 1: schrijf de falende tests.**
  - `model.test.ts`: het systeem is een van `["spier","bot","overig"]`. `Iliotibial tract.l`, `Iliotibial tract.r`, `Linea alba` en `Calcaneal tendon.r` hebben `systeem: "overig"`. Het aantal unieke spier-basisnamen (`basisNaam`, systeem `spier`) is precies **231**.
  - `treffer.test.ts`: `[overig "Iliotibial tract.r", spier "Vastus lateralis muscle.r"]` → `"Vastus lateralis muscle.r"`. `[overig, bot, spier]` → `undefined`. `[overig]` → `undefined`.
  - `kleuren.test.ts`: overig → `{ kleur: "#E8E2D4", dekking: 1 }`, ook als er iets geselecteerd is.
- [ ] **Stap 2:** `npm test -- tests/model.test.ts tests/treffer.test.ts tests/kleuren.test.ts`. Verwacht: FAIL.
- [ ] **Stap 3:** voeg in `convert-model.mjs` een regex `OVERIG` toe voor de 14 basisnamen, met optioneel `.l`/`.r` erachter. Pas die alleen toe bij de spieren-FBX en zet `extras.systeem = "overig"`. Vereenvoudiging en compressie blijven gelijk. Werk `treffer.ts`, `kleuren.ts` en de typen bij.
- [ ] **Stap 4:** `node scripts/download-model.mjs && node scripts/convert-model.mjs`. Controleer in de uitvoer dat de grootte (±7,4 MB) en het aantal namen (764) gelijk zijn gebleven. *Lukt de download niet:* schrijf een eenmalig `scripts/markeer-overig.mjs`. Dat script leest de bestaande GLB met `NodeIO` (meshopt-decoder **en** -encoder geregistreerd), zet `extras.systeem` voor de 14 namen, schrijft de GLB terug en genereert `meshNamen.json` opnieuw. Meld de fallback in de commit.
- [ ] **Stap 5:** `npm test`. Verwacht: alles PASS.
- [ ] **Stap 6: commit** `feat: pezen en banden als systeem overig; klik gaat erdoorheen`

---

### Task 2: Latijnse namen voor alle spieren

**Bestanden:**
- Maak: `src/data/namen.ts`
- Wijzig: `src/data/index.ts`, `src/componenten/SpierPaneel.tsx`, `tests/data.test.ts`, `tests/SpierPaneel.test.tsx`, `tests/App.test.tsx`

**Interfaces:**
- Produceert: `export const latijnseNamen: Record<string /* basisnaam */, string>`. Er is precies één sleutel per spier-basisnaam uit `meshNamen.json` (231 stuks), ook voor meshes van uitgewerkte spieren. Een deel krijgt de TA-vorm van het deel, bijvoorbeeld "Pars clavicularis musculi deltoidei". Namen tussen haakjes houden de haakjes als sleutel: `"(Adductor minimus)"` → `"Musculus adductor minimus"`.
- Produceert in `index.ts`: `naamVoorMesh(zaNaam: string): { latijn: string; engels: string } | undefined`. Hier is `engels` de basisnaam. De functie geeft `undefined` als de basisnaam niet in de tabel staat.
- Wijzigt: `SpierPaneel` bij `{ soort: "onbekend" }`. Daar staat de Latijnse naam als h2, met de Engelse naam klein en grijs eronder, en "Nog niet uitgewerkt". Zonder tabelregel valt de h2 terug op `basisNaam`.

- [ ] **Stap 1: schrijf de falende tests.**
  - `data.test.ts`: `new Set(Object.keys(latijnseNamen))` is gelijk aan de set spier-basisnamen uit `meshNamen.json`. Elke waarde matcht `/^[A-Z(]/` en bevat niet `" muscle"`. Steekproeven: `"Temporalis muscle"` → `"Musculus temporalis"`, `"Clavicular part of deltoid muscle"` → `"Pars clavicularis musculi deltoidei"`, `"Diaphragm"` → `"Diaphragma"`, `"Rotatores"` → `"Musculi rotatores"`. `naamVoorMesh("Temporalis muscle.l")` → `{ latijn: "Musculus temporalis", engels: "Temporalis muscle" }`.
  - Vervang overal in de bestaande tests het voorbeeld "niet uitgewerkt" `Coracobrachialis muscle.l` door `Temporalis muscle.l`, want de coracobrachialis wordt in taak 3 uitgewerkt. Dat geldt voor `data.test.ts` (spierVoorMesh, deelIdVoorMesh), `SpierPaneel.test.tsx` en de mock en assertions in `App.test.tsx`.
  - `SpierPaneel.test.tsx`: `{ soort: "onbekend", zaNaam: "Temporalis muscle.l" }` geeft een h2 "Musculus temporalis", de tekst "Temporalis muscle", "Nog niet uitgewerkt", en geen `aria-label="Hoek"`.
- [ ] **Stap 2:** `npm test`. Verwacht: FAIL op de nieuwe tests.
- [ ] **Stap 3:** schrijf `namen.ts`. Begin met een script dat de 231 sleutels uit `meshNamen.json` genereert. Vul daarna per sleutel de TA-naam in. Twijfel je (larynx, gezicht, bekkenbodem, de intertransversarii), zoek de naam dan op in Wikipedia of Kenhub (via WebFetch of de `web-fetch`-agent). Noteer bovenaan in het bestand welke bronnen je hebt gebruikt.
- [ ] **Stap 4:** implementeer `naamVoorMesh` en de tak "onbekend" van het paneel. `npm test`. Verwacht: PASS.
- [ ] **Stap 5: commit** `feat: Latijnse naam voor elke spier in het model`

---

### Task 3: Data en inhoud: 11 bewegingen en 15 spieren

**Bestanden:**
- Maak: `src/data/spieren/schouder.ts`
- Wijzig: `src/data/types.ts`, `src/data/bewegingen.ts`, `src/data/spieren/arm.ts`, `src/data/index.ts`
- Test: `tests/data.test.ts`

**Interfaces:**
- Wijzigt in `types.ts`:
  - `Regio` krijgt 6 waarden.
  - `RigId` krijgt erbij: `"schouder-boven-rotatie" | "schouder-boven-horizontaal" | "schouderblad-elevatie" | "schouderblad-retractie" | "schouderblad-rotatie"`.
  - `Spier` krijgt `bijnamen?: string[]` (sportschoolnamen, kleine letters) en `aanzicht?: "voor" | "achter" | "zij"`. `aanzicht` is de kant waar de camera vandaan kijkt (taak 7) en is verplicht voor uitgewerkte spieren.
- Produceert in `index.ts`:
  - `regios: Array<{ id: Regio; naam: string }>`, in de volgorde schouder "Schouder, borst en bovenrug", arm "Arm", romp "Romp", heup "Heup", bovenbeen "Bovenbeen", onderbeen "Onderbeen";
  - `spierenInRegio(regio: Regio): Spier[]`, gesorteerd op `diepte`;
  - `alleSpieren = [...armSpieren, ...schouderSpieren]`.
- De deltoideus blijft regio `arm`. De fase-1-spieren krijgen een `aanzicht`: biceps, brachialis en brachioradialis `voor`, triceps `achter`, deltoideus `zij`.

**De nieuwe bewegingen** (`id` · naam · rig · bereik). De betekenis van de hoek per rig staat in taak 4.

| id | naam | rig | bereik |
|---|---|---|---|
| `onderarm-pronatie` | onderarm naar binnen draaien (handpalm omlaag) | onderarm-rotatie | [160, 0] |
| `schouder-adductie` | arm zijwaarts omlaag trekken | arm-voor-schouder | [150, 0] |
| `schouder-exorotatie` | arm naar buiten draaien | schouder-boven-rotatie | [0, 60] |
| `schouder-endorotatie` | arm naar binnen draaien | schouder-boven-rotatie | [0, -80] |
| `schouder-horizontale-adductie` | gestrekte arm voor de borst langs naar binnen | schouder-boven-horizontaal | [0, 110] |
| `schouder-horizontale-abductie` | gestrekte arm horizontaal naar achteren | schouder-boven-horizontaal | [90, -20] |
| `schouderblad-elevatie` | schouderblad omhoog (schouders ophalen) | schouderblad-elevatie | [0, 30] |
| `schouderblad-depressie` | schouderblad omlaag | schouderblad-elevatie | [0, -10] |
| `schouderblad-retractie` | schouderblad naar de wervelkolom | schouderblad-retractie | [0, 20] |
| `schouderblad-protractie` | schouderblad naar voren, om de borstkas | schouderblad-retractie | [0, -25] |
| `schouderblad-opwaartse-rotatie` | schouderblad opwaarts draaien | schouderblad-rotatie | [0, 60] |

**De spieren.** `id` · Latijn · Nederlands (*controleren*) · regio · diepte · aanzicht · meshIds (basisnaam) · bijnamen

| id | Latijn | Nederlands | regio | d | aanzicht | meshIds / delen | bijnamen |
|---|---|---|---|---|---|---|---|
| `pectoralis-major` | Musculus pectoralis major | grote borstspier | schouder | 0 | voor | delen `clavicularis` "bovenste deel (pars clavicularis)": Clavicular head of pectoralis major muscle · `sternocostalis` "onderste deel (pars sternocostalis)": Sternocostal head of pectoralis major muscle, (Abdominal part of pectoralis major muscle) | pecs, borst, borstspier |
| `latissimus-dorsi` | Musculus latissimus dorsi | brede rugspier | schouder | 0 | achter | Latissimus dorsi muscle | lats, lat |
| `trapezius` | Musculus trapezius | monnikskapspier | schouder | 0 | achter | delen `descendens` "bovenste deel (pars descendens)" · `transversa` "middelste deel (pars transversa)" · `ascendens` "onderste deel (pars ascendens)": de drie "… part of trapezius muscle" | traps, trap |
| `serratus-anterior` | Musculus serratus anterior | voorste zaagspier | schouder | 1 | zij | Serratus anterior muscle | serratus, boksersspier |
| `teres-major` | Musculus teres major | grote ronde spier | schouder | 1 | achter | Teres major muscle | – |
| `infraspinatus` | Musculus infraspinatus | onderdoornspier | schouder | 1 | achter | Infraspinatus muscle | rotator cuff, rotatorenmanchet |
| `teres-minor` | Musculus teres minor | kleine ronde spier | schouder | 1 | achter | Teres minor muscle | rotator cuff, rotatorenmanchet |
| `pectoralis-minor` | Musculus pectoralis minor | kleine borstspier | schouder | 2 | voor | Pectoralis minor muscle | – |
| `supraspinatus` | Musculus supraspinatus | bovendoornspier | schouder | 2 | achter | Supraspinatus muscle | rotator cuff, rotatorenmanchet |
| `rhomboidei` | Musculi rhomboidei | ruitvormige spieren | schouder | 2 | achter | Rhomboid major muscle, Rhomboid minor muscle | rhomboids |
| `levator-scapulae` | Musculus levator scapulae | schouderbladheffer | schouder | 2 | achter | Levator scapulae | – |
| `subscapularis` | Musculus subscapularis | onderschouderbladspier | schouder | 3 | voor | Subscapularis muscle | rotator cuff, rotatorenmanchet |
| `coracobrachialis` | Musculus coracobrachialis | ravenbeksarmspier | arm | 3 | voor | Coracobrachialis muscle | – |
| `pronator-teres` | Musculus pronator teres | ronde binnenwaartse draaier | arm | 2 | voor | Superficial head of pronator teres, Deep head of pronator teres | – |
| `supinator` | Musculus supinator | buitenwaartse draaier | arm | 4 | voor | Supinator | – |

Fase-1-spieren krijgen ook bijnamen: deltoideus "delts", biceps "biceps", triceps "triceps".

**De rollen, uitgedrukt als `rigSpierId: rol` per beweging (dit is het contract voor taak 4).** De rollen van fase 1 blijven staan. *Cursief* = toegevoegd aan een bestaande beweging.

| beweging | deelnemers |
|---|---|
| elleboog-flexie | *pronator-teres: helper* |
| onderarm-supinatie | *supinator: hoofdbeweger* (voorwaarde: "het sterkst met gestrekte elleboog of bij langzaam draaien zonder weerstand") |
| schouder-anteflexie | *pectoralis-major#clavicularis: hoofdbeweger* (was helper; Kenhub noemt deltoideus voorste deel en pars clavicularis de "prime flexors"), *coracobrachialis: helper* |
| schouder-retroflexie | *latissimus-dorsi: hoofdbeweger*, *teres-major: helper* |
| schouder-abductie | *supraspinatus: helper* (voorwaarde: "vooral aan het begin van de beweging, samen met de deltoideus"; was "over het hele bereik", maar Kenhub, TeachMeAnatomy, UW en Wikipedia noemen vooral de eerste 15°, daarna hulp tot ±90°) |
| onderarm-pronatie | pronator-teres: hoofdbeweger |
| schouder-adductie | pectoralis-major#sternocostalis: hoofd, latissimus-dorsi: hoofd, teres-major: helper, coracobrachialis: helper |
| schouder-exorotatie | infraspinatus: hoofd, teres-minor: hoofd, deltoideus#achterste: helper |
| schouder-endorotatie | subscapularis: hoofd, pectoralis-major#clavicularis: helper, pectoralis-major#sternocostalis: helper, latissimus-dorsi: helper, teres-major: hoofd (was helper; Kenhub: "primarily performed by the subscapularis and teres major"), deltoideus#voorste: helper |
| schouder-horizontale-adductie | pectoralis-major#clavicularis: hoofd, pectoralis-major#sternocostalis: hoofd, deltoideus#voorste: helper, coracobrachialis: helper |
| schouder-horizontale-abductie | deltoideus#achterste: hoofd, infraspinatus: helper, teres-minor: helper |
| schouderblad-elevatie | trapezius#descendens: hoofd, levator-scapulae: hoofd, rhomboidei: helper |
| schouderblad-depressie | trapezius#ascendens: hoofd, pectoralis-minor: helper |
| schouderblad-retractie | trapezius#transversa: hoofd, rhomboidei: hoofd |
| schouderblad-protractie | serratus-anterior: hoofd, pectoralis-minor: helper |
| schouderblad-opwaartse-rotatie | trapezius#descendens: hoofd, trapezius#ascendens: hoofd, serratus-anterior: hoofd |

Per nieuwe spier vult de bouwer in het Nederlands in: `vorm`, `gewrichten`, `oorsprong`, `aanhechting`, `uitleg` (2–3 zinnen over hoe de ligging de functie verklaart) en `oefeningen` (3–4, uit spec §2a). In `bronnen` komen minstens twee URL's, waarvan minstens één niet van Kenhub. Controleer per spier oorsprong, aanhechting en rollen tegen die bronnen (WebFetch of de `web-fetch`-agent). De status is `concept`. Bij de bestaande fase-1-spieren voeg je alleen rollen, `aanzicht` en `bijnamen` toe. Hun teksten en status blijven ongewijzigd. Noem in de uitleg van de pronator teres de pronator quadratus als diepe hulp; die zit niet in de set. Doe hetzelfde bij de supinator voor de biceps.

- [ ] **Stap 1: schrijf de falende tests** in `data.test.ts`. Vervang de twee tests die nu de volledige lijst vastleggen ("de zes bewegingen van fase 1", "uitgewerkte spieren hebben alle velden…"):
  - `alleBewegingen.slice(0, 6)` is ongewijzigd. `alleBewegingen.slice(6).map(b => [b.id, b.rig, b.bereik])` is gelijk aan de tabel hierboven.
  - `spierenInRegio("schouder").map(s => s.id)` bevat, gesorteerd, de 12 schouder-id's. `spierenInRegio("arm")` bevat de 5 van fase 1 en de 3 nieuwe.
  - Voor elke uitgewerkte spier: de status is niet `alleen-naam`, `latijn` matcht `/^Muscul(us|i) /`, er is een `aanzicht`, de velden zijn gevuld, er zijn ≥ 3 oefeningen, ≥ 2 bronnen, en ≥ 1 bron zonder `kenhub.com`. De vijf spieren van fase 1 hebben nog steeds `gecontroleerd`.
  - Rollencontract: per beweging uit de tabel geldt dat `deelnemers(id).map(d => `${rigSpierId(d.spier.id, d.deelId)}:${d.rol}`).sort()` gelijk is aan de verwachte lijst. Voor de bestaande bewegingen is dat de fase-1-lijst plus de cursieve toevoegingen.
  - `regios.map(r => r.id)` is gelijk aan `["schouder","arm","romp","heup","bovenbeen","onderbeen"]`.
  - De test "elke meshId bestaat in het model" bestaat al. Die dekt nu ook de nieuwe spieren.
- [ ] **Stap 2:** `npm test -- tests/data.test.ts`. Verwacht: FAIL.
- [ ] **Stap 3:** typen, bewegingen, `regios` en `spierenInRegio`.
- [ ] **Stap 4:** schrijf de inhoud van de 15 spieren en controleer elke spier tegen de bronnen. Wijkt een bron af van de rollentabel, pas dan tabel én test aan en zet het verschil in de commitboodschap.
- [ ] **Stap 5:** `npm test`. Verwacht: PASS. Tests van rigs en speler kunnen ook slagen terwijl er nog geen rig is voor de nieuwe bewegingen: `BewegingSpeler` rendert dan alleen de legenda. Taak 5 lost dat op.
- [ ] **Stap 6: commit** `feat: 15 spieren en 11 bewegingen van schouder en arm (concept)`

---

### Task 4: Geometrie en ankers voor alle rigs (puur, zonder SVG)

**Bestanden:**
- Maak: `src/rigs/lengte.ts`
- Wijzig: `src/rigs/geometrie.ts`, `src/rigs/ankers.ts`
- Test: `tests/geometrie.test.ts`

**Interfaces:**
- Consumeert: `RigId`, `alleBewegingen`, `deelnemers`, `rigSpierId` (taak 3).
- Wijzigt in `geometrie.ts`:
  - `type Segment = "romp" | "bovenarm" | "onderarm" | "schouderblad"`.
  - `type Pose = { segmenten: Partial<Record<Segment, [Punt, Punt]>>; kant?: 1 | -1 }`.
  - `ArmPose = Pose & { schouder; elleboog; pols }`. `armZij` en `armVoor` vullen `segmenten` met `romp = [schouder, schouder + (0, ROMP)]`, `bovenarm` en `onderarm`. Hun gedrag blijft verder gelijk.
  - `ankerPositie(pose: Pose, anker)` en `spierLengte(pose: Pose, a)` lezen het segment uit `pose.segmenten`.
  - De fase-1-tests blijven ongewijzigd groen. Ze zijn het vangnet voor deze refactor.
- Produceert in `geometrie.ts`:
  - `schouderBoven(as: "rotatie" | "horizontaal", hoek: number): Pose & { kop: Punt; hand: Punt }`. Dit is een bovenaanzicht van de rechterschouder. Voren is +y (omlaag in de SVG) en lateraal is +x. De romp loopt van de humeruskop mediaal (−x).
    - *rotatie*: de bovenarm hangt langs het lichaam en de elleboog staat op 90°. Het segment `bovenarm` loopt van de kop in de richting van de onderarm. Bij hoek 0 wijst de onderarm recht naar voren, bij een positieve hoek naar buiten (exorotatie). Ankers met `t ≈ 0` liggen dus op de humeruskop en draaien mee.
    - *horizontaal*: de arm staat op 90° abductie. Bij hoek 0 wijst hij lateraal (+x), bij 90 recht naar voren (+y).
  - `schouderbladPose(stand: { elevatie?: number; retractie?: number; rotatie?: number }): Pose & { acromion: Punt; angulusSuperior: Punt; angulusInferior: Punt }`. Dit is een achteraanzicht van de rechterkant. De wervelkolom is het vaste segment `romp` (verticaal, x = 150), lateraal is +x, en `schouderblad = [angulusSuperior, angulusInferior]`. Alle drie de waarden zijn in graden van het sleutelbeen/schouderblad:
    - elevatie > 0: omhoog, met verschuiving 90·sin(e) px;
    - retractie > 0: naar de wervelkolom, met 90·sin(r) px (protractie is negatief);
    - rotatie > 0: opwaarts. Daarbij gaat de angulus inferior lateraal en het acromion omhoog. Een draaipunt rond het midden van de spina, bijvoorbeeld (215, 100), werkt.
  - `onderarmSpier(hoek: number, id: string): { oorsprong: Punt; aanhechting: Punt; pad: string; lengte: number } | undefined`, voor `biceps-brachii`, `supinator` en `pronator-teres`, in het vooraanzicht van `onderarmRotatie`. Gebruik `f = min(1, max(0, hoek/160))` (niet `klem` uit `gedeeld.tsx` importeren: die importeert zelf `geometrie.ts`) en `lengte = rechte afstand + 8·θ`. De wikkelhoek θ is `π·(1−f)` voor biceps en supinator (die wikkelen om de radius bij pronatie) en `π·f` voor de pronator teres. De biceps verhuist van `OnderarmRotatieRig` naar deze functie. De pronator teres loopt van de mediale epicondylus (x < ulna) naar het midden van de radius. De supinator loopt van de laterale epicondylus naar het bovenste kwart van de radius.
- Produceert in `ankers.ts`: `ankersBovenRotatie`, `ankersBovenHorizontaal`, `ankersSchouderblad`, en uitbreidingen van `ankersZij` en `ankersVoor`, zodat elke `rigSpierId` uit de rollentabel van taak 3 ankers heeft in de rig van elke beweging waaraan hij meedoet. De bouwer kiest de waarden. De tests leggen de richting vast. Daarnaast `ankersVoorRig(rig: RigId): Record<string, SpierAnkers> | undefined`. Die geeft `undefined` voor `onderarm-rotatie` en één tabel voor de drie schouderblad-rigs.
- Produceert in `lengte.ts`:
  - `poseVoorRig(rig: RigId, hoek: number): Pose | undefined`: `arm-zij-elleboog` → `armZij(0, hoek)`, `arm-zij-schouder` → `armZij(hoek, 0)`, `arm-voor-schouder` → `armVoor(hoek)`, `schouder-boven-*` → `schouderBoven(...)`, `schouderblad-elevatie|retractie|rotatie` → `schouderbladPose({ elevatie|retractie|rotatie: hoek })`, en `onderarm-rotatie` → `undefined`.
  - `spierLengteInRig(rig: RigId, rigSpierId: string, hoek: number): number | undefined`. Bij `onderarm-rotatie` gebruikt de functie `onderarmSpier`, anders `spierLengte(poseVoorRig(...), ankersVoorRig(rig)[id])`. Zonder ankers geeft ze `undefined`.

- [ ] **Stap 1: schrijf de falende tests** in `geometrie.test.ts`:

```ts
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
test.each(gevallen)("%s: %s wordt korter", (bewegingId, id) => {
  const b = getBeweging(bewegingId)!;
  const l0 = spierLengteInRig(b.rig, id, b.bereik[0]), l1 = spierLengteInRig(b.rig, id, b.bereik[1]);
  expect(l0, `ankers voor ${id} in ${b.rig}`).toBeDefined();
  expect(l1!).toBeLessThan(l0! - 1); // minstens 1 px: zichtbaar in de rig
});
```

  Vervang de bestaande test "elke rig-spier heeft ankers in de rig van zijn bewegingen" door de `test.each` hierboven. De expliciete fase-1-richtingstests blijven staan.
- [ ] **Stap 2:** `npm test -- tests/geometrie.test.ts`. Verwacht: FAIL.
- [ ] **Stap 3:** refactor eerst `Pose`/`segmenten` en draai de fase-1-tests. Verwacht: PASS. Daarna komen `schouderBoven`, `schouderbladPose`, `onderarmSpier`, de ankers en `lengte.ts`.
- [ ] **Stap 4:** `npm test`. Verwacht: alles PASS. Faalt een deelnemer in de `test.each`, pas dan de ankers aan, niet de test. Lukt dat niet zonder de anatomie geweld aan te doen, dan is de rol waarschijnlijk fout: meld het.
- [ ] **Stap 5: commit** `feat: geometrie en ankers voor schouder- en schouderbladrigs`

---

### Task 5: De nieuwe rigs tekenen en in de speler zetten

**Bestanden:**
- Maak: `src/rigs/SchouderBovenRig.tsx`, `src/rigs/SchouderbladRig.tsx`, `src/rigs/RigVoor.tsx`
- Wijzig: `src/rigs/OnderarmRotatieRig.tsx`, `src/componenten/BewegingSpeler.tsx`
- Test: `tests/rigs.test.tsx`

**Interfaces:**
- Consumeert: `schouderBoven`, `schouderbladPose`, `onderarmSpier`, de ankers en `ankersVoorRig` (taak 4), en `Spieren`, `Bot`, `Gewricht` en `AnkerStip` uit `gedeeld.tsx`.
- Produceert:
  - `SchouderBovenRig(props: RigProps & { as: "rotatie" | "horizontaal" })`. Het bovenaanzicht toont schouderomtrek, humeruskop, arm/onderarm en het label "voren ↓". De `aria-label` begint met `"Schouder van boven"`.
  - `SchouderbladRig(props: RigProps & { as: "elevatie" | "retractie" | "rotatie" })`. Het achteraanzicht toont wervelkolom, ribbenomtrek, het schouderblad als driehoek (angulus superior, angulus inferior, acromion) en een stukje humerus. De `aria-label` begint met `"Rug van achteren"`. De pectoralis minor en de serratus anterior lopen aan de voorkant van het schouderblad. Teken ze gestippeld (`strokeDasharray`) en zet bij de uitgelichte spier de tekst "(voorkant)".
  - `OnderarmRotatieRig` tekent elke spier uit `meedoen` plus de uitgelichte spier met `onderarmSpier(hoek, id)`, met dezelfde `data-spier`- en `data-uitgelicht`-attributen en stippen als nu.
  - `RigVoor(props: RigProps & { rig: RigId })` kiest de component per `RigId`. `BewegingSpeler` gebruikt alleen nog `RigVoor`.

- [ ] **Stap 1: schrijf de falende test** in `rigs.test.tsx`. Doe dat voor elke beweging en elke deelnemer `d` (`test.each`, zoals in taak 4). Render `<RigVoor rig={b.rig} hoek={halverwege het bereik} uitgelicht={id} meedoen={alle deelnemers als rigSpierId/rol} />` en controleer dat er precies één `[data-uitgelicht="true"]` is, met `data-spier === id`, en dat "oorsprong" en "aanhechting" in de tekst staan. De bestaande rig-tests blijven staan.
- [ ] **Stap 2:** `npm test -- tests/rigs.test.tsx`. Verwacht: FAIL.
- [ ] **Stap 3:** implementeer de drie nieuwe componenten, pas de onderarm-rig aan en zet `RigVoor` in de speler. Gebruik viewBox 320×260 en de stijl van de bestaande rigs.
- [ ] **Stap 4:** `npm test`. Verwacht: alles PASS.
- [ ] **Stap 5: controleer visueel.** Start `npm run dev` en maak met Playwright (Chromium, `--use-gl=swiftshader`, deviceScaleFactor 1) een screenshot van de speler bij `schouder-exorotatie` (infraspinatus), `schouder-horizontale-adductie` (pectoralis major), `schouderblad-elevatie` (trapezius, bovenste deel), `schouderblad-opwaartse-rotatie` (serratus anterior) en `onderarm-pronatie` (pronator teres). Telkens op hoek = bereik[0] en bereik[1]. Kijk zelf of de spier zichtbaar korter wordt, of de stippen op de goede botdelen staan en of de labels niet overlappen. Bewaar een overzicht als `docs/screens/fase2a-rigs.png`.
- [ ] **Stap 6: commit** `feat: rigs voor schouder van boven en schouderblad van achteren`

---

### Task 6: Spierlijst per regio en zoeken

**Bestanden:**
- Maak: `src/data/zoeken.ts`, `src/componenten/SpierZoeker.tsx`
- Wijzig: `src/componenten/SpierLijst.tsx`, `src/App.tsx` (zoeker boven de lijst; titel "Spierfunctie · schouder en arm")
- Test: `tests/zoeken.test.ts`, `tests/SpierZoeker.test.tsx`, `tests/SpierLijst.test.tsx`

**Interfaces:**
- Consumeert: `alleSpieren`, `regios`, `spierenInRegio`, `meshesVoorSpier`, `latijnseNamen` (taak 2 en 3).
- Produceert in `zoeken.ts`:
  - `type Zoekresultaat = { soort: "spier"; spierId: string; latijn: string; nederlands: string } | { soort: "naam"; basisNaam: string; latijn: string }`.
  - `zoek(term: string, max = 8): Zoekresultaat[]`. De functie normaliseert term en velden met NFD, haalt diakritische tekens weg, zet alles in kleine letters en trimt de term. Een term korter dan 2 tekens geeft `[]`.
    - Een uitgewerkte spier matcht op `latijn`, `nederlands`, `bijnamen` en de Engelse basisnamen van al zijn meshes.
    - Een regel uit `latijnseNamen` waarvan de basisnaam niet bij een uitgewerkte spier hoort, matcht op Latijn en Engels.
    - Volgorde: eerst uitgewerkte spieren, dan namen. Binnen elke groep komt een match aan het begin van een woord vóór een match midden in een woord, en daarna gaat het alfabetisch op `latijn`.
- Produceert: `SpierZoeker(props: { onKies: (r: Zoekresultaat) => void })`. Het is een `input type="search"` met `aria-label="Zoek een spier"` en de placeholder "Zoek: trapezius, lats, rotator cuff…". De resultaten staan in een `role="listbox"` met `role="option"`, en elke optie toont het Latijn, plus de Nederlandse naam als die er is. ↑/↓ verplaatst de actieve optie (de eerste is standaard actief), Enter kiest de actieve optie en Escape leegt het veld. Na een keuze is het veld leeg en de lijst dicht. Zonder resultaat staat er "Geen spier gevonden".
- Wijzigt: `SpierLijst(props ongewijzigd)`. Per regio uit `regios` met minstens één uitgewerkte spier staat er een kopknop (`aria-expanded`) met de regionaam en het aantal spieren. Er is één regio tegelijk open. Bij het starten is dat "Arm". Verandert `geselecteerdId` naar een spier uit een andere regio, dan gaat die regio open. Binnen een regio blijven de knoppen zoals nu, gesorteerd op `diepte`. Het `nav`-label wordt `"Spieren"`.

- [ ] **Stap 1: schrijf de falende tests.**
  - `zoeken.test.ts`:
    - `zoek("lats")[0]` geeft `{ soort: "spier", spierId: "latissimus-dorsi" }`;
    - `zoek("rotator cuff")` bevat precies de spier-id's supraspinatus, infraspinatus, teres-minor en subscapularis;
    - `zoek("  Deltoïdeus ")[0].spierId` is `"deltoideus"`;
    - `zoek("borstspier")` begint met pectoralis-major;
    - `zoek("temporalis")` bevat `{ soort: "naam", basisNaam: "Temporalis muscle", latijn: "Musculus temporalis" }`;
    - `zoek("trapezius")` bevat geen `soort: "naam"`-resultaat voor "Descending part of trapezius muscle", want dat deel hoort bij een uitgewerkte spier;
    - `zoek("t")` en `zoek("")` geven `[]`, en `zoek("muscle").length` is hooguit 8.
  - `SpierZoeker.test.tsx`: typ "lats", dan staat er een optie "Musculus latissimus dorsi", en Enter roept `onKies` aan met `spierId: "latissimus-dorsi"` en leegt het veld. Typ "xyz", dan staat er "Geen spier gevonden" en roept Enter `onKies` niet aan. Bij "temporalis" kies je met ↓ en Enter het resultaat van `soort: "naam"`.
  - `SpierLijst.test.tsx` (de huidige volgordetest wordt herschreven): er zijn 2 kopknoppen, "Schouder, borst en bovenrug" en "Arm". De arm is open en toont 8 knoppen in diepte-volgorde, met de deltoideus eerst. Na een klik op de schouderkop zijn er 12 schouderknoppen en is de arm dicht (`aria-expanded="false"`). Een rerender met `geselecteerdId="supinator"` opent de arm weer. De bestaande test met klik op de brachialis en `aria-pressed` blijft werken.
- [ ] **Stap 2:** `npm test`. Verwacht: FAIL op de nieuwe tests.
- [ ] **Stap 3:** implementeer `zoeken.ts`, `SpierZoeker` en `SpierLijst`, en zet de zoeker in `App`. Voorlopig doet `onKies` bij een spier `kiesSpier(id)` en bij een naam `setSelectie({ soort: "onbekend", zaNaam: basisNaam })`. Camera en doorzichtigheid volgen in taak 7. Pas in `App.test.tsx` het `nav`-label aan.
- [ ] **Stap 4:** `npm test`. Verwacht: PASS.
- [ ] **Stap 5: commit** `feat: spierlijst per regio en zoeken op naam`

---

### Task 7: Doorzichtig maken en camera naar de spier

**Bestanden:**
- Maak: `src/componenten/camera.ts`
- Wijzig: `src/componenten/kleuren.ts`, `src/componenten/treffer.ts`, `src/componenten/Lichaam3D.tsx`, `src/componenten/SpierPaneel.tsx`, `src/App.tsx`
- Test: `tests/camera.test.ts`, `tests/kleuren.test.ts`, `tests/treffer.test.ts`, `tests/App.test.tsx`

**Interfaces:**
- Consumeert: `Spier.aanzicht` (taak 3), `Zoekresultaat` en `SpierZoeker` (taak 6).
- Produceert in `camera.ts`:
  - `type V3 = [number, number, number]`, `type Aanzicht = "voor" | "achter" | "zij"`.
  - `kiesKant(zaNamen: string[]): string[]` geeft de namen die eindigen op `.r` of geen `.l`/`.r` hebben. Blijft er niets over, dan geeft de functie alle namen terug. `.r` ligt op −x, de kant waar de startcamera naar kijkt.
  - `cameraDoel(box: { min: V3; max: V3 }, huidig: { positie: V3; doel: V3 }, aanzicht?: Aanzicht): { positie: V3; doel: V3 }`. Hier is `doel` het midden van de box en `afstand = klem(2.5 × diagonaal, 0.35, 3)`. De kijkrichting (van doel naar camera, genormaliseerd) is bij `voor` gelijk aan `[-0.5, 0.25, 1]`, bij `achter` aan `[-0.5, 0.25, -1]` en bij `zij` aan `[-1, 0.25, 0.15]`. Zonder aanzicht blijft de huidige richting behouden.
- Wijzigt:
  - `kleurVoorMesh(m, geselecteerd, doorzichtig: Set<string> = new Set())`: een doorzichtige spier geeft `{ kleur: "#B5524A", dekking: 0.08 }`. Doorzichtig gaat vóór geselecteerd.
  - `spierUitTreffers(treffers, doorzichtig: Set<string> = new Set())` slaat spieren over waarvan de basisnaam in `doorzichtig` staat, net zoals bij overig.
  - `type Focus = { basisnamen: string[]; volgnummer: number; aanzicht?: Aanzicht }` (in `camera.ts`).
  - `Lichaam3D(props: { geselecteerd: Set<string>; doorzichtig: Set<string>; focus: Focus | null; onKlik })`. Bij een nieuw `volgnummer` berekent de component de `Box3` van de meshes waarvan de basisnaam in `focus.basisnamen` staat, na `kiesKant`. Daarna vliegt de camera in 0,8 s (ease-in-out, `useFrame`) naar `cameraDoel(...)`. `OrbitControls` krijgt `makeDefault`, en het event `start` (de gebruiker begint te slepen) breekt de vlucht af.
  - `SpierPaneel` krijgt `onMaakDoorzichtig?: () => void`. De knop "Maak doorzichtig" staat bij een uitgewerkte spier in de header en bij "onbekend" onder "Nog niet uitgewerkt".
  - `App` houdt state bij voor `doorzichtig: Set<string>` en `focus`:
    - "Maak doorzichtig" zet de meshes van de selectie in `doorzichtig` en zet `selectie` en `actief` op `null`.
    - Kiezen via de lijst of de zoeker haalt de meshes van die spier uit `doorzichtig` en zet `focus` met `volgnummer + 1`.
    - Een klik in 3D verandert `focus` niet.
    - Rechtsboven in het 3D-vlak staat de knop "Alles zichtbaar (N)". Die is alleen zichtbaar als N > 0 en leegt `doorzichtig`.

- [ ] **Stap 1: schrijf de falende tests.**
  - `camera.test.ts`:
    - `kiesKant(["X.l","X.r"])` → `["X.r"]`, `kiesKant(["Diaphragm"])` → `["Diaphragm"]` en `kiesKant(["Y.l"])` → `["Y.l"]`;
    - `cameraDoel` met box `[0,0,0]–[0.2,0.2,0.2]` geeft doel `[0.1,0.1,0.1]`;
    - met `aanzicht: "achter"` is `positie[2] < doel[2]`;
    - zonder aanzicht is de richting gelijk aan die van `huidig`;
    - een box van 10 m geeft afstand 3 en een punt-box geeft 0,35.
  - `kleuren.test.ts`: een doorzichtige spier geeft dekking 0,08, ook als hij geselecteerd is.
  - `treffer.test.ts`: `[spier A (doorzichtig), spier B]` geeft B en `[spier A (doorzichtig), bot]` geeft `undefined`.
  - `App.test.tsx`: de mock van `Lichaam3D` zet `data-doorzichtig`, `data-focus` (basisnamen joined) en `data-focus-nr` op het testelement.
    - Open de schouderregio en kies "Musculus latissimus dorsi" in de lijst: `data-focus` wordt `"Latissimus dorsi muscle"`.
    - Klik "Maak doorzichtig": `data-doorzichtig` wordt `"Latissimus dorsi muscle"`, de uitnodiging verschijnt en er staat een knop "Alles zichtbaar (1)".
    - Kies via de zoeker "lats" en Enter: lat is niet meer doorzichtig, en `data-focus-nr` is opgehoogd.
    - Een 3D-klik op "Brachialis muscle.l" laat `data-focus-nr` gelijk.
    - Na "Maak doorzichtig" en daarna "Alles zichtbaar" is de knop weg.
- [ ] **Stap 2:** `npm test`. Verwacht: FAIL op de nieuwe tests.
- [ ] **Stap 3:** implementeer `camera.ts`, de kleuren- en trefferlogica, het paneel, de App-state en `Lichaam3D`. Geef `aanzicht` van de spier mee in `focus`. Bij een `naam`-resultaat is het `undefined`.
- [ ] **Stap 4:** `npm test`. Verwacht: PASS.
- [ ] **Stap 5: controleer handmatig met Playwright** (swiftshader, `npm run dev`). Kies de latissimus in de lijst en wacht 1 s. Het screenshot toont de rug met de lat in koraal. Maak de deltoideus doorzichtig en klik op de plek waar hij zat: de supraspinatus of infraspinatus wordt geselecteerd. Zoek "Diaphragm" en kies het: er is geen crash en de camera staat op de romp. Bewaar het lat-screenshot als `docs/screens/fase2a-camera.png`.
- [ ] **Stap 6: commit** `feat: doorzichtig maken en camera naar de gekozen spier`

---

### Task 8: Beamer, offline, inhoudscontrole, demo en publicatie

**Bestanden:**
- Maak: `docs/inhoud/2026-12-xx-inhoudscontrole-schouder.md` (vul de datum in)
- Wijzig: `README.md`, `docs/demo.md`, eventueel spierdata uit de inhoudscontrole
- Test: `tests/offline.spec.ts` (bestaat al), beamercontrole met Playwright

- [ ] **Stap 1: controleer de beamer (aandachtspunt 5).** Draai `npm run build && npm run preview` en zet Playwright op een viewport van 1280×720. Open de schouderregio en kies de pectoralis major. Controleer dat `document.documentElement.scrollHeight <= 720`, dat het element `aria-label="Bewegingsspeler"` binnen de viewport ligt en dat de zoeker zichtbaar is. Herhaal dit met de supinator (arm open). Bewaar het screenshot als `docs/screens/fase2a-1280x720.png`. Past het niet, maak de lijstknoppen dan compacter (alleen Latijn, met de Nederlandse naam als `title`). Geef de layout geen scroll.
- [ ] **Stap 2:** `npx playwright test tests/offline.spec.ts`. Verwacht: PASS.
- [ ] **Stap 3: inhoudscontrole.** Laat een verse subagent (general-purpose) de 15 nieuwe spieren en de nieuwe rollen bij de fase-1-spieren nakijken tegen minstens twee bronnen per spier. Geef speciale aandacht aan leerboekregels die EMG-onderzoek tegenspreekt. Voorbeelden: "de supraspinatus start de abductie", de verdeling van de exorotatie tussen infraspinatus en teres minor, de rol van de pectoralis minor bij depressie, en de rhomboidei bij elevatie. Het verslag komt in `docs/inhoud/…-inhoudscontrole-schouder.md`, met per bevinding een bron en een voorstel. Verwerk de bevindingen in de data. Wijzigt er een rol, pas dan de rollentest (taak 3) aan en draai de richtingstest (taak 4). Zet **geen** status op `gecontroleerd`.
- [ ] **Stap 4:** werk de README bij: fase 2a, zoeken, doorzichtig, `systeem: "overig"` in de pijplijnuitleg, en de nieuwe databestanden. Werk ook `docs/demo.md` bij. Het nieuwe demoscript duurt ±1 minuut: zoek "lats" (de camera draait naar de rug) → "arm zijwaarts omlaag trekken" → maak de deltoideus doorzichtig en klik op de infraspinatus → "arm naar buiten draaien" → kies trapezius → "schouderblad opwaarts draaien" en laat zien dat het bovenste en onderste deel samenwerken. Afsluiter: "Volgende stap: de schouder en de rug staan erin, daarna het been."
- [ ] **Stap 5:** `npm test && npm run lint && npm run build`. Verwacht: alles groen. **Commit** `docs: inhoudscontrole schouder, README en demoscript fase 2a`.
- [ ] **Stap 6: publiceren. Vraag Tijn eerst om toestemming** voor de push of merge naar de productietak. Controleer daarna op spierfunctie.vercel.app dat het model laadt, dat zoeken op "lats" werkt en dat de schouderrigs afspelen.
- [ ] **Stap 7:** meld Tijn de live URL, de 15 spieren die op `concept` staan en de punten uit de inhoudscontrole waarover hij moet beslissen.
