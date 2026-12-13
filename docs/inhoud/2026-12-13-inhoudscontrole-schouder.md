# Inhoudscontrole schouder en arm (fase 2a)

Datum: 13 december 2026
Gecontroleerd: `src/data/spieren/schouder.ts` (12 spieren, `concept`), `src/data/spieren/arm.ts` (coracobrachialis, pronator teres, supinator en de nieuwe rollen bij de fase-1-spieren) en `src/data/bewegingen.ts`.
Werkwijze: elke bewering vergeleken met Kenhub, TeachMeAnatomy (TMA), de UW Muscle Atlas, Wikipedia (en/nl) en EMG- en biomechanisch onderzoek (PubMed-abstracts). Alle geciteerde pagina's zijn tijdens deze controle opgehaald. De PubMed-website gaf een browsercontrole. Daarom zijn de abstracts opgehaald via de officiële NCBI E-utilities (`efetch`), met hetzelfde PMID als de genoemde PubMed-URL. StatPearls- en PMC-volteksten toonden een captcha en zijn niet gebruikt. Waar ik op eigen kennis leun, staat dat erbij.

## Samenvatting

De nieuwe inhoud is in grote lijnen goed. Oorsprong en aanhechting kloppen bij alle 15 spieren met de UW Muscle Atlas, TMA en Kenhub, en de meeste rollen zijn verdedigbaar. Alle nieuwe bronlinks werken. De belangrijkste problemen zitten waar de app een leerboekregel overneemt die EMG-onderzoek nuanceert. Bij de supraspinatus staat "vooral aan het begin van de beweging", maar EMG laat zien dat hij door de hele abductie meewerkt en ongeveer evenveel kracht levert als de deltoideus. Dat botst ook met de (gecontroleerde) voorwaarde bij de deltoideus. Bij de teres major is de verdeling hoofdbeweger/helper omgekeerd aan wat het biomechanisch onderzoek laat zien. De voorwaarde bij de supinator ("het sterkst met gestrekte elleboog") is feitelijk onjuist geformuleerd. De Nederlandse namen voor pronator teres en supinator heb ik in geen enkele bron teruggevonden. Infraspinatus en teres minor verwijzen naar een oefeningenpagina (Wikipedia "Fly (exercise)") in plaats van een pagina over de spier. In totaal **28 bevindingen: 2 fout, 12 onnauwkeurig, 14 suggestie**. Zeven punten vragen een keuze van Tijn (laatste sectie).

---

## Schouder, borst en bovenrug

### Pectoralis major (grote borstspier)

