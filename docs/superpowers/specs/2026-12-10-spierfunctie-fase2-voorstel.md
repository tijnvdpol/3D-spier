# Spierfunctie: voorstel fase 2 (het hele lichaam)

*Datum: 10 december 2026 · Status: **goedgekeurd door Tijn** (set van 45 ongewijzigd; volgorde schouder/rug → been → romp)*

## 1. Waar we staan

Fase 1 is af en staat live op spierfunctie.vercel.app. De vijf armspieren zijn uitgewerkt en gecontroleerd. Het ontwerp zegt over fase 2: alle spieren aanklikbaar met naam, de eerste set van ±40–50 spieren regio voor regio uitwerken, en een manier om diepe spieren te bereiken en spieren op naam te zoeken. Volgens het ontwerp stelt Claude de lijst voor en kiest Tijn. Dat is dit document.

Wat ik in de code en het model vond:

- **Het 3D-model bevat al het hele lichaam:** 245 verschillende onderdelen met het systeem "spier", in 7,4 MB. Er is geen nieuwe modelpijplijn nodig.
- **Ongeveer 14 van die onderdelen zijn geen spier.** Het gaat om pezen, banden en bindweefselplaten: linea alba, tractus iliotibialis, ligamentum inguinale, achillespees, de pees van de extensor digitorum longus, ooglidplaten, enzovoort. Een paar ervan liggen over spieren heen. De tractus iliotibialis ligt over de vastus lateralis en de linea alba ligt tussen de twee rectus abdominis. Ze kunnen dan dezelfde klik onderscheppen die fase 1 al voor fascia's oploste.
- **Eén spier uit de gewenste set ontbreekt in het model: de tensor fasciae latae.** Die laat ik weg uit de set.
- **Niet-uitgewerkte spieren tonen nu hun Engelse Z-Anatomy-naam.** Er is nog geen Latijnse of Nederlandse naam.
- **De 2D-rigs bestaan alleen voor de arm.** Per regio is dat het meeste werk: een nieuwe rig met ankers en geometrietests.

## 2. Voorgestelde set: 45 spieren

De selectie volgt krachttraining: de spieren die je bij de grote oefeningen gebruikt (bankdrukken, roeien, optrekken, squat, deadlift, buikoefeningen). Spieren waarvan de delen iets anders doen krijgen delen, zoals de deltoideus in fase 1. Ze tellen als één spier.

### 2a. Schouder, borst en bovenrug: 12 spieren, plus 3 aanvullingen op de arm

| Spier | Delen | Hoofdfunctie (wordt gecontroleerd bij het uitwerken) | Typische oefening |
|---|---|---|---|
| Pectoralis major | pars clavicularis, pars sternocostalis | arm naar binnen trekken (adductie, horizontale adductie), binnenwaartse rotatie; clavicularis ook arm naar voren heffen | bankdrukken, dips |
| Pectoralis minor | – | schouderblad naar voren en omlaag | dips |
| Serratus anterior | – | schouderblad naar voren (protractie) en opwaarts draaien | push-up plus |
| Latissimus dorsi | – | arm naar beneden en achteren trekken, binnenwaartse rotatie | optrekken, lat pulldown |
| Teres major | – | als latissimus | roeien |
| Supraspinatus | – | arm zijwaarts heffen, samen met de deltoideus | lateral raise |
| Infraspinatus | – | buitenwaartse rotatie | face pull, exorotatie met kabel |
| Teres minor | – | buitenwaartse rotatie | idem |
| Subscapularis | – | binnenwaartse rotatie | endorotatie met kabel |
| Trapezius | pars descendens, transversa, ascendens | schouderblad omhoog / naar achteren / omlaag, en samen opwaarts draaien | shrugs, roeien, Y-raise |
| Rhomboideus major en minor | (als één spier: twee meshes) | schouderblad naar achteren (retractie) | roeien |
| Levator scapulae | – | schouderblad omhoog | shrugs |
| *Arm:* coracobrachialis | – | arm naar voren en naar binnen (helper) | – |
| *Arm:* pronator teres | – | onderarm naar binnen draaien (pronatie) | – |
| *Arm:* supinator | – | onderarm naar buiten draaien, zonder de biceps | – |

De supinator vult het gat dat de inhoudscontrole noemde: bij "onderarm naar buiten draaien" is de lijst "doen ook mee" nu leeg.

### 2b. Heup, bovenbeen en onderbeen: 18 spieren

