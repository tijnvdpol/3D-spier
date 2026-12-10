# Spierfunctie

Een webapp om te leren wat spieren doen. Je draait een 3D-lichaam, klikt een spier aan en ziet in een paneel
wat de spier is, waar hij begint en aanhecht, en bij welke bewegingen hij meedoet. Per beweging speelt een
2D-animatie die laat zien hoe de spier korter wordt.

Fase 1 gaat over de arm: deltoideus, biceps brachii, triceps brachii, brachioradialis en brachialis, met zes
bewegingen van elleboog, onderarm en schouder.

## Lokaal starten

Vereist: Node.js 20 of nieuwer.

```bash
npm install
npm run dev          # ontwikkelserver op http://localhost:5173
```

## Offline draaien (reserve voor de presentatie)

De app laadt niets van internet: geen fonts, geen CDN, geen decoders. Na één keer bouwen draait hij zonder
netwerk:

```bash
npm run build && npm run preview   # http://localhost:4173
```

Gebruik Chrome op een laptop. De indeling past op een beamer van 1280×720.

## Tests

```bash
npm test             # Vitest: data, geometrie, rigs, speler, paneel, app, model
npm run test:e2e     # Playwright: controleert dat de gebouwde app zonder internet werkt
```

## Het 3D-model opnieuw maken

`public/models/lichaam.glb` staat in de repo. Opnieuw maken is alleen nodig als de pijplijn verandert:

```bash
node scripts/download-model.mjs    # haalt twee FBX-bestanden (≈79 MB) naar model-bron/
node scripts/convert-model.mjs     # → public/models/lichaam.glb en src/data/meshNamen.json
```

De pijplijn haalt fascia's, slijmbeurzen, peesscheden, retinacula en tussenspierschotten weg (die zouden klikken
op spieren onderscheppen), houdt van het skelet alleen de echte botten over, vereenvoudigt en comprimeert met
meshopt. Resultaat: ongeveer 7,4 MB.

## Inhoud toevoegen of nakijken

Alle inhoud staat als TypeScript-data in `src/data/`:

- `bewegingen.ts`: de bewegingen met hun animatie (rig) en bereik in graden;
- `spieren/arm.ts`: de spieren met oorsprong, aanhechting, uitleg, rollen per beweging, oefeningen en bronnen.

Elke spier heeft een `status`: `alleen-naam`, `concept` of `gecontroleerd`. Een conceptspier krijgt in de app het
label "nog niet gecontroleerd". Zet de status op `gecontroleerd` als de inhoud is nagelezen.

`meshIds` zijn de Z-Anatomy-namen zonder het achtervoegsel `.l`/`.r`; links en rechts lichten daardoor samen op.
Een spier die je in 3D aanklikt maar die nog niet in de data staat, toont alleen zijn naam en "Nog niet uitgewerkt".

## Bron en licentie van het model

Het 3D-model komt uit [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) (bestanden `MuscularSystem100.fbx` en
`SkeletalSystem100.fbx`) en valt onder de licentie
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Het afgeleide bestand
`public/models/lichaam.glb` (gefilterd, vereenvoudigd en gecomprimeerd) valt onder dezelfde licentie. De
bronvermelding staat altijd zichtbaar in de app.
