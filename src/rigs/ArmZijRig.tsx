import { ankersZij } from "./ankers";
import { armZij, type Punt } from "./geometrie";
import { Bot, BOT, BOTRAND, Gewricht, klem, schaal, Spieren, type RigProps } from "./gedeeld";

/** Zijaanzicht van de arm (voren is rechts). as="elleboog": hoek = elleboogshoek; as="schouder": hoek = schouderhoek. */
export function ArmZijRig({ as, hoek, uitgelicht, meedoen, fractie }: RigProps & { as: "elleboog" | "schouder" }) {
  const elleboog = as === "elleboog";
  const schouder: Punt = elleboog ? { x: 120, y: 30 } : { x: 160, y: 125 };
  const pose = elleboog ? armZij(0, hoek, schouder) : armZij(hoek, 0, schouder);
  const punt = elleboog ? (p: Punt) => p : schaal(schouder, 0.6);
  const f = fractie ?? (elleboog ? hoek / 140 : hoek >= 0 ? hoek / 150 : -hoek / 50);
  const s = punt(pose.schouder), e = punt(pose.elleboog), w = punt(pose.pols);
  const rompB = elleboog ? 34 : 22;
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Arm van opzij, ${elleboog ? "elleboog" : "schouder"} ${Math.round(hoek)}°`} className="h-full w-full">
      <text x={300} y={20} fontSize={11} textAnchor="end" fill="#6b7280">voren →</text>
      {/* romp */}
      <rect x={s.x - rompB} y={s.y - 14} width={rompB * 2} height={260} rx={rompB} fill="#F5F1EA" stroke="#E2DACB" />
      {!elleboog && <circle cx={s.x} cy={s.y - 50} r={20} fill="#F5F1EA" stroke="#E2DACB" />}
      <Bot van={s} naar={e} />
      <Bot van={e} naar={w} dik={8} />
      <circle cx={w.x} cy={w.y} r={8} fill={BOT} stroke={BOTRAND} />
      <Spieren pose={pose} ankers={ankersZij} uitgelicht={uitgelicht} meedoen={meedoen} fractie={klem(f)} punt={punt} />
      <Gewricht p={s} />
      <Gewricht p={e} />
    </svg>
  );
}
