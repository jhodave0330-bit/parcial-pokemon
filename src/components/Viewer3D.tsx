import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import useStore, { type StoreState } from '@/store/useStore';
import Pokeball from '@/three/Pokeball';
import PokemonBillboard from '@/three/PokemonBillboard';
import { Suspense, useEffect, useMemo, useRef, useState } from 'react';

function playSummonSound() {
  // Simple WebAudio "whoosh" without external files
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.25);
  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.6);
}

export default function Viewer3D() {
  const selected = useStore((s: StoreState) => s.selected);
  const invokedIds = useStore((s: StoreState) => s.invokedIds);
  const lastInvokedRef = useRef<number | null>(null);
  const controlsRef = useRef<any>(null);
  const [focus, setFocus] = useState(false);
  const isSummoned = selected && invokedIds.has(selected.id);

  useEffect(() => {
    if (selected && invokedIds.has(selected.id) && lastInvokedRef.current !== selected.id) {
      lastInvokedRef.current = selected.id;
      try { playSummonSound(); } catch (e) { /* ignore audio errors */ }
      setFocus(true);
    }
  }, [selected, invokedIds]);

  function FocusRig({ active }: { active: boolean }) {
  const { camera, size } = useThree();
    const target = useMemo(() => ({ x: 0, y: 1.1, z: 0 }), []);
    // We compute a distance that frames a ~1.0m tall billboard with margin
    const desired = useMemo(() => ({ x: 0, y: 1.3, z: 4.2 }), []);
    useFrame((_, delta) => {
      if (!active) return;
  // Compute required distance to fit object height/width with margin
  const margin = 1.2; // 20% extra around the subject
      const objectHeight = 1.0 * margin;
      const objectWidth = 1.0 * margin;
  const cam = camera as THREE.PerspectiveCamera;
  const fov = (cam.fov * Math.PI) / 180;
      const heightDist = (objectHeight / 2) / Math.tan(fov / 2);
      const aspect = size.width / size.height;
      const widthDist = (objectWidth / 2) / (Math.tan(fov / 2) * aspect);
      const fitDist = Math.max(heightDist, widthDist);
      const desiredZ = Math.max(3.2, Math.min(7.5, fitDist));

      const f = Math.min(1, delta * 4);
      camera.position.x += (desired.x - camera.position.x) * f;
      camera.position.y += (desired.y - camera.position.y) * f;
      camera.position.z += (desiredZ - camera.position.z) * f;
      if (controlsRef.current) {
        const t = controlsRef.current.target;
        const tf = Math.min(1, delta * 6);
        t.x += (target.x - t.x) * tf;
        t.y += (target.y - t.y) * tf;
        t.z += (target.z - t.z) * tf;
        controlsRef.current.update();
      }
    });
    return null;
  }

  return (
    <Canvas
      camera={{ position: [0, 1.1, 4.2], fov: 50 }}
      dpr={[1, 1.25]}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
  <ambientLight intensity={0.7} />
  <directionalLight position={[5, 8, 5]} intensity={0.9} />
  {!isSummoned && <Pokeball position={[0, 0.0, -0.25]} />}
      <Suspense fallback={null}>
        {isSummoned && <PokemonBillboard id={selected.id} />}
      </Suspense>
      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={2.5}
        maxDistance={8}
        minPolarAngle={0.05}
        maxPolarAngle={Math.PI - 0.05}
      />
      <FocusRig active={focus} />
    </Canvas>
  );
}
