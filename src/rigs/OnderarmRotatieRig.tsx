import { activatie, onderarmRotatie } from "./geometrie";
import { AnkerStip, Bot, GRIJS, Gewricht, klem, KORAAL, type RigProps } from "./gedeeld";

/** Vooraanzicht van de onderarm. 0 = handpalm omlaag (radius kruist ulna), 160 = handpalm omhoog. */
export function OnderarmRotatieRig({ hoek, uitgelicht, meedoen, fractie }: RigProps) {
  const { ulna, radius, handpalmZichtbaar } = onderarmRotatie(hoek);
  const f = klem(fractie ?? hoek / 160);
  const opgerold = 1 - klem(hoek / 160); // hoe ver de bicepspees om het spaakbeen gewikkeld is
  const elleboog = { x: (ulna[0].x + radius[0].x) / 2, y: ulna[0].y - 6 };
  const pols = { x: (ulna[1].x + radius[1].x) / 2, y: ulna[1].y };

  // Tuberositas radii: draait mee met het spaakbeen, van achter (geproneerd) naar voren-mediaal (gesupineerd).
  const tub = { x: radius[0].x - 4 + 10 * opgerold, y: radius[0].y + 22 };
  const oorsprong = { x: 176, y: 8 };
  const rol = meedoen.find((m) => m.rigSpierId === "biceps-brachii")?.rol ?? "hoofdbeweger";
  const act = activatie(f, rol);
  const isU = uitgelicht === "biceps-brachii";
  const toon = isU || meedoen.some((m) => m.rigSpierId === "biceps-brachii");
  const biceps =
    `M ${oorsprong.x} ${oorsprong.y} C ${oorsprong.x} 40, ${tub.x + 4 + 34 * opgerold} ${tub.y - 30 + 8 * opgerold}, ` +
    `${tub.x + 30 * opgerold} ${tub.y + 2} S ${tub.x - 10 * opgerold} ${tub.y + 14 * opgerold}, ${tub.x} ${tub.y}`;

  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Onderarm van voren, ${Math.round(hoek)}° gedraaid`} className="h-full w-full">
      <text x={310} y={252} fontSize={11} textAnchor="end" fill="#6b7280">buitenkant →</text>
      <Bot van={{ x: elleboog.x, y: 0 }} naar={elleboog} dik={14} />
      <Bot van={ulna[0]} naar={ulna[1]} dik={8} />
      <Bot van={radius[0]} naar={radius[1]} dik={8} />
      <text x={ulna[0].x - 12} y={150} fontSize={10} textAnchor="end" fill="#6b7280">ellepijp</text>
      <text x={Math.max(radius[0].x, radius[1].x) + 12} y={150} fontSize={10} fill="#6b7280">spaakbeen</text>
      <ellipse
        cx={pols.x}
        cy={pols.y + 22}
        rx={28}
        ry={18}
        fill={handpalmZichtbaar ? "#F4CDB4" : "#DDB094"}
        stroke="#B98C70"
      />
      <text x={pols.x} y={pols.y + 26} fontSize={11} textAnchor="middle" fill="#5b3a28">
        {handpalmZichtbaar ? "handpalm" : "handrug"}
      </text>
      {toon && (
        <path
          data-spier="biceps-brachii"
          data-uitgelicht={isU ? "true" : "false"}
          d={biceps}
          fill="none"
          stroke={isU ? KORAAL : GRIJS}
          strokeOpacity={isU ? 0.45 + 0.55 * act : 0.5}
          strokeWidth={6 + 8 * act}
          strokeLinecap="round"
        />
      )}
      <Gewricht p={elleboog} />
      {isU && (
        <>
          <AnkerStip p={oorsprong} label="oorsprong" />
          <AnkerStip p={tub} weg={{ x: tub.x + 20, y: tub.y }} label="aanhechting" />
        </>
      )}
    </svg>
  );
}
