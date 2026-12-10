import type { Spier } from "../types";

// Status "concept": inhoud geschreven en gecontroleerd tegen Kenhub, maar nog niet nagelezen door Tijn.
export const armSpieren: Spier[] = [
  {
    id: "biceps-brachii",
    latijn: "Musculus biceps brachii",
    nederlands: "tweehoofdige armspier",
    regio: "arm",
    status: "concept",
    diepte: 1,
    meshIds: ["Long head of biceps brachii", "Short head of biceps brachii"],
    vorm: "spoelvormig, twee koppen",
    gewrichten: 2,
    oorsprong:
      "Lange kop: tuberculum supraglenoidale, net boven de gewrichtskom van het schouderblad. Korte kop: processus coracoideus (ravenbeksuitsteeksel) van het schouderblad.",
    aanhechting:
      "Tuberositas radii, de knobbel aan de bovenkant van het spaakbeen, en via een peesplaat (aponeurosis bicipitalis) in de fascie van de onderarm.",
    uitleg:
      "De biceps loopt over de voorkant van schouder én elleboog en hecht aan op het spaakbeen. Daardoor buigt hij de elleboog, en draait hij de onderarm naar buiten: bij een naar binnen gedraaide onderarm ligt zijn pees om het spaakbeen gewikkeld en trekt hij die rol terug. Omdat beide koppen op het schouderblad beginnen, helpt hij ook de arm naar voren te heffen.",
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
    bronnen: ["https://www.kenhub.com/en/library/anatomy/biceps-brachii-muscle"],
  },
  {
    id: "brachialis",
    latijn: "Musculus brachialis",
    nederlands: "opperarmspier",
    regio: "arm",
    status: "concept",
    diepte: 3,
    meshIds: ["Brachialis muscle"],
    vorm: "breed en plat",
    gewrichten: 1,
    oorsprong: "Voorkant van de onderste helft van het opperarmbeen (humerus).",
    aanhechting: "Tuberositas ulnae en processus coronoideus aan de voorkant van de ellepijp (ulna).",
    uitleg:
      "De brachialis ligt onder de biceps en hecht aan op de ellepijp, niet op het spaakbeen. De ellepijp draait niet mee als je de onderarm draait, dus de brachialis buigt de elleboog even sterk met de handpalm omhoog, omlaag of opzij. Daarom is hij de enige zuivere buiger van de elleboog: hij doet niets anders.",
    rollen: [{ beweging: "elleboog-flexie", rol: "hoofdbeweger", voorwaarde: "werkt in elke stand van de onderarm" }],
    oefeningen: [
      "Reverse curl (handpalm omlaag)",
      "Hammer curl",
      "Preacher curl",
      "Chin-up",
    ],
    bronnen: ["https://www.kenhub.com/en/library/anatomy/brachialis-muscle"],
  },
  {
    id: "brachioradialis",
    latijn: "Musculus brachioradialis",
    nederlands: "opperarmspaakbeenspier",
    regio: "arm",
    status: "concept",
    diepte: 2,
    meshIds: ["Brachioradialis muscle"],
    vorm: "lang en spoelvormig",
    gewrichten: 1,
    oorsprong: "Bovenste twee derde van de laterale rand (crista supracondylaris lateralis) van het opperarmbeen, boven de elleboog.",
    aanhechting: "Onderkant van het spaakbeen, net boven de processus styloideus bij de pols.",
    uitleg:
      "De brachioradialis loopt aan de duimkant van boven de elleboog tot aan de pols. Omdat hij zo ver van de elleboog aanhecht, heeft hij een lange hefboom: hij buigt de elleboog vooral krachtig als de duim naar boven wijst. Hij trekt de onderarm daarbij naar die middenstand toe.",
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
    bronnen: ["https://www.kenhub.com/en/library/anatomy/brachioradialis-muscle"],
  },
  {
    id: "triceps-brachii",
    latijn: "Musculus triceps brachii",
    nederlands: "driehoofdige armspier",
    regio: "arm",
    status: "concept",
    diepte: 1,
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
        rollen: [
          { beweging: "elleboog-extensie", rol: "hoofdbeweger" },
          { beweging: "schouder-retroflexie", rol: "helper" },
        ],
      },
    ],
    oefeningen: [
      "Triceps pushdown aan de kabel",
      "Dips",
      "Bankdrukken met smalle greep",
      "Overhead triceps extension (rekt en traint vooral de lange kop)",
    ],
    bronnen: ["https://www.kenhub.com/en/library/anatomy/triceps-brachii-muscle"],
  },
  {
    id: "deltoideus",
    latijn: "Musculus deltoideus",
    nederlands: "deltaspier",
    regio: "arm",
    status: "concept",
    diepte: 0,
    meshIds: [],
    vorm: "driehoekig, drie delen",
    gewrichten: 1,
    oorsprong:
      "Voorste deel: buitenste derde van het sleutelbeen. Middelste deel: acromion (schouderdak). Achterste deel: spina scapulae (schouderbladkam).",
    aanhechting: "Tuberositas deltoidea, halverwege de buitenkant van het opperarmbeen.",
    uitleg:
      "De deltaspier ligt als een kap over het schoudergewricht en alle drie de delen komen samen op het opperarmbeen. Elk deel trekt de arm naar zijn eigen oorsprong toe: het voorste deel naar voren, het middelste deel zijwaarts omhoog en het achterste deel naar achteren. Bij zijwaarts heffen houden het voorste en achterste deel de arm in de juiste baan.",
    rollen: [],
    delen: [
      {
        id: "voorste",
        naam: "voorste deel (pars clavicularis)",
        meshIds: ["Clavicular part of deltoid muscle"],
        rollen: [
          { beweging: "schouder-anteflexie", rol: "hoofdbeweger" },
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
            voorwaarde: "vanaf ongeveer 15°; de eerste graden komen van de supraspinatus",
          },
        ],
      },
      {
        id: "achterste",
        naam: "achterste deel (pars spinalis)",
        meshIds: ["Scapular spinal part of deltoid muscle"],
        rollen: [{ beweging: "schouder-retroflexie", rol: "hoofdbeweger" }],
      },
    ],
    oefeningen: [
      "Shoulder press (alle delen)",
      "Lateral raise (middelste deel)",
      "Front raise (voorste deel)",
      "Reverse fly of face pull (achterste deel)",
    ],
    bronnen: ["https://www.kenhub.com/en/library/anatomy/the-deltoid-muscle"],
  },
];
