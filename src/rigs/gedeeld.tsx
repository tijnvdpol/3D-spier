import { activatie, ankerPositie, spierPad, type Pose, type Punt, type SpierAnkers } from "./geometrie";

export type Rol = "hoofdbeweger" | "helper";
export type RigProps = {
  hoek: number;
  /** rigSpierId van de uitgelichte spier, bv. "biceps-brachii" of "deltoideus#voorste". */
  uitgelicht: string;
  meedoen: Array<{ rigSpierId: string; rol: Rol }>;
  /** Voortgang van de beweging (0–1). Standaard afgeleid van de hoek. */
  fractie?: number;
};

export const KORAAL = "#D85A30";
export const GRIJS = "#9CA3AF";
export const BOT = "#E8E2D4";
export const BOTRAND = "#BDB3A0";

export const klem = (v: number) => Math.max(0, Math.min(1, v));

/** Schaal een punt rond een middelpunt, zodat een lange arm in de viewBox past. */
export const schaal = (c: Punt, k: number) => (p: Punt): Punt => ({ x: c.x + (p.x - c.x) * k, y: c.y + (p.y - c.y) * k });

export function Bot({ van, naar, dik = 10 }: { van: Punt; naar: Punt; dik?: number }) {
  return (
    <g strokeLinecap="round">
      <line x1={van.x} y1={van.y} x2={naar.x} y2={naar.y} stroke={BOTRAND} strokeWidth={dik + 3} />
      <line x1={van.x} y1={van.y} x2={naar.x} y2={naar.y} stroke={BOT} strokeWidth={dik} />
    </g>
  );
}

export function Gewricht({ p }: { p: Punt }) {
  return <circle cx={p.x} cy={p.y} r={6} fill={BOT} stroke={BOTRAND} strokeWidth={1.5} />;
}

/** Stip met label. Het label staat aan de kant die van `weg` (het andere ankerpunt) af ligt. */
export function AnkerStip({ p, label, weg }: { p: Punt; label: string; weg?: Punt }) {
  const dx = weg ? p.x - weg.x : 1, dy = weg ? p.y - weg.y : 0;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const horizontaal = Math.abs(ux) > 0.5;
  const x = p.x + (horizontaal ? Math.sign(ux) * 8 : 8);
  const y = p.y + 4 + (horizontaal ? 0 : Math.sign(uy) * 6);
  return (
    <g>
      <circle cx={p.x} cy={p.y} r={4} fill="#fff" stroke={KORAAL} strokeWidth={2} />
      <text
        x={x}
        y={y}
        fontSize={11}
        textAnchor={horizontaal && ux < 0 ? "end" : "start"}
        fill="#7a2e16"
        stroke="#fff"
        strokeWidth={3}
        paintOrder="stroke"
      >
        {label}
      </text>
    </g>
  );
}

/** Tekent de deelnemende spieren (grijs) en de uitgelichte spier (koraal) met oorsprong en aanhechting. */
export function Spieren({
  pose, ankers, uitgelicht, meedoen, fractie, punt = (p) => p, gestippeld = [],
}: {
  pose: Pose;
  ankers: Record<string, SpierAnkers>;
  uitgelicht: string;
  meedoen: RigProps["meedoen"];
  fractie: number;
  punt?: (p: Punt) => Punt;
  /** rigSpierId's van spieren die vóór het getekende vlak lopen: gestippeld, met "(voorkant)" bij de uitgelichte. */
  gestippeld?: string[];
}) {
  const lijst = meedoen.some((m) => m.rigSpierId === uitgelicht)
    ? meedoen
    : [...meedoen, { rigSpierId: uitgelicht, rol: "hoofdbeweger" as const }];
  const zichtbaar = lijst.filter((m) => ankers[m.rigSpierId]);
  const volgorde = [...zichtbaar.filter((m) => m.rigSpierId !== uitgelicht), ...zichtbaar.filter((m) => m.rigSpierId === uitgelicht)];
  const u = ankers[uitgelicht];
  return (
    <g>
      {volgorde.map((m) => {
        const a = ankers[m.rigSpierId];
        const o = punt(ankerPositie(pose, a.oorsprong));
        const i = punt(ankerPositie(pose, a.aanhechting));
        const isU = m.rigSpierId === uitgelicht;
        const act = activatie(fractie, m.rol);
        const stip = gestippeld.includes(m.rigSpierId);
        return (
          <path
            key={m.rigSpierId}
            data-spier={m.rigSpierId}
            data-uitgelicht={isU ? "true" : "false"}
            d={spierPad(o, i, act)}
            fill={isU ? KORAAL : GRIJS}
            fillOpacity={isU ? (stip ? 0.25 + 0.5 * act : 0.35 + 0.65 * act) : stip ? 0.25 : 0.45}
            stroke={isU ? "#9c3a1a" : stip ? GRIJS : "none"}
            strokeWidth={isU || stip ? 1 : 0}
            strokeDasharray={stip ? "4 3" : undefined}
          />
        );
      })}
      {u && gestippeld.includes(uitgelicht) && (
        <text
          x={(punt(ankerPositie(pose, u.oorsprong)).x + punt(ankerPositie(pose, u.aanhechting)).x) / 2 + 10}
          y={(punt(ankerPositie(pose, u.oorsprong)).y + punt(ankerPositie(pose, u.aanhechting)).y) / 2 - 10}
          fontSize={11}
          fill="#7a2e16"
          stroke="#fff"
          strokeWidth={3}
          paintOrder="stroke"
        >
          (voorkant)
        </text>
      )}
      {u && (
        <>
          <AnkerStip p={punt(ankerPositie(pose, u.oorsprong))} weg={punt(ankerPositie(pose, u.aanhechting))} label="oorsprong" />
          <AnkerStip p={punt(ankerPositie(pose, u.aanhechting))} weg={punt(ankerPositie(pose, u.oorsprong))} label="aanhechting" />
        </>
      )}
    </g>
  );
}
