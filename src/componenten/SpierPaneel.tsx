import { basisNaam, getBeweging, getSpier, naamVoorMesh, rigSpierId, rollenVan, type Selectie } from "../data";
import { BewegingSpeler } from "./BewegingSpeler";

type Props = {
  selectie: Selectie;
  actieveBeweging: string | null;
  /** Het deel waarvan de actieve rol is (bv. "lange-kop"), of undefined voor de spier zelf. */
  actiefDeel?: string;
  onKiesBeweging: (bewegingId: string, deelId?: string) => void;
  onMaakDoorzichtig?: () => void;
};

function DoorzichtigKnop({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="shrink-0 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-sm hover:border-[#D85A30]"
    >
      Maak doorzichtig
    </button>
  );
}

export function SpierPaneel({ selectie, actieveBeweging, actiefDeel, onKiesBeweging, onMaakDoorzichtig }: Props) {
  if (!selectie) {
    return (
      <div className="flex h-full items-center justify-center p-8 text-center text-stone-500">
        <p className="text-lg">Klik op een spier om te zien wat hij doet</p>
      </div>
    );
  }

  const spier = selectie.soort === "spier" ? getSpier(selectie.spierId) : undefined;
  if (!spier || spier.status === "alleen-naam") {
    const mesh = !spier && selectie.soort === "onbekend" ? naamVoorMesh(selectie.zaNaam) : undefined;
    const engels = !spier && selectie.soort === "onbekend" ? basisNaam(selectie.zaNaam) : undefined;
    const naam = spier ? spier.latijn : (mesh?.latijn ?? engels ?? "");
    return (
      <div className="p-5">
        <h2 className="text-xl font-semibold text-stone-900">{naam}</h2>
        {spier && <p className="text-stone-600">{spier.nederlands}</p>}
        {mesh && <p className="text-sm text-stone-500">{mesh.engels}</p>}
        <p className="mt-3 inline-block rounded bg-stone-100 px-2 py-1 text-sm text-stone-600">Nog niet uitgewerkt</p>
        {onMaakDoorzichtig && (
          <div className="mt-3">
            <DoorzichtigKnop onClick={onMaakDoorzichtig} />
          </div>
        )}
      </div>
    );
  }

  const rollen = rollenVan(spier);
  const uitgelicht = rigSpierId(spier.id, actiefDeel);

  return (
    <article className="space-y-3 p-4 text-[15px] leading-snug text-stone-800">
      <header>
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-xl font-semibold text-stone-900">{spier.latijn}</h2>
          {onMaakDoorzichtig && <DoorzichtigKnop onClick={onMaakDoorzichtig} />}
        </div>
        <p className="text-stone-600">
          <span>{spier.nederlands}</span>
          <span className="text-stone-400"> — </span>
          <span>{spier.vorm} · {spier.gewrichten} {spier.gewrichten === 1 ? "gewricht" : "gewrichten"}</span>
        </p>
        {spier.status === "concept" && (
          <p className="mt-1 inline-block rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">nog niet gecontroleerd</p>
        )}
      </header>

      {actieveBeweging && <BewegingSpeler bewegingId={actieveBeweging} uitgelicht={uitgelicht} />}

      <section>
        <h3 id="kop-bewegingen" className="mb-1 text-sm font-semibold uppercase tracking-wide text-stone-500">Bewegingen</h3>
        <ul aria-labelledby="kop-bewegingen" className="flex flex-wrap gap-1.5">
          {rollen.map((r) => {
            const aan = r.beweging === actieveBeweging && r.deelId === actiefDeel;
            return (
              <li key={`${r.beweging}-${r.deelId ?? ""}`}>
                <button
                  type="button"
                  aria-pressed={aan}
                  onClick={() => onKiesBeweging(r.beweging, r.deelId)}
                  className={`rounded-md border px-2.5 py-1 text-left text-sm leading-tight ${
                    aan ? "border-[#D85A30] bg-[#FBE9E2]" : "border-stone-300 bg-white hover:border-[#D85A30]"
                  }`}
                >
                  <span className="font-medium">{getBeweging(r.beweging)?.naam ?? r.beweging}</span>
                  <span className="block text-xs text-stone-500">
                    {r.rol}
                    {r.deelNaam && ` · ${r.deelNaam}`}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="space-y-1.5">
        <p><strong>Oorsprong:</strong> {spier.oorsprong}</p>
        <p><strong>Aanhechting:</strong> {spier.aanhechting}</p>
        <p>{spier.uitleg}</p>
      </section>

      <section>
        <h3 className="mb-1 text-sm font-semibold uppercase tracking-wide text-stone-500">Oefeningen</h3>
        <ul className="list-disc space-y-0.5 pl-5">
          {spier.oefeningen.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </section>

      <details className="text-sm text-stone-600">
        <summary className="cursor-pointer font-semibold">Bronnen</summary>
        <ul className="mt-1 list-disc pl-5">
          {spier.bronnen.map((b) => (
            <li key={b}><a href={b} target="_blank" rel="noreferrer" className="underline">{b}</a></li>
          ))}
        </ul>
      </details>
    </article>
  );
}
