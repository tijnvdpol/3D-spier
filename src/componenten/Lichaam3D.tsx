import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Box3, Mesh, MeshStandardMaterial, PerspectiveCamera, Vector3 } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { basisNaam } from "../data";
import { beeldVerschuiving, cameraDoel, kiesKant, zetBeeldVerschuiving, type Focus, type V3 } from "./camera";
import { kleurVoorMesh } from "./kleuren";
import { infoVan, spierUitTreffers, type MeshInfo as Info } from "./treffer";

const MODEL = "/models/lichaam.glb";

type Props = {
  geselecteerd: Set<string>;
  doorzichtig: Set<string>;
  focus: Focus | null;
  onKlik: (zaNaam: string) => void;
  /** Hoe ver (px) de spierlijst vanaf de linkerrand over het canvas ligt. */
  bedektLinks?: number;
};

const VLUCHT_SECONDEN = 0.8;
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
/** aandeelVan: hoeveel van de beeldverschuiving (0–1) er bij het begin van de vlucht al was. */
type Vlucht = { van: { positie: V3; doel: V3 }; naar: { positie: V3; doel: V3 }; t: number; aandeelVan: number };

/** Zet kleur en dekking op de eigen materialen. Los van de component: de materialen zijn three.js-objecten die we
 *  bewust muteren (een nieuw materiaal per selectie zou elke keer alle shaders opnieuw laten bouwen). */
function kleurMaterialen(
  meshes: ReadonlyArray<{ info: Info; mat: MeshStandardMaterial }>,
  geselecteerd: Set<string>,
  doorzichtig: Set<string>,
) {
  for (const { info, mat } of meshes) {
    const { kleur, dekking } = kleurVoorMesh(info, geselecteerd, doorzichtig);
    mat.color.set(kleur);
    mat.opacity = dekking;
    mat.transparent = dekking < 1;
    mat.depthWrite = dekking === 1;
    mat.needsUpdate = true;
  }
}

function Geladen({ onGeladen }: { onGeladen: () => void }) {
  useEffect(onGeladen, [onGeladen]);
  return null;
}