| Spier | Delen | Hoofdfunctie | Typische oefening |
|---|---|---|---|
| Gluteus maximus | – | heup strekken, buitenwaartse rotatie | hip thrust, squat, deadlift |
| Gluteus medius | – | been zijwaarts heffen (abductie), bekken stabiel houden | side-lying abductie |
| Gluteus minimus | – | als medius | idem |
| Iliopsoas | psoas major, iliacus | heup buigen | hanging leg raise |
| Quadriceps femoris | rectus femoris, vastus lateralis, medialis, intermedius | knie strekken; rectus femoris ook heup buigen | squat, leg extension |
| Biceps femoris | lange kop, korte kop | knie buigen; lange kop ook heup strekken | leg curl, Roemeense deadlift |
| Semitendinosus | – | knie buigen, heup strekken | idem |
| Semimembranosus | – | knie buigen, heup strekken | idem |
| Adductor magnus | – | been naar binnen; achterste deel ook heup strekken | sumo-squat |
| Adductor longus | – | been naar binnen | adductormachine |
| Adductor brevis | – | been naar binnen | idem |
| Pectineus | – | been naar binnen en heup buigen | – |
| Gracilis | – | been naar binnen, knie buigen | – |
| Sartorius | – | heup buigen, naar buiten draaien, knie buigen | – |
| Piriformis | – | buitenwaartse rotatie heup | – |
| Gastrocnemius | mediale kop, laterale kop | voet strekken (plantairflexie), knie buigen (helper) | staande calf raise |
| Soleus | – | voet strekken | zittende calf raise |
| Tibialis anterior | – | voet optrekken (dorsaalflexie) | tib raise |

### 2c. Romp: 7 spieren

| Spier | Delen | Hoofdfunctie | Typische oefening |
|---|---|---|---|
| Rectus abdominis | – | romp buigen | crunch |
| Obliquus externus abdominis | – | romp draaien en zijwaarts buigen | cable woodchop |
| Obliquus internus abdominis | – | idem, naar de andere kant draaiend | idem |
| Transversus abdominis | – | buik intrekken en buikdruk verhogen (bracing) | dead bug, vacuum |
| Erector spinae | iliocostalis, longissimus, spinalis | rug strekken | deadlift, back extension |
| Multifidus | – | wervels per stuk stabiliseren en strekken | bird dog |
| Quadratus lumborum | – | romp zijwaarts buigen | suitcase carry |

**Totaal:** 5 (fase 1) + 15 + 18 + 7 = **45 spieren**.

**Bewust weggelaten**, voor fase 3: pols- en vingerspieren (grip), nek (sternocleidomastoideus, scaleni), fibularis (voet naar buiten draaien heeft een eigen rig nodig), tibialis posterior, diafragma, gezicht en bekkenbodem. Ze blijven wel aanklikbaar met hun naam.

## 3. Bewegingen en rigs

Er komen 25 nieuwe bewegingen, samen 31. Er komen 8 nieuwe rigs, samen 12. Een rig is één aanzicht. Een rig met een `as`-prop, zoals `ArmZijRig` nu, toont daarbij meerdere gewrichten.

| Rig (nieuw tenzij vermeld) | Aanzicht | Bewegingen |
|---|---|---|
| `onderarm-rotatie` (bestaat) | vanaf de hand | **onderarm-pronatie** [160 → 0] |
| `arm-voor-schouder` (bestaat) | vooraanzicht | **schouder-adductie** [150 → 0] |
| `schouder-boven` | bovenaanzicht, elleboog 90° | schouder-exorotatie, schouder-endorotatie, horizontale adductie, horizontale abductie |
| `schouderblad-achter` | achteraanzicht romp met schouderblad | elevatie, depressie, retractie, protractie, opwaartse rotatie |
| `been-zij` (`as`: heup, knie, enkel) | zijaanzicht | heup-flexie, heup-extensie, knie-flexie, knie-extensie, plantairflexie, dorsaalflexie |
| `been-voor` | vooraanzicht | heup-abductie, heup-adductie |
| `heup-boven` | bovenaanzicht bekken en dijbeen | heup-exorotatie |
| `romp-zij` | zijaanzicht | romp-flexie, romp-extensie |
| `romp-voor` | vooraanzicht | romp-lateroflexie |
| `romp-doorsnede` (`as`: rotatie, intrekken) | horizontale doorsnede van de buik | romp-rotatie, buik intrekken |

De twee schouderrigs hergebruiken de geometrie en ankers van de arm (`armZij`, `armVoor`). Daarom is 2a het goedkoopst. De `been-zij`-rig volgt hetzelfde patroon als `ArmZijRig`, met drie segmenten in plaats van twee. Zoals in fase 1 leggen geometrietests per spier de richting vast: de spier wordt korter bij zijn eigen beweging.

