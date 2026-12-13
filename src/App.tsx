import { useCallback, useMemo, useState } from "react";
import { Foutgrens } from "./componenten/Foutgrens";
import { Lichaam3D } from "./componenten/Lichaam3D";
import { SpierLijst } from "./componenten/SpierLijst";
import { SpierZoeker } from "./componenten/SpierZoeker";
import { SpierPaneel } from "./componenten/SpierPaneel";
import type { Zoekresultaat } from "./data/zoeken";
import { basisNaam, deelIdVoorMesh, getSpier, meshesVoorSpier, rollenVan, spierVoorMesh, type Selectie } from "./data";

type Actief = { bewegingId: string; deelId?: string } | null;

export default function App() {
  const [selectie, setSelectie] = useState<Selectie>(null);
  const [actief, setActief] = useState<Actief>(null);

  const kiesSpier = useCallback((spierId: string, deelId?: string) => {
    const spier = getSpier(spierId);
    if (!spier) return;
    const rollen = rollenVan(spier);
    const rol = (deelId && rollen.find((r) => r.deelId === deelId)) || rollen[0];
    setSelectie({ soort: "spier", spierId });
    setActief(rol ? { bewegingId: rol.beweging, deelId: rol.deelId } : null);
  }, []);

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
      if (r.soort === "spier") kiesSpier(r.spierId);
      else {
        setSelectie({ soort: "onbekend", zaNaam: r.basisNaam });
        setActief(null);
      }
    },
    [kiesSpier],
  );

  const geselecteerd = useMemo(() => {
    if (selectie?.soort === "spier") {
      const spier = getSpier(selectie.spierId);
      return new Set(spier ? meshesVoorSpier(spier) : []);
    }
    if (selectie?.soort === "onbekend") return new Set([basisNaam(selectie.zaNaam)]);
    return new Set<string>();
  }, [selectie]);

  return (
    <div className="grid h-screen grid-cols-[minmax(0,1fr)_minmax(380px,40%)] overflow-hidden bg-[#F7F4EE] text-stone-900">
      <main className="relative min-h-0">
        <Foutgrens
          terugval={
            <div className="flex h-full items-center justify-center p-8 text-center text-stone-600">
              <p>3D-model kon niet laden — kies een spier in de lijst.</p>
            </div>
          }
        >
          <Lichaam3D geselecteerd={geselecteerd} onKlik={opKlik} />
        </Foutgrens>
        <div className="pointer-events-none absolute inset-x-0 top-0 p-3">
          <h1 className="mb-2 text-lg font-semibold text-stone-800">
            Spierfunctie <span className="font-normal text-stone-500">· schouder en arm</span>
          </h1>
          <div className="pointer-events-auto flex max-w-md flex-col gap-2">
            <SpierZoeker onKies={opZoekKies} />
            <SpierLijst geselecteerdId={selectie?.soort === "spier" ? selectie.spierId : null} onKies={(id) => kiesSpier(id)} />
          </div>
        </div>
        <p className="pointer-events-none absolute bottom-2 left-3 text-xs text-stone-500">Bron: Z-Anatomy – CC BY-SA 4.0</p>
        <p className="pointer-events-none absolute right-3 bottom-2 text-xs text-stone-400">slepen = draaien · scrollen = zoomen · klik = spier kiezen</p>
      </main>
      <aside className="min-h-0 overflow-y-auto border-l border-stone-200 bg-white">
        <SpierPaneel
          selectie={selectie}
          actieveBeweging={actief?.bewegingId ?? null}
          actiefDeel={actief?.deelId}
          onKiesBeweging={(bewegingId, deelId) => setActief({ bewegingId, deelId })}
        />
      </aside>
    </div>
  );
}
