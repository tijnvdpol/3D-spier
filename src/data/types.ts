export type SpierStatus = "alleen-naam" | "concept" | "gecontroleerd";

export type MeshSysteem = "spier" | "bot" | "overig";

export type RigId =
  | "arm-zij-elleboog"
  | "arm-zij-schouder"
  | "arm-voor-schouder"
  | "onderarm-rotatie"
  | "schouder-boven-rotatie"
  | "schouder-boven-horizontaal"
  | "schouderblad-elevatie"
  | "schouderblad-retractie"
  | "schouderblad-rotatie";

export type Regio = "arm" | "schouder" | "romp" | "heup" | "bovenbeen" | "onderbeen";

/** De kant waar de camera vandaan kijkt als de spier gekozen wordt. */
export type Aanzicht = "voor" | "achter" | "zij";

export type Beweging = {
  id: string;
  naam: string;
  /** Het gewricht waarin de beweging plaatsvindt. */
  gewricht: string;
  rig: RigId;
  /** [start, eind] in graden. De animatie loopt van start naar eind en terug. */
  bereik: [number, number];
};

export type SpierRol = {
  beweging: string;
  rol: "hoofdbeweger" | "helper";
  voorwaarde?: string;
};

export type SpierDeel = {
  id: string;
  naam: string;
  /** Basisnamen (zonder .l/.r/.g/.NNN) van de Z-Anatomy-meshes. */
  meshIds: string[];
  rollen: SpierRol[];
};

export type Spier = {
  id: string;
  latijn: string;
  nederlands: string;
  regio: Regio;
  status: SpierStatus;
  /** Basisnamen (zonder .l/.r/.g/.NNN) van de Z-Anatomy-meshes. */
  meshIds: string[];
  vorm: string;
  gewrichten: number;
  oorsprong: string;
  aanhechting: string;
  uitleg: string;
  rollen: SpierRol[];
  delen?: SpierDeel[];
  oefeningen: string[];
  bronnen: string[];
  /** Volgorde in de spierlijst: lager = oppervlakkiger. */
  diepte: number;
  /** Verplicht voor uitgewerkte spieren. */
  aanzicht?: Aanzicht;
  /** Sportschoolnamen, in kleine letters (voor het zoeken). */
  bijnamen?: string[];
};

export type Selectie = { soort: "spier"; spierId: string } | { soort: "onbekend"; zaNaam: string } | null;
