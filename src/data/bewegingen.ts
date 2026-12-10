import type { Beweging } from "./types";

export const bewegingen: Beweging[] = [
  { id: "elleboog-flexie", naam: "elleboog buigen", gewricht: "elleboog", rig: "arm-zij-elleboog", bereik: [0, 140] },
  { id: "elleboog-extensie", naam: "elleboog strekken", gewricht: "elleboog", rig: "arm-zij-elleboog", bereik: [140, 0] },
  {
    id: "onderarm-supinatie",
    naam: "onderarm naar buiten draaien (handpalm omhoog)",
    gewricht: "ellebooggewricht en polsgewrichten tussen spaakbeen en ellepijp",
    rig: "onderarm-rotatie",
    bereik: [0, 160],
  },
  { id: "schouder-anteflexie", naam: "arm naar voren heffen", gewricht: "schouder", rig: "arm-zij-schouder", bereik: [0, 150] },
  { id: "schouder-retroflexie", naam: "arm naar achteren bewegen", gewricht: "schouder", rig: "arm-zij-schouder", bereik: [0, -50] },
  { id: "schouder-abductie", naam: "arm zijwaarts heffen", gewricht: "schouder", rig: "arm-voor-schouder", bereik: [0, 150] },
];
