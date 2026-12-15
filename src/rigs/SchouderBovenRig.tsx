import { ankersBovenHorizontaal, ankersBovenRotatie } from "./ankers";
import { schouderBoven, klem, schaal } from "./geometrie";
import { Bot, BOT, BOTRAND, Gewricht, Spieren, type RigProps } from "./gedeeld";

/** Bovenaanzicht van de rechterschouder (voren is omlaag).
 *  as="rotatie": elleboog 90°, 0 = onderarm recht naar voren, + = naar buiten. as="horizontaal": gestrekte arm op 90° abductie,
 *  0 = zijwaarts, 90 = naar voren. */
export function SchouderBovenRig({ as, hoek, uitgelicht, meedoen, fractie }: RigProps & { as: "rotatie" | "horizontaal" }) {
  const rotatie = as === "rotatie";
  // Horizontaal: de gestrekte arm (210 px) op schaal 0,75 loopt van -20° (y ≈ 18) tot 90° (y ≈ 230) en tot x ≈ 308 bij 0°.
  const kop = rotatie ? { x: 210, y: 70 } : { x: 150, y: 72 };
  const pose = schouderBoven(as, hoek, kop);
  const k = rotatie ? 1 : 0.75;
  const punt = rotatie ? (p: { x: number; y: number }) => p : schaal(kop, k);
  const f = fractie ?? klem(rotatie ? (hoek >= 0 ? hoek / 60 : -hoek / 80) : hoek / 110);
  const mid = punt({ x: kop.x - 75, y: kop.y });
  const e = punt(pose.segmenten.onderarm?.[0] ?? kop);
  const h = punt(pose.hand);
  const s = punt(kop);
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Schouder van boven, ${rotatie ? "rotatie" : "horizontale beweging"} ${Math.round(hoek)}°`} className="h-full w-full">
      <text x={10} y={20} fontSize={11} fill="#6b7280">voren ↓</text>
      {/* borstkas / schouderomtrek */}
      <ellipse cx={mid.x} cy={mid.y} rx={64 * k} ry={56 * k} fill="#F5F1EA" stroke="#E2DACB" />
      {rotatie ? (
        <Bot van={s} naar={h} dik={8} />
      ) : (
        <>
          <Bot van={s} naar={e} dik={10} />
          <Bot van={e} naar={h} dik={8} />
        </>
      )}
      <circle cx={s.x} cy={s.y} r={13 * (rotatie ? 1 : 0.8)} fill={BOT} stroke={BOTRAND} strokeWidth={1.5} />
      <Gewricht p={rotatie ? s : e} />
      <Spieren
        pose={pose}
        ankers={rotatie ? ankersBovenRotatie : ankersBovenHorizontaal}
        uitgelicht={uitgelicht}
        meedoen={meedoen}
        fractie={klem(f)}
        punt={punt}
      />
    </svg>
  );
}