In orde: Latijnse en Nederlandse naam (nl.wikipedia: "musculus pectoralis major of grote borstspier", https://nl.wikipedia.org/wiki/Musculus_pectoralis_major). Oorsprong en aanhechting kloppen met TMA en UW (https://teachmeanatomy.info/upper-limb/muscles/pectoral-region/, https://rad.uw.edu/muscle-atlas/pectoralis-major). De rollen van de pars sternocostalis kloppen. Horizontale adductie als hoofdbeweger voor beide delen klopt. Uitleg, oefeningen en bronnen zijn in orde.

1. **Anteflexie als hoofdbeweger zonder voorwaarde (pars clavicularis).** *Onnauwkeurig.*
   - Data: `{ beweging: "schouder-anteflexie", rol: "hoofdbeweger" }`, zonder voorwaarde. De animatie loopt tot 150°.
   - Bronnen: Kenhub noemt het voorste deel van de deltoideus en de pars clavicularis samen "the prime flexors" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). Volgens Ackland et al. 2008 is de pars clavicularis een van de effectiefste flexoren (https://pubmed.ncbi.nlm.nih.gov/18691376/). EMG laat zien dat zijn activiteit boven schouderhoogte sterk daalt: "pectoralis major declined sharply (… from 68.9 ± 24.2% at 90° to 19.8 ± 5.6% at 160°)", terwijl de voorste deltoideus gelijk blijft (Aronis et al. 2025, https://pubmed.ncbi.nlm.nih.gov/41562738/). Hoofdbeweger is dus terecht, maar niet over het hele bereik.
   - Voorstel: voeg toe `voorwaarde: "vooral tot ongeveer schouderhoogte; daarboven neemt zijn aandeel sterk af"`.

### Latissimus dorsi (brede rugspier)

In orde: naam (nl.wikipedia: "brede rugspier"), oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/latissimus-dorsi; Kenhub noemt ook de onderpunt van het schouderblad, https://www.kenhub.com/en/library/anatomy/latissimus-dorsi-muscle). Retroflexie en adductie als hoofdbeweger kloppen, en endorotatie als helper ook. Uitleg, oefeningen en bronnen zijn in orde. Retroflexie voorbij de romp is voor de latissimus verdedigbaar: de spottende nl-naam "aarskrabber" (nl.wikipedia) beschrijft precies die beweging. Geen bevindingen.

### Trapezius (monnikskapspier)

In orde: naam (nl.wikipedia: "monnikskapspier"). Oorsprong en aanhechting per deel kloppen met UW en Kenhub (https://rad.uw.edu/muscle-atlas/trapezius, https://www.kenhub.com/en/library/anatomy/trapezius-muscle). De rollen per deel kloppen met UW: "superior and inferior fibers act together in superior rotation of scapula". De oefeningen sluiten aan bij EMG: shrug voor het bovenste deel, horizontale extensie met exorotatie voor het middelste deel en overhead arm raise in buiklig voor het onderste deel (Ekstrom et al. 2003, https://pubmed.ncbi.nlm.nih.gov/12774999/). Ook de krachtkoppel met de serratus voor opwaartse rotatie klopt (zelfde bron: "the only upward rotators of the scapula"; Wikipedia: "work in tandem with serratus anterior", https://en.wikipedia.org/wiki/Trapezius_muscle).

2. **Richting en werking van de bovenste vezels.** *Suggestie.*
   - Data (uitleg): "de bovenste lopen schuin omlaag … Elk deel trekt het schouderblad dus naar zijn eigen kant: omhoog, …"
   - Bron: in dissectieonderzoek liepen de bovenste vezels "downwards but mainly transversely to insert into the clavicle". Ook: "the essentially transverse orientation of the upper and middle fibres of trapezius precludes any action as elevators of the scapula as commonly depicted. Rather … raise the scapula by rotating the clavicle about the sternoclavicular joint" (Johnson et al. 1994, https://pubmed.ncbi.nlm.nih.gov/23916077/). Elevatie als hoofdbeweger blijft terecht: de shrug geeft de hoogste EMG van het bovenste deel (Ekstrom 2003). Alleen het mechanisme is anders dan de uitleg suggereert.
   - Voorstel voor de tweede zin: "Zijn vezels komen uit drie richtingen: de bovenste lopen vanaf de nek vooral dwars naar het sleutelbeen, de middelste horizontaal naar het schouderdak en de onderste schuin omhoog naar de schouderbladkam." Pas de derde zin aan tot: "Het bovenste deel trekt zo via het sleutelbeen de schouder omhoog, het middelste deel trekt het schouderblad naar de wervelkolom en het onderste deel trekt het omlaag."

### Serratus anterior (voorste zaagspier)

In orde: oorsprong (ribben 1–8/9) en aanhechting kloppen met Kenhub, UW en TMA (https://www.kenhub.com/en/library/anatomy/serratus-anterior-muscle). Protractie en opwaartse rotatie als hoofdbeweger staan ook zo in TMA: "Rotates the scapula upwards … It also protracts the scapula". Uitleg is in orde. De oefeningen worden door EMG gesteund. Push-up plus geeft de hoogste serratus-activiteit (Ludewig et al. 2004, https://pubmed.ncbi.nlm.nih.gov/14977678/). De wall slide activeert de serratus even sterk als push-up plus en scaption (Hardwick et al. 2006, https://pubmed.ncbi.nlm.nih.gov/17193867/).

3. **Nederlandse naam.** *Suggestie.*
   - Data: `nederlands: "voorste zaagspier"`.
   - Bronnen: de nl.wikipedia-lijst van spieren geeft "voorste getande spier" (https://nl.wikipedia.org/wiki/Lijst_van_spieren_van_de_mens). Het infobox-veld "Nederlands" op de spierpagina geeft "grote voorste zaagspier", met Van Dale (2005) als bron (https://nl.wikipedia.org/wiki/Musculus_serratus_anterior). "Voorste zaagspier" is dus een ingekorte vorm en niet letterlijk bronvast.
   - Voorstel: `nederlands: "grote voorste zaagspier"` (Van Dale), of de huidige naam bewust houden. Zie Beslissingen.

### Teres major (grote ronde spier)

In orde: naam (nl.wikipedia, Pinkhof 2012: "grote ronde spier"), aanhechting, de uitleg dat hij geen deel is van de rotatorenmanchet (https://en.wikipedia.org/wiki/Teres_major_muscle) en de oefeningen.

4. **Oorsprong onvolledig.** *Suggestie.*
   - Data: "Achterkant van de onderpunt (angulus inferior) van het schouderblad."
   - Bron: Kenhub: "originates from the posterior surface of the inferior angle of scapula, as well as from the lower part of the lateral border of the scapula" (https://www.kenhub.com/en/library/anatomy/teres-major-muscle).
   - Voorstel: "Achterkant van de onderpunt (angulus inferior) en het onderste deel van de buitenrand van het schouderblad."

5. **Adductie alleen als helper.** *Onnauwkeurig.*
   - Data: `{ beweging: "schouder-adductie", rol: "helper" }`.
   - Bronnen: "the most effective adductors were the teres major, middle and inferior latissimus dorsi … and middle and inferior pectoralis major" (Ackland 2008, https://pubmed.ncbi.nlm.nih.gov/18691376/). Kenhub zegt over pectoralis major, latissimus dorsi en teres major: "they are powerful adductors" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). UW noemt als eerste actie "Adducts" (https://rad.uw.edu/muscle-atlas/teres-major).
   - Voorstel: `{ beweging: "schouder-adductie", rol: "hoofdbeweger" }`.

6. **Endorotatie als hoofdbeweger, terwijl pectoralis major en latissimus helper zijn.** *Suggestie (zie Beslissingen).*
   - Data: teres major is hoofdbeweger bij `schouder-endorotatie`; pectoralis major (beide delen), latissimus en voorste deltoideus zijn helper.
   - Bronnen: Kenhub steunt de data: "Internal rotation is primarily performed by the subscapularis and teres major" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). Momentarmonderzoek noemt de teres major juist niet: "Subscapularis and possibly pectoralis major are the most effective internal rotators" (Kuechle et al. 2000, https://pubmed.ncbi.nlm.nih.gov/10758292/).
   - Voorstel: teres major bij endorotatie naar `helper`, zodat de subscapularis de enige hoofdbeweger is. Wil Tijn de leerboekindeling houden, laat de rol dan staan.

7. **Retroflexie als helper, terwijl de beweging in de app alleen achter de romp langs gaat.** *Onnauwkeurig.*
   - Data: `{ beweging: "schouder-retroflexie", rol: "helper" }`. Bewegingen.ts: `bereik: [0, -50]`, dus van naast de romp tot 50° naar achteren.
   - Bronnen: Wikipedia: de teres major "assists the latissimus dorsi in drawing the previously raised humerus downwards and backwards (extension, but not hyperextension)" (https://en.wikipedia.org/wiki/Teres_major_muscle). Kenhub over latissimus, teres major, sternocostale pectoralis major en lange tricepskop: "these muscles have a stronger action when acting to extend the flexed arm" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint).
   - Voorstel: `voorwaarde: "vooral vanuit een naar voren geheven arm terug naar de romp, nauwelijks verder naar achteren"`. Een alternatief is het bereik van de beweging aanpassen (zie Beslissingen).

### Infraspinatus (onderdoornspier)

In orde: naam (nl.wikipedia: "onderdoornspier"), oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/infraspinatus) en exorotatie als hoofdbeweger: "The infraspinatus is the main external rotator of the shoulder" (https://en.wikipedia.org/wiki/Infraspinatus_muscle). Volgens momentarmonderzoek is hij "potentially the most powerful external rotator" (Kuechle 2000). Horizontale abductie als helper klopt ook: "they also assist in carrying the arm backward" (Wikipedia, idem). De oefeningen kloppen: zijliggende exorotatie geeft de hoogste infraspinatus-EMG (62% MVIC; Reinold et al. 2004, https://pubmed.ncbi.nlm.nih.gov/15296366/).

8. **Bron gaat niet over deze spier.** *Onnauwkeurig.*
   - Data: `"https://en.wikipedia.org/wiki/Fly_(exercise)"`.
   - Bron: de pagina gaat over de oefening. Infraspinatus en teres minor komen er alleen terloops in voor ("assisted in this transverse extension by the lateral rotators of the rotator cuff", https://en.wikipedia.org/wiki/Fly_(exercise)). Dat voldoet niet aan de eis "pagina over deze spier".
   - Voorstel: vervang door `"https://en.wikipedia.org/wiki/Infraspinatus_muscle"` (gecontroleerd, werkt), eventueel aangevuld met `"https://pubmed.ncbi.nlm.nih.gov/15296366/"` voor de oefeningen.

### Teres minor (kleine ronde spier)

In orde: naam (nl.wikipedia, Pinkhof 2012: "kleine ronde spier"), oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/teres-minor), horizontale abductie als helper en de oefeningen (zijliggende exorotatie 67% MVIC, Reinold 2004).

9. **Bron gaat niet over deze spier.** *Onnauwkeurig.*
   - Data: `"https://en.wikipedia.org/wiki/Fly_(exercise)"`.
   - Voorstel: vervang door `"https://en.wikipedia.org/wiki/Teres_minor_muscle"` (gecontroleerd, werkt).

10. **Exorotatie als hoofdbeweger.** *Suggestie (zie Beslissingen).*
    - Data: `{ beweging: "schouder-exorotatie", rol: "hoofdbeweger" }`, met in de uitleg: "Hij doet daarom hetzelfde".
    - Bronnen: Kenhub noemt beide spieren "the main lateral rotators" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). In kadaveronderzoek levert de teres minor echter 10% van het manchetmoment en de infraspinatus 22% (Keating et al. 1993, https://pubmed.ncbi.nlm.nih.gov/8421011/). In momentarmonderzoek staat hij tussen de infraspinatus en de achterste deltoideus ("infraspinatus is potentially the most powerful external rotator, followed by teres minor and posterior deltoid", Kuechle 2000). De achterste deltoideus is in de app helper.
    - Voorstel: `rol: "helper"`. Uitleg dan: "Hij helpt de onderdoornspier daarom bij het naar buiten draaien van de arm, en bij het naar achteren brengen van een zijwaarts geheven arm."

### Pectoralis minor (kleine borstspier)

In orde: naam, oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/pectoralis-minor). Depressie en protractie als helper worden gesteund: UW geeft "drawing it inferiorly and anteriorly against thoracic wall". Kenhub zegt "Together with the serratus anterior it acts in protraction" en dat depressie bij extra kracht "is aided by the pectoralis minor" (https://www.kenhub.com/en/library/anatomy/pectoralis-minor-muscle). De oefeningen zijn verdedigbaar, al heb ik er geen EMG-onderzoek bij gevonden. Opvallend: bij armheffen in het schouderbladvlak was de pectoralis minor het actiefst bij de towel wall slide (Castelein et al. 2016, https://pubmed.ncbi.nlm.nih.gov/26868896/).

11. **Uitleg mist het kantelen en neerwaarts draaien.** *Suggestie.*
    - Data (uitleg): "Daardoor trekt hij het schouderblad naar voren en omlaag, tegen de borstkas aan."
    - Bronnen: Kenhub: "It also rotates the glenoid cavity inferiorly". Wikipedia: "depresses the point of the shoulder … throwing its inferior angle posteriorly" (https://en.wikipedia.org/wiki/Pectoralis_minor).
    - Voorstel: "Daardoor trekt hij de voorkant van het schouderblad naar voren en omlaag: het schouderblad kantelt naar voren en de kom draait iets naar beneden."

### Supraspinatus (bovendoornspier)

In orde: naam (nl.wikipedia: "bovendoornspier"), oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/supraspinatus), de stabiliserende functie in de uitleg en de oefeningen.

12. **"Vooral aan het begin van de beweging".** *Onnauwkeurig.*
    - Data: `voorwaarde: "vooral aan het begin van de beweging, samen met de deltoideus"`. Uitleg: "Daardoor heft hij de arm zijwaarts, vooral aan het begin van de beweging en samen met de deltaspier."
    - Bronnen:
      - Volgens leerboeken start hij de beweging: TMA "performs the first 0-15° of abduction" (https://teachmeanatomy.info/upper-limb/muscles/shoulder/intrinsic/), UW "Initiates and assists deltoid" (https://rad.uw.edu/muscle-atlas/supraspinatus).
      - Reed et al. 2013 vonden: "Supraspinatus is recruited prior to movement … but not earlier than many other shoulder muscles, including … deltoid … The common statement that supraspinatus initiates abduction is therefore, misleading" (https://pubmed.ncbi.nlm.nih.gov/23265661/). Wickham et al. 2010 vonden hem wel als eerste actief, maar noemen supraspinatus en middelste deltoideus samen "the prime movers" over 0–166° (https://pubmed.ncbi.nlm.nih.gov/19625195/).
      - Zijn activiteit stijgt met de belasting, net als die van de deltoideus (Reed et al. 2016, https://pubmed.ncbi.nlm.nih.gov/26614421/). Uit zenuwblokkades bleek: "the supraspinatus and deltoid muscles are equally responsible for producing torque" (Howell et al. 1986, https://pubmed.ncbi.nlm.nih.gov/3949834/).
      - Geen van deze studies steunt "vooral aan het begin". Bovendien botst het met de gecontroleerde voorwaarde bij de middelste deltoideus ("samen met de supraspinatus …, vanaf het begin van de beweging").
    - Voorstel voorwaarde: `"vanaf het begin en door de hele beweging, samen met de deltoideus"`. Voorstel uitleg: "Daardoor heft hij samen met de deltaspier de arm zijwaarts, vanaf het begin van de beweging tot boven schouderhoogte."

13. **Helper in plaats van hoofdbeweger.** *Onnauwkeurig (zie Beslissingen).*
    - Data: `rol: "helper"`.
    - Bronnen: Kenhub: "The prime abductors of the arm are the supraspinatus and deltoid muscles" (https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). Howell 1986 en Wickham 2010 (zie 12) komen op hetzelfde uit. Voor "helper" pleiten de Kenhub-spierpagina ("assists the deltoid muscle", https://www.kenhub.com/en/library/anatomy/supraspinatus-muscle) en Wikipedia ("Beyond 15 degrees, the deltoid muscle … becomes the main propagator", https://en.wikipedia.org/wiki/Supraspinatus_muscle).
    - Voorstel: `rol: "hoofdbeweger"`, met de voorwaarde uit 12.

### Rhomboidei (ruitvormige spieren)

In orde: naam (nl.wikipedia: "grote ruitvormige spier"), oorsprong (C7–T1 en T2–T5) en aanhechting (https://rad.uw.edu/muscle-atlas/rhomboid-major-and-minor) en retractie als hoofdbeweger. Elevatie als helper is verdedigbaar. Kenhub: "Draws scapula superomedially" (https://www.kenhub.com/en/library/anatomy/rhomboid-muscles). Wikipedia: "The rhomboids work collectively with the levator scapulae muscles to elevate the medial border of the scapula" (https://en.wikipedia.org/wiki/Rhomboid_major_muscle). UW noemt geen elevatie. De oefeningen zijn in orde.

14. **Neerwaartse rotatie ontbreekt in de uitleg.** *Suggestie.*
    - Data (uitleg): "Daardoor trekken ze het schouderblad naar de wervelkolom toe en een beetje omhoog."
    - Bronnen: UW "rotate it to depress glenoid cavity". Kenhub "Rotates glenoid cavity inferiorly". Volgens Wikipedia zijn ze de tegenspelers van "the serratus anterior and lower fibers of the trapezius".
    - Voorstel: voeg toe: "Ook draaien ze het schouderblad iets neerwaarts, tegen de opwaartse draaiers (monnikskapspier en voorste zaagspier) in." In de app is er geen beweging voor neerwaartse rotatie, dus een rol hoeft er niet bij.

### Levator scapulae (schouderbladheffer)

In orde: alles. De oorsprong C1–C4 en de aanhechting kloppen (https://rad.uw.edu/muscle-atlas/levator-scapulae). Elevatie als hoofdbeweger klopt (Kenhub: "the main function of this muscle is to elevate the scapula", https://www.kenhub.com/en/library/anatomy/levator-scapulae-muscle), net als de nekfunctie, de oefeningen en de bronnen. Nl.wikipedia geeft "oplichter van het schouderblad" (Reys 1978). "Schouderbladheffer" is een gangbare en begrijpelijke variant. Geen bevindingen.

### Subscapularis (onderschouderbladspier)

In orde: alles. Oorsprong en aanhechting kloppen (https://rad.uw.edu/muscle-atlas/subscapularis), net als endorotatie als hoofdbeweger (Kuechle 2000: "the subscapularis had the largest moment arm in internal rotation"). Ook "de grootste spier van de rotatorenmanchet" klopt: "Subscapularis was the most powerful muscle and contributed 53% of the cuff moment" (Keating 1993). Oefeningen en bronnen zijn in orde. Geen bevindingen.

---

## Arm

### Coracobrachialis (ravenbek-armspier)

In orde: naam. Nl.wikipedia: "De musculus coracobrachialis of de ravenbek-armspier", met bron (https://nl.wikipedia.org/wiki/Musculus_coracobrachialis). De naam is dus bronvast, en het eerdere twijfelpunt vervalt. Oorsprong en aanhechting kloppen (https://rad.uw.edu/muscle-atlas/coracobrachialis: "Middle third of medial surface of humerus"). Anteflexie en adductie als helper kloppen ("a weak flexor and adductor", https://en.wikipedia.org/wiki/Coracobrachialis_muscle). Horizontale adductie als helper wordt door het eerste EMG-onderzoek van deze spier gesteund: horizontale adductie is "a CB-dominant test" (Rabin et al. 2026, https://pubmed.ncbi.nlm.nih.gov/41743813/).

15. **Bankdrukken als oefening.** *Suggestie.*
    - Data: `"Bankdrukken"`.
    - Bron: geen EMG-onderzoek van de coracobrachialis bij bankdrukken gevonden. Het enige EMG-onderzoek (Rabin 2026) gebruikt geïsoleerde horizontale adductie. Bij bankdrukken doet vooral de borstspier het werk (Wikipedia, https://en.wikipedia.org/wiki/Pectoralis_major_muscle: "barbell bench press … induce high activation of the pectoralis major"). Biomechanisch is het verdedigbaar, maar het is geen oefening die deze spier gericht traint.
    - Voorstel: schrappen, of herschrijven tot `"Bankdrukken (doet mee; de borstspier en triceps doen het meeste werk)"`.

16. **"Of naar achteren" in de uitleg.** *Suggestie.*
    - Data: "… en houdt de arm in de baan als die zijwaarts of naar achteren is gebracht."
    - Bron: Wikipedia: "It additionally also resists deviation of the arm from the frontal plane during abduction" (https://en.wikipedia.org/wiki/Coracobrachialis_muscle). Over naar achteren brengen geen bron gevonden.
    - Voorstel: "… en houdt de arm in de baan als je hem zijwaarts heft."

### Pronator teres

In orde: oorsprong (twee koppen) en aanhechting (https://rad.uw.edu/muscle-atlas/pronator-teres, https://teachmeanatomy.info/upper-limb/muscles/anterior-forearm/). Pronatie als hoofdbeweger en elleboogflexie als helper kloppen (UW: "Pronates and flexes forearm"; Kenhub: "it also contributes to the flexion", https://www.kenhub.com/en/library/anatomy/pronator-teres-muscle). De eerste twee oefeningen en de bronnen zijn in orde.

17. **Nederlandse naam "ronde binnenwaartse draaier".** *Onnauwkeurig.*
    - Data: `nederlands: "ronde binnenwaartse draaier"`.
    - Bron: nl.wikipedia geeft geen Nederlandse naam. De lead zegt alleen "De musculus pronator teres is een spier … die zorgt voor het naar binnen draaien (pronatie)" (https://nl.wikipedia.org/wiki/Musculus_pronator_teres). De lijst van spieren geeft er ook geen (https://nl.wikipedia.org/wiki/Lijst_van_spieren_van_de_mens). De naam lijkt een vertaling die in geen bron staat, terwijl de app hem als Nederlandse naam toont.
    - Voorstel: zie Beslissingen. Bijvoorbeeld `nederlands: "ronde pronator (draait de onderarm naar binnen)"`, of de Latijnse naam herhalen met een omschrijving.

18. **"Reverse curl" als oefening.** *Onnauwkeurig.*
    - Data: `"Reverse curl (handpalm omlaag)"`.
    - Bron: bij een reverse curl blijft de onderarm in pronatie staan, er wordt niet geproneerd. De pronator teres doet hooguit mee als zwakke elleboogbuiger. Volgens de eigen data is de reverse curl een oefening voor brachialis en brachioradialis (arm.ts). Geen EMG-bron gevonden die de reverse curl voor de pronator teres steunt.
    - Voorstel: schrappen, of vervangen door `"Pronatie met een elastiek, elleboog 90° gebogen tegen de zij"`.

19. **Rol van de pronator quadratus.** *Suggestie (zie Beslissingen).*
    - Data (uitleg): "Diep bij de pols helpt de m. pronator quadratus …"
    - Bronnen spreken elkaar tegen. Tuttle et al. 1992 (EMG bij mensapen) schrijven: "Primacy of the pronator quadratus muscle over the pronator teres muscle during pronation is less clear in the African apes than in humans". Daar volgt uit dat bij de mens de pronator quadratus de belangrijkste is (https://pubmed.ncbi.nlm.nih.gov/1543246/). Wikipedia zegt het omgekeerde: "the pronator teres does the major role in that action" (https://en.wikipedia.org/wiki/Pronator_quadratus_muscle). Eigen kennis, niet opgehaald: volgens het klassieke EMG-werk van Basmajian is de quadratus altijd actief en komt de teres erbij bij snelheid of weerstand.
    - Voorstel: "Diep bij de pols ligt de m. pronator quadratus, een kleine vierkante spier die hier niet apart is uitgewerkt. Die werkt bij elke draaibeweging mee; volgens EMG-onderzoek is hij bij rustig draaien zelfs de belangrijkste."

### Supinator

In orde: oorsprong en aanhechting (https://rad.uw.edu/muscle-atlas/supinator, https://www.kenhub.com/en/library/anatomy/supinator-muscle). Hoofdbeweger bij supinatie klopt (Kenhub: "the supinator muscle suffices on its own, and is the prime mover"; Tuttle 1992: "as in Homo sapiens, the supinator muscle is the prime supinator, with the biceps brachii muscle serving to augment speed or force"). Oefeningen en bronnen zijn in orde. Dat supinator en biceps allebei hoofdbeweger zijn, met verschillende voorwaarden, is goed verdedigbaar.

20. **Nederlandse naam "buitenwaartse draaier".** *Onnauwkeurig.*
    - Data: `nederlands: "buitenwaartse draaier"`.
    - Bron: nl.wikipedia en de lijst van spieren geven geen Nederlandse naam (https://nl.wikipedia.org/wiki/Musculus_supinator). Ook deze naam is niet bronvast. Hij is ook dubbelzinnig: de infraspinatus is ook een "buitenwaartse draaier", maar dan van de arm.
    - Voorstel: zie Beslissingen. Bijvoorbeeld `nederlands: "supinator (draait de onderarm naar buiten)"`.

21. **Voorwaarde "het sterkst met gestrekte elleboog".** *Fout.*
    - Data: `voorwaarde: "het sterkst met gestrekte elleboog of bij langzaam draaien zonder weerstand"`.
    - Bron: "biceps brachii cannot act as a supinator when the forearm is fully extended, so the most powerful supination occurs when the elbow joint is flexed to 90 degrees" (Kenhub, https://www.kenhub.com/en/library/anatomy/supinator-muscle). Wikipedia: de supinator "is able to do this in all positions of elbow flexion and extension … the most active muscle … during unresisted supination" (https://en.wikipedia.org/wiki/Supinator_muscle). Met gestrekte elleboog is de supinator relatief het belangrijkst, maar niet "het sterkst". Een student leest nu dat supinatie met gestrekte elleboog het krachtigst is, en dat is onjuist.
    - Voorstel: `voorwaarde: "werkt in elke stand van de elleboog; bij langzaam draaien zonder weerstand en met gestrekte elleboog doet hij het vrijwel alleen"`.

22. **"Neemt de biceps het meeste werk over".** *Onnauwkeurig.*
    - Data (uitleg): "bij snel of zwaar draaien met gebogen elleboog neemt de biceps het meeste werk over."
    - Bronnen: Kenhub: de supinator "is assisted by the biceps brachii". Tuttle 1992: de biceps dient "to augment speed or force". Wikipedia: "biceps becomes increasingly active with heavy loading". Geen bron zegt dat de biceps het meeste werk overneemt.
    - Voorstel: "… bij snel of zwaar draaien met gebogen elleboog werkt de biceps krachtig mee."

### Deltoideus: de vier nieuwe rollen

In orde: alle vier de nieuwe rollen zijn met bronnen te onderbouwen.
- Voorste deel, endorotatie als helper: TMA "Anterior fibres – flexion and medial rotation" (https://teachmeanatomy.info/upper-limb/muscles/shoulder/intrinsic/). Wikipedia: "The anterior deltoid also works in tandem with the subscapularis, pecs and lats to internally (medially) rotate the humerus" (https://en.wikipedia.org/wiki/Deltoid_muscle).
- Voorste deel, horizontale adductie als helper: bij de fly wordt de borstspier "assisted in this by the anterior (front) head of the deltoideus in transverse flexion" (https://en.wikipedia.org/wiki/Fly_(exercise)).
- Achterste deel, exorotatie als helper: TMA "Posterior fibres – extension and lateral rotation". Kuechle 2000: "followed by teres minor and posterior deltoid".
- Achterste deel, horizontale abductie als hoofdbeweger: de reverse fly "works the posterior deltoid" (Fly-pagina). In prone horizontale abductie meet de achterste deltoideus 88% MVIC (Reinold 2004).

23. **Uitleg noemt de nieuwe rollen niet.** *Suggestie.*
    - Data (uitleg, gecontroleerd): "Elk deel trekt de arm naar zijn eigen oorsprong toe: het voorste deel naar voren, het middelste deel zijwaarts omhoog en het achterste deel naar achteren."
    - Voorstel: voeg toe: "Het voorste deel helpt ook de arm naar binnen te draaien en voor de borst langs te brengen; het achterste deel helpt de arm naar buiten te draaien en brengt een geheven arm horizontaal naar achteren."

24. **Middelste deel bij horizontale abductie.** *Suggestie.*
    - Bronnen: Wikipedia: "The intermediate fibers … perform shoulder transverse abduction when the shoulder is externally rotated" (https://en.wikipedia.org/wiki/Deltoid_muscle). Bij de reverse fly: "If the shoulder is externally rotated … it will be assisted in this transverse abduction by the middle deltoid head" (Fly-pagina).
    - Voorstel (optioneel): bij `middelste` toevoegen `{ beweging: "schouder-horizontale-abductie", rol: "helper", voorwaarde: "vooral met de arm naar buiten gedraaid" }`.

### Biceps brachii: samenhang met de nieuwe supinator

25. **"Krijgt hij hulp van de m. supinator".** *Onnauwkeurig.*
    - Data (uitleg, gecontroleerd): "Bij het naar buiten draaien krijgt hij hulp van de m. supinator, een kleine diepe spier in de onderarm."
    - Bron: de supinator is nu zelf hoofdbeweger, en volgens Kenhub en Tuttle 1992 is hij de primaire supinator die door de biceps wordt geholpen (zie supinator). De zin zet de verhouding op zijn kop en botst met de nieuwe supinator-pagina.
    - Voorstel: "Bij het naar buiten draaien werkt hij samen met de m. supinator, een kleine diepe spier in de onderarm die rustig draaien zonder weerstand vrijwel alleen doet."

---

## Bewegingen (`bewegingen.ts`)

In orde: de namen zijn helder en kloppen met de vakterm. De bereiken voor anteflexie, abductie, exorotatie (60°), endorotatie (80°), horizontale adductie en abductie en de schouderbladbewegingen liggen binnen normale waarden (Kenhub noemt 90° interne en externe rotatie als maximum, https://www.kenhub.com/en/library/anatomy/the-shoulder-joint). Pronatie [160, 0] spiegelt supinatie correct.

26. **Retroflexie loopt alleen achter de romp langs.** *Suggestie (zie Beslissingen).*
    - Data: `{ id: "schouder-retroflexie", naam: "arm naar achteren bewegen", bereik: [0, -50] }`.
    - Bron: de spieren die in de app bij retroflexie staan (latissimus, teres major, en de pectoralis major in de uitleg) werken volgens Kenhub vooral "to extend the flexed arm". Voor de teres major zegt Wikipedia "extension, but not hyperextension", voor de sternocostale pectoralis major "not beyond anatomical position" (zie bevinding 7).
    - Voorstel: `bereik: [90, -50]` (van voorwaarts geheven tot achter de romp), of zie bevinding 7 voor de oplossing met een voorwaarde.

27. **Gewricht bij pro- en supinatie.** *Suggestie.*
    - Data: `gewricht: "ellebooggewricht en polsgewrichten tussen spaakbeen en ellepijp"`.
    - Er is één gewricht tussen spaakbeen en ellepijp bij de pols (het distale radio-ulnaire gewricht), en dat hoort niet bij het polsgewricht zelf. "Polsgewrichten" (meervoud) is daarom verwarrend. Eigen kennis; Kenhub noemt bij de supinator "the superior radioulnar joint" als het proximale gewricht (https://www.kenhub.com/en/library/anatomy/supinator-muscle).
    - Voorstel: `gewricht: "de gewrichten tussen spaakbeen en ellepijp, bij de elleboog en bij de pols"`.

## Overig (bijvangst, buiten de opdracht)

28. **Dode bronlink bij de brachialis (fase 1).** *Fout.*
    - Data: `"https://rad.washington.edu/?p=3702"`.
    - Deze link stuurt nu door naar de startpagina van UW Radiology (https://rad.uw.edu/?p=3702, paginatitel "Home").
    - Voorstel: vervang door `"https://rad.uw.edu/muscle-atlas/brachialis"` (gecontroleerd: "Major flexor of forearm -- flexes forearm in all positions").

---

## Beslissingen voor Tijn

1. **Supraspinatus: hoofdbeweger of helper bij abductie?** Het leerboek (TMA, UW, Kenhub-spierpagina) zegt dat hij de beweging start en daarna helpt. EMG en zenuwblokkades (Howell 1986, Wickham 2010, Reed 2013/2016) laten zien dat hij van begin tot eind actief is en ongeveer evenveel kracht levert als de deltoideus. Of hij de beweging echt "start", daarover spreken Wickham (eerst actief) en Reed (niet eerder dan de deltoideus) elkaar tegen. **Advies:** hoofdbeweger, met de voorwaarde "vanaf het begin en door de hele beweging, samen met de deltoideus". Dat sluit ook aan bij de voorwaarde die al bij de deltoideus staat. Leg in de uitleg niet vast wie de beweging start.

2. **Teres major: waar hoofdbeweger?** Kenhub: hoofdbeweger bij endorotatie, krachtige adductor. Momentarmonderzoek: een van de effectiefste adductoren (Ackland 2008), maar niet bij de effectiefste endorotatoren (Kuechle 2000). **Advies:** adductie wordt hoofdbeweger, endorotatie wordt helper. Daarmee is de subscapularis de enige hoofdbeweger bij endorotatie en staan pectoralis major en latissimus terecht als helper. Wie de leerboekindeling wil houden, verandert alleen de adductie.

3. **Teres minor: hoofdbeweger naast de infraspinatus?** Kenhub noemt beide "the main lateral rotators". Kracht- en momentarmdata (Keating 1993, Kuechle 2000) zetten de teres minor duidelijk achter de infraspinatus, tussen infraspinatus en achterste deltoideus in. EMG bij exorotatie-oefeningen is voor beide even hoog (Reinold 2004). **Advies:** helper, zodat het verschil met de infraspinatus zichtbaar is. Hoofdbeweger houden is ook te verdedigen.

4. **Retroflexie: welk bereik?** Nu loopt de animatie van 0° naar −50°, alleen achter de romp langs. Daar werken teres major en sternocostale pectoralis major volgens de bronnen nauwelijks. **Advies:** het bereik op [90, −50] zetten, zodat de animatie de krachtige "arm omlaag en naar achteren trekken" laat zien (roeien, pulldown). Kan de rig dat niet, geef de teres major dan de voorwaarde uit bevinding 7.

5. **Nederlandse namen van pronator teres en supinator.** Voor "ronde binnenwaartse draaier" en "buitenwaartse draaier" heb ik geen bron gevonden, en nl.wikipedia geeft voor beide spieren geen Nederlandse naam. In de Nederlandse opleidingspraktijk gebruikt men voor deze spieren meestal de Latijnse naam (eigen kennis). **Advies:** geen zelfbedachte naam tonen. Gebruik in het veld `nederlands` een omschrijving die duidelijk een omschrijving is, bijvoorbeeld "ronde pronator (draait de onderarm naar binnen)" en "supinator (draait de onderarm naar buiten)". Ravenbek-armspier is wel bronvast en kan blijven.

6. **Serratus anterior: "voorste zaagspier", "grote voorste zaagspier" of "voorste getande spier"?** Van Dale geeft "grote voorste zaagspier", de nl.wikipedia-lijst "voorste getande spier". **Advies:** "grote voorste zaagspier" (Van Dale is de meest gezaghebbende bron). "Voorste zaagspier" mag blijven als dat bewust gekozen is, want het is begrijpelijk en wijkt maar één woord af.

7. **Pronator teres of pronator quadratus als belangrijkste pronator?** Tuttle et al. 1992 wijzen bij de mens op de quadratus, Wikipedia op de teres. Zolang de quadratus niet als aparte spier in de app staat, kan de pronator teres hoofdbeweger blijven. **Advies:** rol laten staan en de uitleg nuanceren zoals in bevinding 19, zodat een student niet denkt dat de quadratus maar een hulpje is.

---

## Verwerking

Verwerkt op 13 december 2026 in `src/data/spieren/schouder.ts`, `src/data/spieren/arm.ts`, `src/data/bewegingen.ts` en de rollentest (`tests/data.test.ts`). Geen enkele status is veranderd: de nieuwe spieren blijven `concept`, de fase-1-spieren blijven `gecontroleerd`. Nieuwe bronlinks zijn vooraf met curl gecontroleerd (HTTP 200, juiste paginatitel).

| # | Soort | Verwerking |
|---|---|---|
| 1 | onnauwkeurig | verwerkt: voorwaarde bij pectoralis major pars clavicularis (anteflexie) |
| 2 | suggestie | verwerkt: uitleg trapezius (vezelrichting en werking via het sleutelbeen) |
| 3 | suggestie | voor Tijn (beslissing 6); naam blijft "voorste zaagspier" |
| 4 | suggestie | verwerkt: oorsprong teres major aangevuld |
| 5 | onnauwkeurig | verwerkt: teres major bij adductie `hoofdbeweger` (rollentest aangepast); uitleg aangepast |
| 6 | suggestie | voor Tijn (beslissing 2); teres major blijft hoofdbeweger bij endorotatie |
| 7 | onnauwkeurig | verwerkt: voorwaarde bij teres major (retroflexie); het bereik blijft [0, −50], zie beslissing 4 |
| 8 | onnauwkeurig | verwerkt: bron infraspinatus → Wikipedia "Infraspinatus muscle" |
| 9 | onnauwkeurig | verwerkt: bron teres minor → Wikipedia "Teres minor muscle" |
| 10 | suggestie | voor Tijn (beslissing 3); teres minor blijft hoofdbeweger bij exorotatie |
| 11 | suggestie | verwerkt: uitleg pectoralis minor (kantelen en kom omlaag) |
| 12 | onnauwkeurig | verwerkt: voorwaarde en uitleg supraspinatus ("vanaf het begin en door de hele beweging"); Kenhub-schoudergewricht als bron toegevoegd |
| 13 | onnauwkeurig | verwerkt: supraspinatus bij abductie `hoofdbeweger` (advies beslissing 1; rollentest aangepast) |
| 14 | suggestie | verwerkt: uitleg rhomboidei (neerwaarts draaien) |
| 15 | suggestie | verwerkt: "Bankdrukken (doet mee; de borstspier en triceps doen het meeste werk)" |
| 16 | suggestie | verwerkt: uitleg coracobrachialis ("als je hem zijwaarts heft") |
| 17 | onnauwkeurig | verwerkt volgens het advies van beslissing 5: "ronde pronator (draait de onderarm naar binnen)"; de definitieve naam blijft voor Tijn |
| 18 | onnauwkeurig | verwerkt: reverse curl vervangen door "Pronatie met een elastiek, elleboog 90° gebogen tegen de zij" |
| 19 | suggestie | voor Tijn (beslissing 7); uitleg pronator teres ongewijzigd |
| 20 | onnauwkeurig | verwerkt volgens het advies van beslissing 5: "supinator (draait de onderarm naar buiten)"; de definitieve naam blijft voor Tijn |
| 21 | fout | verwerkt: voorwaarde supinator ("werkt in elke stand van de elleboog; …") |
| 22 | onnauwkeurig | verwerkt: uitleg supinator ("werkt de biceps krachtig mee") |
| 23 | suggestie | verwerkt: uitleg deltoideus noemt de nieuwe rollen (fase-1-spier, status blijft `gecontroleerd`) |
| 24 | suggestie | niet verwerkt — optionele nieuwe rol met voorwaarde; voor Tijn |
| 25 | onnauwkeurig | verwerkt: uitleg biceps ("werkt hij samen met de m. supinator …"; status blijft `gecontroleerd`) |
| 26 | suggestie | voor Tijn (beslissing 4); bereik retroflexie blijft [0, −50] (de rollentest legt de fase-1-bewegingen vast) |
| 27 | suggestie | verwerkt: gewricht bij pro- en supinatie ("de gewrichten tussen spaakbeen en ellepijp, bij de elleboog en bij de pols") |
| 28 | fout | verwerkt: bron brachialis → https://rad.uw.edu/muscle-atlas/brachialis (status blijft `gecontroleerd`) |

Beslissingen voor Tijn na verwerking: 1 (supraspinatus) is volgens het advies verwerkt maar kan hij terugdraaien; 2 (alleen de adductie is verwerkt, endorotatie staat open); 3, 4, 6 en 7 staan open; 5 is voorlopig volgens het advies verwerkt.
