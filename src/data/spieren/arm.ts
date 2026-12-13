import type { Spier } from "../types";

// Fase 1 (de eerste vijf spieren), status "gecontroleerd": inhoud nagelezen op 10 december 2026 tegen bronnen naast Kenhub
// (TeachMeAnatomy, StatPearls, Radiopaedia, Elsevier, UW Muscle Atlas, EMG-onderzoek).
export const armSpieren: Spier[] = [
  {
    id: "biceps-brachii",
    latijn: "Musculus biceps brachii",
    nederlands: "tweehoofdige armspier",
    regio: "arm",
    status: "gecontroleerd",
    diepte: 1,
    aanzicht: "voor",
    bijnamen: ["biceps"],
    meshIds: ["Long head of biceps brachii", "Short head of biceps brachii"],
    vorm: "spoelvormig, twee koppen",
    gewrichten: 2,
    oorsprong:
      "Lange kop: tuberculum supraglenoidale, net boven de gewrichtskom van het schouderblad. Korte kop: processus coracoideus (ravenbeksuitsteeksel) van het schouderblad.",
    aanhechting:
      "Tuberositas radii, de knobbel aan de bovenkant van het spaakbeen, en via een peesplaat (aponeurosis bicipitalis) in de fascie van de onderarm.",
    uitleg:
      "De biceps loopt over de voorkant van schouder én elleboog en hecht aan op het spaakbeen. Daardoor buigt hij de elleboog, en draait hij de onderarm naar buiten: bij een naar binnen gedraaide onderarm ligt zijn pees om het spaakbeen gewikkeld en trekt hij die rol terug. Omdat beide koppen op het schouderblad beginnen, helpt hij ook de arm naar voren te heffen. Bij het naar buiten draaien werkt hij samen met de m. supinator, een kleine diepe spier in de onderarm die rustig draaien zonder weerstand vrijwel alleen doet.",
    rollen: [
      { beweging: "elleboog-flexie", rol: "hoofdbeweger", voorwaarde: "het sterkst met de handpalm naar boven" },
      { beweging: "onderarm-supinatie", rol: "hoofdbeweger", voorwaarde: "vooral krachtig met gebogen elleboog" },
      { beweging: "schouder-anteflexie", rol: "helper" },
    ],
    oefeningen: [
      "Biceps curl met dumbbells, handpalm omhoog",
      "Supinerende curl: draai de handpalm tijdens het omhoogkomen naar boven",
      "Chin-up (optrekken met onderhandse greep)",
      "Concentration curl",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/biceps-brachii-muscle",
      "https://teachmeanatomy.info/upper-limb/muscles/upper-arm/",
    ],
  },
  {
    id: "brachialis",
    latijn: "Musculus brachialis",
    nederlands: "opperarmspier",
    regio: "arm",
    status: "gecontroleerd",
    diepte: 3,
    aanzicht: "voor",
    meshIds: ["Brachialis muscle"],
    vorm: "breed en plat",
    gewrichten: 1,
    oorsprong: "Voorkant van de onderste helft van het opperarmbeen (humerus).",
    aanhechting: "Tuberositas ulnae en processus coronoideus aan de voorkant van de ellepijp (ulna).",
    uitleg:
      "De brachialis ligt onder de biceps en hecht aan op de ellepijp, niet op het spaakbeen. De ellepijp draait niet mee als je de onderarm draait, dus de brachialis buigt de elleboog even sterk met de handpalm omhoog, omlaag of opzij. Daarom geldt hij als het werkpaard onder de elleboogbuigers: hij doet niets anders dan buigen.",
    rollen: [{ beweging: "elleboog-flexie", rol: "hoofdbeweger", voorwaarde: "werkt in elke stand van de onderarm" }],
    oefeningen: [
      "Reverse curl (handpalm omlaag)",
      "Hammer curl",
      "Preacher curl",
      "Chin-up",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/brachialis-muscle",
      "https://www.elsevier.com/resources/anatomy/muscular-system/muscles-of-upper-limb/brachialis-muscle/18221",
      "https://rad.uw.edu/muscle-atlas/brachialis",
    ],
  },
  {
    id: "brachioradialis",
    latijn: "Musculus brachioradialis",
    nederlands: "opperarmspaakbeenspier",
    regio: "arm",
    status: "gecontroleerd",
    diepte: 2,
    aanzicht: "voor",
    meshIds: ["Brachioradialis muscle"],
    vorm: "lang en spoelvormig",
    gewrichten: 1,
    oorsprong: "Bovenste twee derde van de laterale rand (crista supracondylaris lateralis) van het opperarmbeen, boven de elleboog.",
    aanhechting: "Onderkant van het spaakbeen, net boven de processus styloideus bij de pols.",
    uitleg:
      "De brachioradialis loopt aan de duimkant van boven de elleboog tot aan de pols. Hij hecht ver van de elleboog aan, waardoor hij vooral meehelpt als de elleboog al deels gebogen is. Hij werkt het sterkst met de duim naar boven, en trekt de onderarm vanuit elke draaistand naar die middenstand toe.",
    rollen: [
      {
        beweging: "elleboog-flexie",
        rol: "helper",
        voorwaarde: "het sterkst met de duim naar boven, zoals bij een hamer curl",
      },
    ],
    oefeningen: [
      "Hammer curl (duim naar boven)",
      "Reverse curl (handpalm omlaag)",
      "Zottman curl",
      "Hammer curl aan de kabel met touw",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/brachioradialis-muscle",
      "https://www.ncbi.nlm.nih.gov/books/NBK526110/",
      "https://www.elsevier.com/resources/anatomy/muscular-system/muscles-of-upper-limb/brachioradialis-muscle/23633",
    ],
  },
  {
    id: "triceps-brachii",
    latijn: "Musculus triceps brachii",
    nederlands: "driehoofdige armspier",
    regio: "arm",
    status: "gecontroleerd",
    diepte: 1,
    aanzicht: "achter",
    bijnamen: ["triceps"],
    meshIds: ["Lateral head of triceps brachii", "Medial head of triceps brachii"],
    vorm: "drie koppen met één gezamenlijke pees",
    gewrichten: 2,
    oorsprong:
      "Lange kop: tuberculum infraglenoidale, net onder de gewrichtskom van het schouderblad. Laterale kop: achterkant van het opperarmbeen, boven de groeve van de nervus radialis. Mediale kop: achterkant van het opperarmbeen, onder die groeve.",
    aanhechting: "Olecranon, de elleboogknobbel van de ellepijp.",
    uitleg:
      "De triceps ligt aan de achterkant van de bovenarm en trekt met één pees aan de elleboogknobbel. Zo strekt hij de elleboog. Alleen de lange kop begint op het schouderblad en loopt dus ook over de schouder: die kop helpt de arm naar achteren te bewegen.",
    rollen: [{ beweging: "elleboog-extensie", rol: "hoofdbeweger" }],
    delen: [
      {
        id: "lange-kop",
        naam: "lange kop",
        meshIds: ["Long head of triceps brachii"],
        // Elleboog strekken staat bij de hele spier (alle drie de koppen); hier alleen wat de lange kop extra doet.
        rollen: [{ beweging: "schouder-retroflexie", rol: "helper" }],
      },
    ],
    oefeningen: [
      "Triceps pushdown aan de kabel",
      "Dips",
      "Bankdrukken met smalle greep",
      "Overhead triceps extension (rekt en traint vooral de lange kop)",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/triceps-brachii-muscle",
      "https://www.ncbi.nlm.nih.gov/books/NBK536996/",
      "https://radiopaedia.org/articles/triceps-brachii",
    ],
  },
  {
    id: "deltoideus",
    latijn: "Musculus deltoideus",
    nederlands: "deltaspier",
    regio: "arm",
    status: "gecontroleerd",
    diepte: 0,
    aanzicht: "zij",
    bijnamen: ["delts"],
    meshIds: [],
    vorm: "driehoekig, drie delen",
    gewrichten: 1,
    oorsprong:
      "Voorste deel: buitenste derde van het sleutelbeen. Middelste deel: acromion (schouderdak). Achterste deel: spina scapulae (schouderbladkam).",
    aanhechting: "Tuberositas deltoidea, halverwege de buitenkant van het opperarmbeen.",
    uitleg:
      "De deltaspier ligt als een kap over het schoudergewricht en alle drie de delen komen samen op het opperarmbeen. Elk deel trekt de arm naar zijn eigen oorsprong toe: het voorste deel naar voren, het middelste deel zijwaarts omhoog en het achterste deel naar achteren. Bij zijwaarts heffen helpt het voorste deel mee, en samen met het achterste deel houdt het de arm in de juiste baan. Het voorste deel helpt ook de arm naar binnen te draaien en voor de borst langs te brengen; het achterste deel helpt de arm naar buiten te draaien en brengt een geheven arm horizontaal naar achteren.",
    rollen: [],
    delen: [
      {
        id: "voorste",
        naam: "voorste deel (pars clavicularis)",
        meshIds: ["Clavicular part of deltoid muscle"],
        rollen: [
          { beweging: "schouder-anteflexie", rol: "hoofdbeweger" },
          { beweging: "schouder-abductie", rol: "helper" },
          { beweging: "schouder-endorotatie", rol: "helper" },
          { beweging: "schouder-horizontale-adductie", rol: "helper" },
        ],
      },
      {
        id: "middelste",
        naam: "middelste deel (pars acromialis)",
        meshIds: ["Acromial part of deltoid muscle"],
        rollen: [
          {
            beweging: "schouder-abductie",
            rol: "hoofdbeweger",
            voorwaarde: "samen met de supraspinatus (rotatorenmanchet), vanaf het begin van de beweging",
          },
        ],
      },
      {
        id: "achterste",
        naam: "achterste deel (pars spinalis)",
        meshIds: ["Scapular spinal part of deltoid muscle"],
        rollen: [
          { beweging: "schouder-retroflexie", rol: "hoofdbeweger" },
          { beweging: "schouder-exorotatie", rol: "helper" },
          { beweging: "schouder-horizontale-abductie", rol: "hoofdbeweger" },
        ],
      },
    ],
    oefeningen: [
      "Shoulder press (alle delen)",
      "Lateral raise (middelste deel)",
      "Front raise (voorste deel)",
      "Reverse fly of face pull (achterste deel)",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle",
      "https://www.ncbi.nlm.nih.gov/books/NBK537056/",
      "https://www.ncbi.nlm.nih.gov/books/NBK537148/",
      "https://acuresearchbank.acu.edu.au/item/87zw0/does-supraspinatus-initiate-shoulder-abduction",
      "https://pubmed.ncbi.nlm.nih.gov/7552678/",
      "https://assets.cureus.com/uploads/original_article/pdf/206668/20250307-274595-3yycqf.pdf",
    ],
  },
  // Fase 2a, status "concept": nagelezen tegen Kenhub, TeachMeAnatomy, de UW Muscle Atlas en Wikipedia.
  // Wacht op controle door Tijn.
  {
    id: "coracobrachialis",
    latijn: "Musculus coracobrachialis",
    nederlands: "ravenbek-armspier",
    regio: "arm",
    status: "concept",
    diepte: 3,
    aanzicht: "voor",
    meshIds: ["Coracobrachialis muscle"],
    vorm: "lang en smal",
    gewrichten: 1,
    oorsprong: "Punt van de processus coracoideus (ravenbeksuitsteeksel) van het schouderblad, samen met de korte kop van de biceps.",
    aanhechting: "Binnenkant (mediale zijde) van het opperarmbeen, ongeveer halverwege de schacht.",
    uitleg:
      "De coracobrachialis loopt vanaf het ravenbeksuitsteeksel, vóór het schoudergewricht, schuin naar de binnenkant van het opperarmbeen. Daardoor trekt hij de arm een beetje naar voren en naar de romp toe. Het is een kleine, zwakke spier: hij helpt de grote spieren bij arm heffen en arm naar binnen trekken, en houdt de arm in de baan als je hem zijwaarts heft.",
    rollen: [
      { beweging: "schouder-anteflexie", rol: "helper" },
      { beweging: "schouder-adductie", rol: "helper" },
      { beweging: "schouder-horizontale-adductie", rol: "helper" },
    ],
    oefeningen: [
      "Cable fly of dumbbell fly (arm voor de borst langs naar binnen)",
      "Bankdrukken (doet mee; de borstspier en triceps doen het meeste werk)",
      "Front raise",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/coracobrachialis-muscle",
      "https://teachmeanatomy.info/upper-limb/muscles/upper-arm/",
      "https://en.wikipedia.org/wiki/Coracobrachialis_muscle",
      "https://rad.uw.edu/muscle-atlas/coracobrachialis",
    ],
  },
  {
    id: "pronator-teres",
    latijn: "Musculus pronator teres",
    nederlands: "ronde pronator (draait de onderarm naar binnen)",
    regio: "arm",
    status: "concept",
    diepte: 2,
    aanzicht: "voor",
    meshIds: ["Superficial head of pronator teres", "Deep head of pronator teres"],
    vorm: "rolrond, twee koppen",
    gewrichten: 1,
    oorsprong:
      "Kop aan de opperarmzijde: de mediale epicondylus (binnenste elleboogknobbel) van het opperarmbeen en de rand erboven. Kop aan de ellepijpzijde: de processus coronoideus van de ellepijp.",
    aanhechting: "Midden van de buitenkant (laterale zijde) van het spaakbeen.",
    uitleg:
      "De pronator teres loopt schuin over de voorkant van de onderarm, van de binnenkant van de elleboog naar het midden van het spaakbeen. Als hij korter wordt, rolt hij het spaakbeen over de ellepijp heen en draait de handpalm omlaag. Omdat hij ook over de elleboog loopt, helpt hij een beetje bij het buigen. Diep bij de pols helpt de m. pronator quadratus, een kleine vierkante spier die hier niet apart is uitgewerkt.",
    rollen: [
      { beweging: "elleboog-flexie", rol: "helper" },
      { beweging: "onderarm-pronatie", rol: "hoofdbeweger" },
    ],
    oefeningen: [
      "Pronatie met een hamer of een aan één kant verzwaarde dumbbell, elleboog op de bank",
      "Pronatie aan de kabel",
      "Pronatie met een elastiek, elleboog 90° gebogen tegen de zij",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/pronator-teres-muscle",
      "https://teachmeanatomy.info/upper-limb/muscles/anterior-forearm/",
      "https://en.wikipedia.org/wiki/Pronator_teres_muscle",
      "https://rad.uw.edu/muscle-atlas/pronator-teres",
    ],
  },
  {
    id: "supinator",
    latijn: "Musculus supinator",
    nederlands: "supinator (draait de onderarm naar buiten)",
    regio: "arm",
    status: "concept",
    diepte: 4,
    aanzicht: "voor",
    meshIds: ["Supinator"],
    vorm: "breed en plat, om het spaakbeen gewikkeld",
    gewrichten: 1,
    oorsprong:
      "Laterale epicondylus (buitenste elleboogknobbel) van het opperarmbeen, de banden aan de buitenkant van de elleboog (lig. collaterale radiale en lig. anulare) en de crista supinatoria van de ellepijp.",
    aanhechting: "Buiten-, achter- en voorkant van het bovenste derde van het spaakbeen.",
    uitleg:
      "De supinator ligt diep in de onderarm en is als een band om de bovenkant van het spaakbeen gewikkeld. Als hij korter wordt, rolt hij het spaakbeen terug en draait de handpalm omhoog. Bij langzaam draaien zonder weerstand doet hij dat vrijwel alleen; bij snel of zwaar draaien met gebogen elleboog werkt de biceps krachtig mee. Met een gestrekte elleboog kan de biceps nauwelijks draaien en is de supinator de belangrijkste.",
    rollen: [
      {
        beweging: "onderarm-supinatie",
        rol: "hoofdbeweger",
        voorwaarde: "werkt in elke stand van de elleboog; bij langzaam draaien zonder weerstand en met gestrekte elleboog doet hij het vrijwel alleen",
      },
    ],
    oefeningen: [
      "Supinatie met een hamer of een aan één kant verzwaarde dumbbell",
      "Supinatie aan de kabel",
      "Schroevendraaier-beweging met een stok of elastiek",
    ],
    bronnen: [
      "https://www.kenhub.com/en/library/anatomy/supinator-muscle",
      "https://teachmeanatomy.info/upper-limb/muscles/posterior-forearm/",
      "https://en.wikipedia.org/wiki/Supinator_muscle",
      "https://rad.uw.edu/muscle-atlas/supinator",
    ],
  },
];