## 4. Basiswerk voor het hele lichaam

Dit gaat vóór de eerste regio, omdat elke regio erop bouwt.

1. **Klikken opschonen.** De pijplijn geeft de ±14 niet-spieren een eigen systeem `"overig"`. Ze worden getekend als bot (licht en niet te selecteren), zodat ze geen klik meer onderscheppen. Een test in `model.test.ts` controleert dat de tractus iliotibialis en de linea alba niet als spier gelden.
2. **Namen voor alle ±231 spieren.** Elke spier krijgt een record met status `alleen-naam`: de Latijnse naam (Terminologia Anatomica) en de Engelse naam als zoekterm. Een Nederlandse naam krijgen alleen de 45 uitgewerkte spieren. Een fout Nederlands woord voor een kleine gezichtsspier kost veel en levert weinig op. Het paneel toont dan "Musculus temporalis · nog niet uitgewerkt" in plaats van "Temporalis muscle".
3. **Zoeken op naam.** Een zoekveld boven de lijst zoekt in de Latijnse, Nederlandse en Engelse naam, en in sportschoolnamen per spier (`bijnamen`: "lats", "quads", "hamstrings", "bilspier", "kuit"). Kiezen werkt als een klik.
4. **Diepe spieren bereiken: doorzichtig maken.** In het paneel van een geselecteerde spier staat een knop "Maak doorzichtig". De spier wordt dan bijna onzichtbaar en vangt geen klikken meer, zodat je de laag eronder kunt aanklikken. Een knop "Alles zichtbaar" zet alles terug. Dit werkt voor elke spier zonder dat we lagen hoeven in te vullen. *Mijn keuze in plaats van een laagknop: een laagknop heeft per spier een betrouwbare dieptelaag nodig, en die heeft het model niet.*
5. **Camera naar de spier.** Kies je een spier in de lijst of via zoeken, dan draait de camera vloeiend naar die spier. Bij het been zie je anders niets, want de camera begint bij de rechterarm.
6. **Spierlijst per regio.** De lijst wordt een inklapbare lijst per regio (arm, schouder, romp, heup, bovenbeen, onderbeen) met alleen de uitgewerkte spieren. `Regio` krijgt die zes waarden. De data wordt verdeeld over `spieren/arm.ts`, `schouder.ts`, `romp.ts` en `been.ts`.

Op de beamer moet alles blijven passen op 1280×720 zonder dat de pagina scrolt. Daarom moet de lijst klein blijven: één regio tegelijk open.

## 5. Inhoud: dezelfde werkwijze als fase 1

- Claude schrijft per spier een concept en controleert oorsprong, aanhechting en rollen tegen minstens twee bronnen (Kenhub + StatPearls of TeachMeAnatomy).
- Per regio volgt daarna een losse inhoudscontrole, zoals `2026-12-10-inhoudscontrole-armspieren.md`. Daarbij komt er speciale aandacht voor leerboekregels die EMG-onderzoek tegenspreekt, zoals bij de supraspinatus. Kandidaten zijn de rol van de gluteus maximus bij de squat en de "inner/outer abs"-claims bij de transversus.
- Na verwerking zet Tijn de spieren op `gecontroleerd`.

## 6. Volgorde: drie stukken die elk te laten zien zijn

Elk stuk is af en live. Zo heeft elke grow & show (elke twee weken) iets nieuws.

| Stuk | Inhoud | Waarom in deze plek |
|---|---|---|
| **2a** | basiswerk (§4) + schouder, borst en bovenrug + 3 armspieren | hergebruikt de armrigs, dus het snelst iets nieuws; het basiswerk maakt meteen het hele lichaam "levend" (namen, zoeken) |
| **2b** | heup, bovenbeen, onderbeen | grootste groep en de meeste nieuwe rigs; profiteert van de camera- en doorzichtigheidsfuncties uit 2a |
| **2c** | romp | de lastigste rigs (doorsnede, rotatie); als laatste, zodat we weten wat werkt |

De afsluiter van het demoscript ("Volgende stap: het been en de romp") wordt bij 2a aangepast naar "de schouder en de rug, daarna het been".

## 7. Besluiten van Tijn (10 december 2026)

1. **De lijst:** de set van 45 blijft zoals voorgesteld. Grip, nek en fibularis gaan naar fase 3.
2. **De volgorde:** schouder/rug eerst (2a), dan been (2b), dan romp (2c).

Volgende stap: 2a uitwerken tot een implementatieplan in dezelfde vorm als het plan voor fase 1.
