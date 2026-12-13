import type { RigId } from "../data/types";
import { ArmVoorRig } from "./ArmVoorRig";
import { ArmZijRig } from "./ArmZijRig";
import type { RigProps } from "./gedeeld";
import { OnderarmRotatieRig } from "./OnderarmRotatieRig";
import { SchouderBovenRig } from "./SchouderBovenRig";
import { SchouderbladRig } from "./SchouderbladRig";

/** Kiest de rig-component bij een RigId. */
export function RigVoor({ rig, ...props }: RigProps & { rig: RigId }) {
  switch (rig) {
    case "arm-zij-elleboog":
      return <ArmZijRig as="elleboog" {...props} />;
    case "arm-zij-schouder":
      return <ArmZijRig as="schouder" {...props} />;
    case "arm-voor-schouder":
      return <ArmVoorRig {...props} />;
    case "onderarm-rotatie":
      return <OnderarmRotatieRig {...props} />;
    case "schouder-boven-rotatie":
      return <SchouderBovenRig as="rotatie" {...props} />;
    case "schouder-boven-horizontaal":
      return <SchouderBovenRig as="horizontaal" {...props} />;
    case "schouderblad-elevatie":
      return <SchouderbladRig as="elevatie" {...props} />;
    case "schouderblad-retractie":
      return <SchouderbladRig as="retractie" {...props} />;
    case "schouderblad-rotatie":
      return <SchouderbladRig as="rotatie" {...props} />;
  }
}
