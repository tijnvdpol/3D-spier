import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, type ThreeEvent } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import { Mesh, MeshStandardMaterial, type Object3D } from "three";
import { kleurVoorMesh } from "./kleuren";

const MODEL = "/models/lichaam.glb";

type Info = { zaNaam: string; systeem: "spier" | "bot" };

/** De GLTFLoader zet extras in userData van de node; bij meerdere primitieven is dat de ouder-groep. */
function infoVan(obj: Object3D | null): Info | undefined {
  for (let o = obj; o; o = o.parent) {
    const { zaNaam, systeem } = o.userData as Partial<Info>;
    if (zaNaam && (systeem === "spier" || systeem === "bot")) return { zaNaam, systeem };
  }
  return undefined;
}

type Props = { geselecteerd: Set<string>; onKlik: (zaNaam: string) => void };

function Geladen({ onGeladen }: { onGeladen: () => void }) {
  useEffect(onGeladen, [onGeladen]);
  return null;
}

function Model({ geselecteerd, onKlik }: Props) {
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
        mat = new MeshStandardMaterial({ roughness: info.systeem === "bot" ? 0.8 : 0.6, metalness: 0 });
        mat.userData.eigen = true;
        o.material = mat;
      }
      lijst.push({ mesh: o, info, mat });
    });
    return lijst;
  }, [scene]);

  useEffect(() => {
    for (const { info, mat } of meshes) {
      const { kleur, dekking } = kleurVoorMesh(info, geselecteerd);
      mat.color.set(kleur);
      mat.opacity = dekking;
      mat.transparent = dekking < 1;
      mat.depthWrite = dekking === 1;
      mat.needsUpdate = true;
    }
  }, [meshes, geselecteerd]);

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
    for (const hit of e.intersections) {
      const info = infoVan(hit.object);
      if (info?.systeem === "spier") {
        onKlik(info.zaNaam);
        return;
      }
    }
  };

  return <primitive object={scene} onPointerDown={opNeer} onPointerUp={opOp} />;
}

export function Lichaam3D({ geselecteerd, onKlik }: Props) {
  const [geladen, setGeladen] = useState(false);
  const klaar = useMemo(() => () => setGeladen(true), []);
  return (
    <div className="relative h-full w-full">
      <Canvas
        camera={{ position: [-0.95, 1.45, 1.05], fov: 35, near: 0.01, far: 20 }}
        dpr={[1, 2]}
        className="h-full w-full touch-none"
      >
        <color attach="background" args={["#F7F4EE"]} />
        <hemisphereLight args={["#ffffff", "#c9bfae", 0.9]} />
        <directionalLight position={[-2, 3, 3]} intensity={1.6} />
        <directionalLight position={[2, 1, -2]} intensity={0.5} />
        {/* Suspense-fallback binnen het canvas is leeg; de tekst staat als overlay erboven (zie hieronder). */}
        <Suspense fallback={null}>
          <Model geselecteerd={geselecteerd} onKlik={onKlik} />
          <Geladen onGeladen={klaar} />
        </Suspense>
        <OrbitControls target={[-0.2, 1.2, 0]} enableDamping minDistance={0.3} maxDistance={4} />
      </Canvas>
      {!geladen && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="rounded bg-white/90 px-3 py-1.5 text-sm text-stone-700 shadow">Lichaam laden…</div>
        </div>
      )}
    </div>
  );
}