function Model({ geselecteerd, doorzichtig, focus, onKlik, bedektLinks = 0 }: Props) {
  const { scene } = useGLTF(MODEL, false, true);

  // Eén eigen materiaal per mesh, zodat we elke mesh los kunnen kleuren.
  const meshes = useMemo(() => {
    const lijst: Array<{ mesh: Mesh; info: Info; mat: MeshStandardMaterial }> = [];
    scene.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const info = infoVan(o);
      if (!info) return;
      // Idempotent: StrictMode roept useMemo twee keer aan, en useGLTF deelt de scene tussen mounts.
      let mat = o.material as MeshStandardMaterial;
      if (!(mat instanceof MeshStandardMaterial && mat.userData.eigen)) {
        mat = new MeshStandardMaterial({ roughness: info.systeem === "spier" ? 0.6 : 0.8, metalness: 0 });
        mat.userData.eigen = true;
        o.material = mat;
      }
      lijst.push({ mesh: o, info, mat });
    });
    return lijst;
  }, [scene]);

  const { camera } = useThree();
  const { width, height } = useThree((st) => st.size);
  const controls = useThree((st) => st.controls) as OrbitControlsImpl | null;
  const vlucht = useRef<Vlucht | null>(null);

  // Na de eerste keuze uit lijst of zoeker staat het draaipunt (de gekozen spier) midden in het vrije deel rechts van
  // de spierlijst, niet eronder. Het startbeeld blijft zoals het was: de verschuiving groeit mee met de eerste vlucht.
  const aandeel = useRef(0);
  const volleDx = beeldVerschuiving(width, bedektLinks);
  const beeld = useRef({ width, height, volleDx });
  useLayoutEffect(() => {
    beeld.current = { width, height, volleDx };
    if (camera instanceof PerspectiveCamera) zetBeeldVerschuiving(camera, width, height, aandeel.current * volleDx);
  }, [camera, width, height, volleDx]);

  // Bij een nieuw volgnummer: bereken de box van de gekozen kant en start de vlucht.
  const laatsteNr = useRef(0);
  useEffect(() => {
    if (!focus || focus.volgnummer === laatsteNr.current || !controls) return;
    laatsteNr.current = focus.volgnummer;
    const namen = new Set(focus.basisnamen);
    const kandidaten = meshes.filter((m) => namen.has(basisNaam(m.info.zaNaam)));
    const kant = new Set(kiesKant(kandidaten.map((m) => m.info.zaNaam)));
    const box = new Box3();
    for (const m of kandidaten) if (kant.has(m.info.zaNaam)) box.expandByObject(m.mesh);
    if (box.isEmpty()) return;
    const huidig = {
      positie: camera.position.toArray() as V3,
      doel: controls.target.toArray() as V3,
    };
    const naar = cameraDoel({ min: box.min.toArray() as V3, max: box.max.toArray() as V3 }, huidig, focus.aanzicht);
    vlucht.current = { van: huidig, naar, t: 0, aandeelVan: aandeel.current };
  }, [focus, meshes, camera, controls]);

  // De gebruiker pakt de muis: de vlucht stopt.
  useEffect(() => {
    if (!controls) return;
    const stop = () => {
      vlucht.current = null;
    };
    controls.addEventListener("start", stop);
    return () => controls.removeEventListener("start", stop);
  }, [controls]);

  useFrame(({ camera: cam }, dt) => {
    const v = vlucht.current;
    if (!v || !controls) return;
    v.t = Math.min(1, v.t + dt / VLUCHT_SECONDEN);
    const f = ease(v.t);
    const meng = (a: V3, b: V3) => new Vector3(...a).lerp(new Vector3(...b), f);
    cam.position.copy(meng(v.van.positie, v.naar.positie));
    controls.target.copy(meng(v.van.doel, v.naar.doel));
    aandeel.current = v.aandeelVan + (1 - v.aandeelVan) * f;
    const b = beeld.current;
    if (cam instanceof PerspectiveCamera) zetBeeldVerschuiving(cam, b.width, b.height, aandeel.current * b.volleDx);
    controls.update();
    if (v.t >= 1) vlucht.current = null;
  });

  useEffect(() => kleurMaterialen(meshes, geselecteerd, doorzichtig), [meshes, geselecteerd, doorzichtig]);

  const neer = useRef<{ x: number; y: number } | null>(null);

  const opNeer = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    neer.current = { x: e.nativeEvent.clientX, y: e.nativeEvent.clientY };
  };

  const opOp = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    const start = neer.current;
    neer.current = null;
    if (!start) return;
    const verschuiving = Math.hypot(e.nativeEvent.clientX - start.x, e.nativeEvent.clientY - start.y);
    if (verschuiving >= 5) return; // draaien, geen klik
    const zaNaam = spierUitTreffers(e.intersections, doorzichtig);
    if (zaNaam) onKlik(zaNaam);
  };

  return <primitive object={scene} onPointerDown={opNeer} onPointerUp={opOp} />;
}

export function Lichaam3D({ geselecteerd, doorzichtig, focus, onKlik, bedektLinks = 0 }: Props) {
  const [geladen, setGeladen] = useState(false);
  const klaar = useMemo(() => () => setGeladen(true), []);
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [-1.1, 1.5, 1.3], fov: 35, near: 0.01, far: 20 }}
        dpr={[1, 2]}
        className="h-full w-full touch-none"
      >
        <color attach="background" args={["#F7F4EE"]} />
        <hemisphereLight args={["#ffffff", "#c9bfae", 0.9]} />
        <directionalLight position={[-2, 3, 3]} intensity={1.6} />
        <directionalLight position={[2, 1, -2]} intensity={0.5} />
        {/* Suspense-fallback binnen het canvas is leeg; de tekst staat als overlay erboven (zie hieronder). */}
        <Suspense fallback={null}>
          <Model geselecteerd={geselecteerd} doorzichtig={doorzichtig} focus={focus} onKlik={onKlik} bedektLinks={bedektLinks} />
          <Geladen onGeladen={klaar} />
        </Suspense>
        <OrbitControls makeDefault target={[-0.17, 1.2, 0]} enableDamping minDistance={0.3} maxDistance={4} />
      </Canvas>
      {!geladen && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded bg-white/90 px-3 py-1.5 text-sm text-stone-700 shadow">Lichaam laden…</div>
        </div>
      )}
    </div>
  );
}
