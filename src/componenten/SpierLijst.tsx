import { useMemo, useState } from "react";
import { getSpier, regios, spierenInRegio, type Regio } from "../data";

export function SpierLijst({
  geselecteerdId,
  keuzeNr = 0,
  onKies,
}: {
  geselecteerdId: string | null;
  /** Telt op bij elke keuze, ook als dezelfde spier opnieuw gekozen wordt (bv. via de zoeker). */
  keuzeNr?: number;
  onKies: (spierId: string) => void;
}) {
  const groepen = useMemo(
    () => regios.map((r) => ({ ...r, spieren: spierenInRegio(r.id) })).filter((r) => r.spieren.length > 0),
    [],
  );
  const [open, setOpen] = useState<Regio>("arm");
  const [vorige, setVorige] = useState<{ id: string | null; nr: number }>({ id: null, nr: 0 });

  // Een (nieuwe of herhaalde) keuze in een andere regio opent die regio (tijdens het renderen bijstellen, zonder effect).
  if (geselecteerdId !== vorige.id || keuzeNr !== vorige.nr) {
    setVorige({ id: geselecteerdId, nr: keuzeNr });
    const regio = geselecteerdId ? getSpier(geselecteerdId)?.regio : undefined;
    if (regio && regio !== open) setOpen(regio);
  }

  return (
    <nav aria-label="Spieren" className="flex flex-col gap-1">
      {groepen.map((g) => {
        const isOpen = g.id === open;
        return (
          <div key={g.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(g.id)}
              className={`flex w-full items-center justify-between rounded-md border px-2.5 py-1 text-left text-xs font-semibold transition-colors ${
                isOpen ? "border-stone-400 bg-white text-stone-900" : "border-stone-300 bg-white/80 text-stone-600 hover:border-[#D85A30]"
              }`}
            >
              <span>{g.naam}</span>
              <span className="font-normal text-stone-500">{g.spieren.length}</span>
            </button>
            {isOpen && (
              <div className="mt-1 flex max-h-[42vh] flex-wrap gap-1.5 overflow-y-auto">
                {g.spieren.map((s) => {
                  const aan = s.id === geselecteerdId;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={aan}
                      onClick={() => onKies(s.id)}
                      className={`rounded-md border px-2.5 py-1 text-left text-xs leading-tight transition-colors ${
                        aan ? "border-[#D85A30] bg-[#D85A30] text-white" : "border-stone-300 bg-white/90 text-stone-800 hover:border-[#D85A30]"
                      }`}
                    >
                      <span data-latijn className="block font-medium">{s.latijn}</span>
                      <span className={`block ${aan ? "text-white/85" : "text-stone-500"}`}>{s.nederlands}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
