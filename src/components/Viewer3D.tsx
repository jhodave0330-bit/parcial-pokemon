import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import useStore, { type StoreState } from '../store/useStore';
import Pokeball from '../three/Pokeball';
import PokemonBillboard from '../three/PokemonBillboard';
import { useEffect, useRef } from 'react';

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

  useEffect(() => {
    if (selected && invokedIds.has(selected.id) && lastInvokedRef.current !== selected.id) {
      lastInvokedRef.current = selected.id;
  try { playSummonSound(); } catch (e) { /* ignore audio errors */ }
    }
  }, [selected, invokedIds]);

  return (
    <Canvas camera={{ position: [0, 1.2, 3.2], fov: 45 }} shadows>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={0.8} castShadow />
      <Pokeball position={[0, 0, 0]} />
      {selected && invokedIds.has(selected.id) && <PokemonBillboard id={selected.id} />}
      <Environment preset="city" />
      <OrbitControls enablePan={false} />
    </Canvas>
  );
}
