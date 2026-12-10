import { spierenInRegio } from "../data";

// Tot taak 6 (regio's in de lijst) toont de lijst alleen de arm.
const gesorteerd = spierenInRegio("arm");

export function SpierLijst({ geselecteerdId, onKies }: { geselecteerdId: string | null; onKies: (spierId: string) => void }) {
  return (
    <nav aria-label="Spieren van de arm" className="flex flex-wrap gap-1.5">
      {gesorteerd.map((s) => {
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
    </nav>
  );
}
