import { activatie, onderarmRotatie, onderarmSpier } from "./geometrie";
import { AnkerStip, Bot, GRIJS, Gewricht, klem, KORAAL, type RigProps } from "./gedeeld";

/** Vooraanzicht van de onderarm. 0 = handpalm omlaag (radius kruist ulna), 160 = handpalm omhoog. */
export function OnderarmRotatieRig({ hoek, uitgelicht, meedoen, fractie }: RigProps) {
  const { ulna, radius, handpalmZichtbaar } = onderarmRotatie(hoek);
  const f = klem(fractie ?? hoek / 160);
  const elleboog = { x: (ulna[0].x + radius[0].x) / 2, y: ulna[0].y - 6 };
  const pols = { x: (ulna[1].x + radius[1].x) / 2, y: ulna[1].y };
  // Het label "ellepijp" staat links van beide botten: bij pronatie kruist het spaakbeen de ellepijp op de labelhoogte.
  const LABEL_Y = 200;
  const radiusOpLabel = radius[0].x + ((radius[1].x - radius[0].x) * (LABEL_Y - radius[0].y)) / (radius[1].y - radius[0].y);
  const ellepijpLabelX = Math.min(ulna[0].x, radiusOpLabel) - 12;

  // Spieren: elke deelnemer en de uitgelichte spier, uitgelicht als laatste (bovenop).
  const lijst = meedoen.some((m) => m.rigSpierId === uitgelicht) ? meedoen : [...meedoen, { rigSpierId: uitgelicht, rol: "hoofdbeweger" as const }];
  const spieren = [...lijst.filter((m) => m.rigSpierId !== uitgelicht), ...lijst.filter((m) => m.rigSpierId === uitgelicht)]
    .map((m) => ({ ...m, spier: onderarmSpier(hoek, m.rigSpierId) }))
    .filter((m) => m.spier);
  const u = onderarmSpier(hoek, uitgelicht);
  const biceps = uitgelicht === "biceps-brachii";

  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Onderarm van voren, ${Math.round(hoek)}° gedraaid`} className="h-full w-full">
      <text x={310} y={252} fontSize={11} textAnchor="end" fill="#6b7280">buitenkant →</text>
      <Bot van={{ x: elleboog.x, y: 0 }} naar={elleboog} dik={14} />
      <Bot van={ulna[0]} naar={ulna[1]} dik={8} />
      <Bot van={radius[0]} naar={radius[1]} dik={8} />
      <text x={ellepijpLabelX} y={LABEL_Y} fontSize={10} textAnchor="end" fill="#6b7280">ellepijp</text>
      <text x={Math.max(radius[0].x, radius[1].x) + 12} y={LABEL_Y} fontSize={10} fill="#6b7280">spaakbeen</text>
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
      {spieren.map(({ rigSpierId, rol, spier }) => {
        const isU = rigSpierId === uitgelicht;
        const act = activatie(f, rol);
        return (
          <path
            key={rigSpierId}
            data-spier={rigSpierId}
            data-uitgelicht={isU ? "true" : "false"}
            d={spier!.pad}
            fill="none"
            stroke={isU ? KORAAL : GRIJS}
            strokeOpacity={isU ? 0.45 + 0.55 * act : 0.5}
            strokeWidth={6 + 8 * act}
            strokeLinecap="round"
          />
        );
      })}
      <Gewricht p={elleboog} />
      {u && (
        <>
          <AnkerStip p={u.oorsprong} weg={{ x: u.oorsprong.x < 150 ? u.oorsprong.x + 20 : u.oorsprong.x - 20, y: u.oorsprong.y }} label="oorsprong" />
          <AnkerStip p={u.aanhechting} weg={{ x: u.aanhechting.x + (biceps ? 20 : -20), y: u.aanhechting.y }} label="aanhechting" />
        </>
      )}
    </svg>
  );
}
