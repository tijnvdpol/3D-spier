import { useEffect, useRef, useState } from "react";
import { deelnemers, getBeweging, rigSpierId, type Beweging } from "../data";
import { ArmVoorRig } from "../rigs/ArmVoorRig";
import { ArmZijRig } from "../rigs/ArmZijRig";
import type { RigProps } from "../rigs/gedeeld";
import { OnderarmRotatieRig } from "../rigs/OnderarmRotatieRig";

/** Duur van één richting (start → eind) in ms. */
const DUUR = 2500;

type Props = { bewegingId: string; uitgelicht: string /* rigSpierId */ };

export function BewegingSpeler({ bewegingId, uitgelicht }: Props) {
  const beweging = getBeweging(bewegingId);
  if (!beweging) return null;
  // Een nieuwe beweging = een verse speler: hoek terug naar bereik[0], afspelen, oude lus opgeruimd.
  return <Speler key={bewegingId} beweging={beweging} uitgelicht={uitgelicht} />;
}

/** fase 0..2: 0→1 heen, 1→2 terug. */
const fractieVan = (fase: number) => (fase <= 1 ? fase : 2 - fase);

function Speler({ beweging, uitgelicht }: { beweging: Beweging; uitgelicht: string }) {
  const [start, eind] = beweging.bereik;
  const [fase, setFase] = useState(0);
  const [speelt, setSpeelt] = useState(true);
  const faseRef = useRef(0);

  useEffect(() => {
    if (!speelt) return;
    let vorige: number | null = null;
    let id = requestAnimationFrame(function stap(nu: number) {
      if (vorige !== null) {
        faseRef.current = (faseRef.current + (nu - vorige) / DUUR) % 2;
        setFase(faseRef.current);
      }
      vorige = nu;
      id = requestAnimationFrame(stap);
    });
    return () => cancelAnimationFrame(id);
  }, [speelt]);

  const fractie = fractieVan(fase);
  const hoek = start + (eind - start) * fractie;

  const kiesHoek = (waarde: number) => {
    setSpeelt(false);
    const f = eind === start ? 0 : Math.max(0, Math.min(1, (waarde - start) / (eind - start)));
    faseRef.current = f;
    setFase(f);
  };

  const alle = deelnemers(beweging.id).map((d) => ({
    ...d,
    rigSpierId: rigSpierId(d.spier.id, d.deelId),
    naam: d.spier.latijn + (d.deelId ? ` – ${d.spier.delen?.find((x) => x.id === d.deelId)?.naam ?? d.deelId}` : ""),
  }));
  const hoofd = alle.find((d) => d.rigSpierId === uitgelicht);
  const overig = alle.filter((d) => d.rigSpierId !== uitgelicht);
  const rigProps: RigProps = {
    hoek,
    fractie,
    uitgelicht,
    meedoen: alle.map((d) => ({ rigSpierId: d.rigSpierId, rol: d.rol })),
  };

  const [min, max] = [Math.min(start, eind), Math.max(start, eind)];
  return (
    <section aria-label="Bewegingsspeler" className="rounded-lg border border-stone-200 bg-white p-2">
      <div className="text-sm font-medium text-stone-700">{beweging.naam}</div>
      <div className="mx-auto aspect-[320/260] w-full max-w-[340px]">
        {beweging.rig === "arm-zij-elleboog" && <ArmZijRig as="elleboog" {...rigProps} />}
        {beweging.rig === "arm-zij-schouder" && <ArmZijRig as="schouder" {...rigProps} />}
        {beweging.rig === "arm-voor-schouder" && <ArmVoorRig {...rigProps} />}
        {beweging.rig === "onderarm-rotatie" && <OnderarmRotatieRig {...rigProps} />}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setSpeelt((s) => !s)}
          aria-label={speelt ? "Pauzeren" : "Afspelen"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D85A30] text-white hover:bg-[#b94a25]"
        >
          {speelt ? "❚❚" : "▶"}
        </button>
        <input
          type="range"
          aria-label="Hoek"
          min={min}
          max={max}
          step={1}
          value={Math.round(hoek)}
          onChange={(e) => kiesHoek(Number(e.target.value))}
          className="w-full accent-[#D85A30]"
        />
        <span className="w-10 text-right text-sm tabular-nums text-stone-600">{Math.round(hoek)}°</span>
      </div>
      <div className="mt-1 text-sm">
        {hoofd && (
          <p data-testid="legenda-uitgelicht">
            <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#D85A30] align-middle" />
            <strong>{hoofd.naam}</strong> — {hoofd.rol}
            {hoofd.voorwaarde && <span className="text-stone-600"> · {hoofd.voorwaarde}</span>}
          </p>
        )}
        {overig.length > 0 && (
          <p data-testid="legenda-mee" className="text-stone-600">
            <span className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#9CA3AF] align-middle" />
            doen ook mee: {overig.map((d) => `${d.naam} (${d.rol})`).join(", ")}
          </p>
        )}
      </div>
    </section>
  );
}
