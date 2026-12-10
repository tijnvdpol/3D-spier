import type { SpierAnkers } from "./geometrie";

// Zijaanzicht: zij > 0 is voorkant. Romp-t < 0 ligt boven het schoudergewricht (sleutelbeen, acromion, schouderbladkam).
export const ankersZij: Record<string, SpierAnkers> = {
  "biceps-brachii": {
    oorsprong: { segment: "romp", t: -0.02, zij: 9 },
    aanhechting: { segment: "onderarm", t: 0.12, zij: 5 },
  },
  brachialis: {
    oorsprong: { segment: "bovenarm", t: 0.5, zij: 6 },
    aanhechting: { segment: "onderarm", t: 0.08, zij: 4 },
  },
  brachioradialis: {
    oorsprong: { segment: "bovenarm", t: 0.68, zij: 8 },
    aanhechting: { segment: "onderarm", t: 0.95, zij: 5 },
  },
  "triceps-brachii": {
    oorsprong: { segment: "bovenarm", t: 0.25, zij: -8 },
    aanhechting: { segment: "onderarm", t: -0.05, zij: -8 },
  },
  "triceps-brachii#lange-kop": {
    oorsprong: { segment: "romp", t: 0.04, zij: -8 },
    aanhechting: { segment: "onderarm", t: -0.05, zij: -8 },
  },
  "deltoideus#voorste": {
    oorsprong: { segment: "romp", t: -0.07, zij: 14 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
  "deltoideus#middelste": {
    oorsprong: { segment: "romp", t: -0.09, zij: 0 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 0 },
  },
  "deltoideus#achterste": {
    oorsprong: { segment: "romp", t: -0.07, zij: -14 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: -4 },
  },
};

// Vooraanzicht van de rechterarm: zij > 0 is lateraal.
export const ankersVoor: Record<string, SpierAnkers> = {
  "deltoideus#middelste": {
    oorsprong: { segment: "romp", t: -0.07, zij: 10 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 8 },
  },
  "deltoideus#voorste": {
    oorsprong: { segment: "romp", t: -0.06, zij: -2 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
  "deltoideus#achterste": {
    oorsprong: { segment: "romp", t: -0.06, zij: 4 },
    aanhechting: { segment: "bovenarm", t: 0.45, zij: 4 },
  },
};
