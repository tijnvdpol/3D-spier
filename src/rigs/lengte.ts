import type { RigId } from "../data/types";
import { ankersVoorRig } from "./ankers";
import { armVoor, armZij, onderarmSpier, schouderBoven, schouderbladPose, spierLengte, type Pose } from "./geometrie";

/** De pose van een rig bij een hoek; undefined voor de onderarm-rig (die heeft geen segmenten). */
export function poseVoorRig(rig: RigId, hoek: number): Pose | undefined {
  switch (rig) {
    case "arm-zij-elleboog":
      return armZij(0, hoek);
    case "arm-zij-schouder":
      return armZij(hoek, 0);
    case "arm-voor-schouder":
      return armVoor(hoek);
    case "schouder-boven-rotatie":
      return schouderBoven("rotatie", hoek);
    case "schouder-boven-horizontaal":
      return schouderBoven("horizontaal", hoek);
    case "schouderblad-elevatie":
      return schouderbladPose({ elevatie: hoek });
    case "schouderblad-retractie":
      return schouderbladPose({ retractie: hoek });
    case "schouderblad-rotatie":
      return schouderbladPose({ rotatie: hoek });
    case "onderarm-rotatie":
      return undefined;
  }
}

/** Lengte in px van een rig-spier in een rig bij een hoek, of undefined als de rig geen ankers voor die spier heeft. */
export function spierLengteInRig(rig: RigId, rigSpierId: string, hoek: number): number | undefined {
  if (rig === "onderarm-rotatie") return onderarmSpier(hoek, rigSpierId)?.lengte;
  const ankers = ankersVoorRig(rig)?.[rigSpierId];
  const pose = poseVoorRig(rig, hoek);
  return ankers && pose ? spierLengte(pose, ankers) : undefined;
}
