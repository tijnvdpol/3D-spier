import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Foutgrens } from "./componenten/Foutgrens";
import type { Focus } from "./componenten/camera";
import { Lichaam3D } from "./componenten/Lichaam3D";
import { SpierLijst } from "./componenten/SpierLijst";
import { SpierZoeker } from "./componenten/SpierZoeker";
import { SpierPaneel } from "./componenten/SpierPaneel";
import type { Zoekresultaat } from "./data/zoeken";
import { aantalSpieren, basisNaam, type Aanzicht, deelIdVoorMesh, getSpier, meshesVoorSpier, rollenVan, spierVoorMesh, type Selectie } from "./data";

type Actief = { bewegingId: string; deelId?: string } | null;

/** Hoe ver (px) het element `binnen` vanaf de linkerrand van `vak` reikt; volgt het formaat van beide. */
function useBedektLinks() {
  const vak = useRef<HTMLElement>(null);
  const binnen = useRef<HTMLDivElement>(null);
  const [bedekt, setBedekt] = useState(0);
  useEffect(() => {
    const v = vak.current, b = binnen.current;
    if (!v || !b || typeof ResizeObserver === "undefined") return;
    const meet = () => setBedekt(Math.round(b.getBoundingClientRect().right - v.getBoundingClientRect().left));
    const ro = new ResizeObserver(meet);
    ro.observe(v);
    ro.observe(b);
    meet();
    return () => ro.disconnect();
  }, []);
  return { vak, binnen, bedekt };
}

export default function App() {
  const [selectie, setSelectie] = useState<Selectie>(null);
  const [actief, setActief] = useState<Actief>(null);
  const [doorzichtig, setDoorzichtig] = useState<Set<string>>(() => new Set());
  const [focus, setFocus] = useState<Focus | null>(null);
  /** Telt elke spierkeuze, zodat de spierlijst ook bij dezelfde spier zijn regio weer opent. */
  const [keuzeNr, setKeuzeNr] = useState(0);
  const lijstVak = useBedektLinks();

  const kiesSpier = useCallback((spierId: string, deelId?: string) => {
    const spier = getSpier(spierId);
    if (!spier) return;
    const rollen = rollenVan(spier);
    const rol = (deelId && rollen.find((r) => r.deelId === deelId)) || rollen[0];
    setSelectie({ soort: "spier", spierId });
    setKeuzeNr((n) => n + 1);
    setActief(rol ? { bewegingId: rol.beweging, deelId: rol.deelId } : null);
  }, []);

  /** Kiezen via lijst of zoeker: de camera vliegt erheen en de spier wordt weer zichtbaar. */
  const kiesMetFocus = useCallback(
    (basisnamen: string[], aanzicht?: Aanzicht) => {
      setDoorzichtig((d) => (basisnamen.some((n) => d.has(n)) ? new Set([...d].filter((n) => !basisnamen.includes(n))) : d));
      setFocus((f) => ({ basisnamen, aanzicht, volgnummer: (f?.volgnummer ?? 0) + 1 }));
    },
    [],
  );

  const kiesUitLijst = useCallback(
    (spierId: string) => {
      const spier = getSpier(spierId);
      if (!spier) return;
      kiesSpier(spierId);
      kiesMetFocus(meshesVoorSpier(spier), spier.aanzicht);
    },
    [kiesSpier, kiesMetFocus],
  );

  const opKlik = useCallback(
    (zaNaam: string) => {
      const spier = spierVoorMesh(zaNaam);
      if (spier) kiesSpier(spier.id, deelIdVoorMesh(zaNaam));
      else {
        setSelectie({ soort: "onbekend", zaNaam });
        setActief(null);
      }
    },
    [kiesSpier],
  );

  const opZoekKies = useCallback(
    (r: Zoekresultaat) => {
      if (r.soort === "spier") kiesUitLijst(r.spierId);
      else {
        setSelectie({ soort: "onbekend", zaNaam: r.basisNaam });
        setActief(null);
        kiesMetFocus([r.basisNaam]);
      }
    },
    [kiesUitLijst, kiesMetFocus],
  );

  const geselecteerd = useMemo(() => {
    if (selectie?.soort === "spier") {
      const spier = getSpier(selectie.spierId);
      return new Set(spier ? meshesVoorSpier(spier) : []);
    }
    if (selectie?.soort === "onbekend") return new Set([basisNaam(selectie.zaNaam)]);
    return new Set<string>();
  }, [selectie]);

  const maakDoorzichtig = useCallback(() => {
    if (geselecteerd.size === 0) return;
    setDoorzichtig((d) => new Set([...d, ...geselecteerd]));
    setSelectie(null);
    setActief(null);
  }, [geselecteerd]);

  return (
    <div className="grid h-screen grid-cols-[minmax(0,1fr)_minmax(380px,40%)] overflow-hidden bg-[#F7F4EE] text-stone-900">
      <main ref={lijstVak.vak} className="relative min-h-0">
        <Foutgrens
          terugval={
            <div className="flex h-full items-center justify-center p-8 text-center text-stone-600">
              <p>3D-model kon niet laden — kies een spier in de lijst.</p>
            </div>
          }
        >
          <Lichaam3D
            geselecteerd={geselecteerd}
            doorzichtig={doorzichtig}
            focus={focus}
            onKlik={opKlik}
            bedektLinks={lijstVak.bedekt}
          />
        </Foutgrens>
        <div className="pointer-events-none absolute inset-x-0 top-0 p-3">
          <h1 className="mb-2 text-lg font-semibold text-stone-800">
            Spierfunctie <span className="font-normal text-stone-500">· schouder en arm</span>
          </h1>
          <div ref={lijstVak.binnen} className="pointer-events-auto flex max-w-md flex-col gap-2">
            <SpierZoeker onKies={opZoekKies} />
            <SpierLijst
              geselecteerdId={selectie?.soort === "spier" ? selectie.spierId : null}
              keuzeNr={keuzeNr}
              onKies={kiesUitLijst}
            />
          </div>
        </div>
        {doorzichtig.size > 0 && (
          <button
            type="button"
            onClick={() => setDoorzichtig(new Set())}
            className="absolute top-3 right-3 rounded-md border border-stone-300 bg-white/95 px-2.5 py-1.5 text-sm shadow hover:border-[#D85A30]"
          >
            Alles zichtbaar ({aantalSpieren(doorzichtig)})
          </button>
        )}
        <p className="pointer-events-none absolute bottom-2 left-3 text-xs text-stone-500">Bron: Z-Anatomy – CC BY-SA 4.0</p>
        <p className="pointer-events-none absolute right-3 bottom-2 text-xs text-stone-400">slepen = draaien · scrollen = zoomen · klik = spier kiezen</p>
      </main>
      <aside className="min-h-0 overflow-y-auto border-l border-stone-200 bg-white">
        <SpierPaneel
          selectie={selectie}
          actieveBeweging={actief?.bewegingId ?? null}
          actiefDeel={actief?.deelId}
          onKiesBeweging={(bewegingId, deelId) => setActief({ bewegingId, deelId })}
          onMaakDoorzichtig={maakDoorzichtig}
        />
      </aside>
    </div>
  );
}
