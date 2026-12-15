import { ankersVoor } from "./ankers";
import { armVoor, klem, schaal, type Punt } from "./geometrie";
import { Bot, BOT, BOTRAND, Gewricht, Spieren, type RigProps } from "./gedeeld";

/** Vooraanzicht van de rechterarm (voor de kijker links). hoek = abductiehoek. */
export function ArmVoorRig({ hoek, uitgelicht, meedoen, fractie }: RigProps) {
  const schouder: Punt = { x: 200, y: 120 };
  const pose = armVoor(hoek, schouder);
  const punt = schaal(schouder, 0.6);
  const s = punt(pose.schouder), e = punt(pose.elleboog), w = punt(pose.pols);
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Arm van voren, zijwaarts ${Math.round(hoek)}°`} className="h-full w-full">
      {/* romp en hoofd */}
      <rect x={s.x + 2} y={s.y - 12} width={90} height={160} rx={26} fill="#F5F1EA" stroke="#E2DACB" />
      <circle cx={s.x + 47} cy={s.y - 50} r={22} fill="#F5F1EA" stroke="#E2DACB" />
      <Bot van={s} naar={e} />
      <Bot van={e} naar={w} dik={8} />
      <circle cx={w.x} cy={w.y} r={8} fill={BOT} stroke={BOTRAND} />
      <Spieren pose={pose} ankers={ankersVoor} uitgelicht={uitgelicht} meedoen={meedoen} fractie={klem(fractie ?? hoek / 150)} punt={punt} />
      <Gewricht p={s} />
      <Gewricht p={e} />
    </svg>
  );
}
