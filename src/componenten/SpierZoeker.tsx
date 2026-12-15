import { useEffect, useId, useMemo, useRef, useState } from "react";
import { zoek, type Zoekresultaat } from "../data/zoeken";

export function SpierZoeker({ onKies }: { onKies: (r: Zoekresultaat) => void }) {
  const id = useId();
  const [term, setTerm] = useState("");
  const [actief, setActief] = useState(0);
  /** Na het verlaten van het veld (klik elders) is de lijst dicht, tot het veld weer focus krijgt. */
  const [verlaten, setVerlaten] = useState(false);
  const resultaten = useMemo(() => zoek(term), [term]);
  const open = term.trim().length >= 2 && !verlaten;
  const lijstRef = useRef<HTMLUListElement>(null);

  // De actieve optie in beeld houden bij ↑/↓ (de lijst is lager dan acht resultaten). jsdom kent scrollIntoView niet.
  useEffect(() => {
    const optie = lijstRef.current?.children[actief];
    if (optie && typeof optie.scrollIntoView === "function") optie.scrollIntoView({ block: "nearest" });
  }, [actief, open, resultaten]);

  const kies = (r: Zoekresultaat) => {
    onKies(r);
    setTerm("");
    setActief(0);
  };

  const opToets = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown" && resultaten.length) {
      e.preventDefault();
      setActief((a) => Math.min(a + 1, resultaten.length - 1));
    } else if (e.key === "ArrowUp" && resultaten.length) {
      e.preventDefault();
      setActief((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      const r = resultaten[actief];
      if (r) {
        e.preventDefault();
        kies(r);
      }
    } else if (e.key === "Escape") {
      setTerm("");
      setActief(0);
    }
  };

  return (
    <div className="relative">
      <input
        type="search"
        aria-label="Zoek een spier"
        placeholder="Zoek: trapezius, lats, rotator cuff…"
        value={term}
        onChange={(e) => {
          setTerm(e.target.value);
          setActief(0);
          setVerlaten(false);
        }}
        onFocus={() => setVerlaten(false)}
        onBlur={() => setVerlaten(true)}
        onKeyDown={opToets}
        aria-controls={open && resultaten.length ? `${id}-lijst` : undefined}
        aria-activedescendant={open && resultaten.length ? `${id}-${actief}` : undefined}
        className="w-full rounded-md border border-stone-300 bg-white/95 px-2.5 py-1.5 text-sm outline-none focus:border-[#D85A30]"
      />
      {open &&
        (resultaten.length ? (
          <ul
            id={`${id}-lijst`}
            ref={lijstRef}
            role="listbox"
            aria-label="Zoekresultaten"
            // Een mousedown op de schuifbalk of een optie mag het veld de focus niet afnemen (dan sluit de lijst).
            onMouseDown={(e) => e.preventDefault()}
            className="absolute inset-x-0 top-full z-10 mt-1 max-h-64 overflow-y-auto rounded-md border border-stone-300 bg-white shadow-lg"
          >
            {resultaten.map((r, i) => (
              <li
                key={r.soort === "spier" ? r.spierId : r.basisNaam}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === actief}
                onClick={() => kies(r)}
                className={`cursor-pointer px-2.5 py-1 text-xs ${i === actief ? "bg-[#D85A30]/10" : ""}`}
              >
                <span className="block font-medium text-stone-800">{r.latijn}</span>
                {r.soort === "spier" && <span className="block text-stone-500">{r.nederlands}</span>}
              </li>
            ))}
          </ul>
        ) : (
          <p className="absolute inset-x-0 top-full z-10 mt-1 rounded-md border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-500 shadow-lg">
            Geen spier gevonden
          </p>
        ))}
    </div>
  );
}
