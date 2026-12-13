import { ankersSchouderblad } from "./ankers";
import { schouderbladPose, WERVELKOLOM } from "./geometrie";
import { Bot, BOT, BOTRAND, klem, KORAAL, Spieren, type RigProps } from "./gedeeld";

/** Voorzijde van het schouderblad: deze spieren lopen vóór het getekende vlak. */
const VOORKANT = ["pectoralis-minor", "serratus-anterior"];
const MAX: Record<"elevatie" | "retractie" | "rotatie", number> = { elevatie: 30, retractie: 25, rotatie: 60 };
const NAAM = { elevatie: "elevatie", retractie: "retractie", rotatie: "rotatie" } as const;

/** Achteraanzicht van de rechterkant van de rug. De hoek is de echte bewegingshoek; de tekening draait het schouderblad bij
 *  rotatie maar half zo ver (zie ZICHTBARE_ROTATIE), want het kantelt ook naar achteren. */
export function SchouderbladRig({ as, hoek, uitgelicht, meedoen, fractie }: RigProps & { as: "elevatie" | "retractie" | "rotatie" }) {
  const pose = schouderbladPose({ [as]: hoek });
  const f = fractie ?? klem(Math.abs(hoek) / MAX[as]);
  const { acromion: a, angulusSuperior: s, angulusInferior: i } = pose;
  // De spina scapulae loopt van de wortel (t 0.2 op de binnenrand) naar het acromion.
  const wortel = { x: s.x + (i.x - s.x) * 0.2 + 3, y: s.y + (i.y - s.y) * 0.2 };
  const kop = { x: a.x + 2, y: a.y + 20 };
  return (
    <svg viewBox="0 0 320 260" role="img" aria-label={`Rug van achteren, schouderblad ${NAAM[as]} ${Math.round(hoek)}°`} className="h-full w-full">
      <text x={310} y={252} fontSize={11} textAnchor="end" fill="#6b7280">buitenkant →</text>
      {/* ribbenomtrek */}
      <path d="M 150 36 C 235 36, 255 90, 252 140 C 250 190, 215 228, 150 232" fill="#F5F1EA" stroke="#E2DACB" strokeWidth={1.5} />
      {/* wervelkolom */}
      <Bot van={WERVELKOLOM[0]} naar={WERVELKOLOM[1]} dik={9} />
      {Array.from({ length: 16 }, (_, n) => (
        <line key={n} x1={144} y1={8 + n * 15} x2={156} y2={8 + n * 15} stroke={BOTRAND} strokeWidth={1} />
      ))}
      <text x={141} y={248} fontSize={10} textAnchor="end" fill="#6b7280">wervelkolom</text>
      {/* humerus */}
      <Bot van={kop} naar={{ x: kop.x + 3, y: kop.y + 62 }} dik={12} />
      {/* schouderblad: driehoek met de spina scapulae */}
      <polygon points={`${s.x},${s.y} ${i.x},${i.y} ${a.x},${a.y}`} fill={BOT} stroke={BOTRAND} strokeWidth={1.5} strokeLinejoin="round" />
      <line x1={wortel.x} y1={wortel.y} x2={a.x} y2={a.y} stroke={BOTRAND} strokeWidth={3} strokeLinecap="round" />
      <Spieren pose={pose} ankers={ankersSchouderblad} uitgelicht={uitgelicht} meedoen={meedoen} fractie={klem(f)} gestippeld={VOORKANT} />
      {/* Legenda linksboven (links van de wervelkolom is de tekening leeg), zodat hij niet tussen de ankerlabels staat. */}
      {VOORKANT.includes(uitgelicht) && (
        <g data-legenda="voorkant">
          <line x1={10} y1={15} x2={30} y2={15} stroke={KORAAL} strokeWidth={2} strokeDasharray="4 3" />
          <text x={35} y={19} fontSize={11} fill="#7a2e16">(voorkant)</text>
          <text x={10} y={33} fontSize={10} fill="#6b7280">vóór het schouderblad</text>
        </g>
      )}
    </svg>
  );
}
