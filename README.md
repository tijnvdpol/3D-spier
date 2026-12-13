# Spierfunctie

Een webapp om te leren wat spieren doen. Je draait een 3D-lichaam, klikt een spier aan en ziet in een paneel
wat de spier is, waar hij begint en aanhecht, en bij welke bewegingen hij meedoet. Per beweging speelt een
2D-animatie die laat zien hoe de spier korter wordt.

Fase 1 ging over de arm: deltoideus, biceps brachii, triceps brachii, brachioradialis en brachialis, met zes
bewegingen van elleboog, onderarm en schouder.

Fase 2a voegt de schouder, de borst en de bovenrug toe: 15 nieuwe spieren (onder meer pectoralis major,
latissimus dorsi, trapezius, serratus anterior, de rotatorenmanchet, coracobrachialis, pronator teres en
supinator) en 11 nieuwe bewegingen (adductie, exo- en endorotatie, horizontale ad- en abductie, pronatie en de
bewegingen van het schouderblad), met nieuwe animaties: de schouder van boven en het schouderblad van achteren.
De nieuwe spieren staan op `concept` ("nog niet gecontroleerd") tot Tijn ze nakijkt.

Wat er verder bij kwam:

- **Spierlijst per regio.** Linksboven staan de regio's (schouder, borst en bovenrug; arm). Er is één regio
  tegelijk open; kies je een spier in een andere regio, dan klapt die regio open.
- **Zoeken.** Het zoekveld vindt spieren op Latijnse naam, Nederlandse naam en sportschoolnaam ("lats", "traps",
  "rotator cuff"), en ook de niet-uitgewerkte spieren van het model op hun Latijnse of Engelse naam. Kies je een
  resultaat, dan draait de camera naar de spier.
- **Latijnse namen.** Elke spier in het model heeft een Latijnse naam (Terminologia Anatomica); een spier die nog
  niet is uitgewerkt toont die naam met "Nog niet uitgewerkt".
- **Doorzichtig maken.** In het paneel staat de knop *Maak doorzichtig*. Een doorzichtige spier laat klikken
  door, zodat je de spier eronder kunt kiezen. *Alles zichtbaar (N)* rechtsboven zet ze terug; N is het aantal
  spieren.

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

Gebruik Chrome op een laptop. De indeling past op een beamer van 1280×720 zonder dat de pagina scrolt (alleen het
paneel rechts scrolt). Screenshot: `docs/screens/fase2a-1280x720.png`.

## Tests

```bash
npm test             # Vitest: data en rollen, zoeken, geometrie, rigs, speler, lijst, zoeker, paneel, app, model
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

Elk onderdeel krijgt in `userData` zijn Z-Anatomy-naam (`zaNaam`) en een `systeem`: `"spier"`, `"bot"` of
`"overig"`. Onder `"overig"` vallen de pezen en banden die in de spieren-FBX zitten (bijvoorbeeld de linea alba,
de tractus iliotibialis en de achillespees, zie `OVERIG` in `scripts/convert-model.mjs`). Ze krijgen de botkleur
en een klik gaat erdoorheen naar de spier eronder. `src/data/meshNamen.json` bevat alle namen met hun systeem.

## Inhoud toevoegen of nakijken

Alle inhoud staat als TypeScript-data in `src/data/`:

- `bewegingen.ts`: de bewegingen met hun animatie (rig) en bereik in graden;
- `spieren/arm.ts` en `spieren/schouder.ts`: de uitgewerkte spieren per regio, met oorsprong, aanhechting,
  uitleg, rollen per beweging (eventueel per deel, zoals de drie delen van de trapezius), oefeningen, bronnen,
  het `aanzicht` waar de camera vandaan kijkt en sportschoolnamen (`bijnamen`) voor het zoeken;
- `namen.ts`: de Latijnse naam (Terminologia Anatomica) van elke spier-mesh in het model;
- `zoeken.ts`: het zoeken op naam;
- `index.ts`: de regio's en hulpfuncties (welke spier hoort bij een mesh, wie doet mee bij een beweging).

De animaties staan in `src/rigs/`; de ankerpunten van de spieren per animatie in `src/rigs/ankers.ts`.

De inhoud van fase 2a is nagekeken tegen meerdere bronnen; het verslag en de verwerking staan in
`docs/inhoud/2026-12-13-inhoudscontrole-schouder.md`, met onderaan de punten waarover Tijn nog moet beslissen.

Elke spier heeft een `status`: `alleen-naam`, `concept` of `gecontroleerd`. Een conceptspier krijgt in de app het
label "nog niet gecontroleerd". Alleen Tijn zet een spier op `gecontroleerd`, na zijn eigen controle.

`meshIds` zijn de Z-Anatomy-namen zonder het achtervoegsel `.l`/`.r`; links en rechts lichten daardoor samen op.
Een spier die je in 3D aanklikt maar die nog niet in de data staat, toont alleen zijn naam en "Nog niet uitgewerkt".

## Bron en licentie van het model

Het 3D-model komt uit [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) (bestanden `MuscularSystem100.fbx` en
`SkeletalSystem100.fbx`) en valt onder de licentie
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Het afgeleide bestand
`public/models/lichaam.glb` (gefilterd, vereenvoudigd en gecomprimeerd) valt onder dezelfde licentie. De
bronvermelding staat altijd zichtbaar in de app.
