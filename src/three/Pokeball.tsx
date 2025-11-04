import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createPokeballTexture(size = 512) {
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  // Background white
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);
  // Top half red
  ctx.fillStyle = '#e11d48';
  ctx.fillRect(0, 0, size, size / 2);
  // Black band
  const bandH = Math.floor(size * 0.14);
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, size / 2 - bandH / 2, size, bandH);
  // Button outer
  const cx = size / 2, cy = size / 2;
  ctx.beginPath(); ctx.arc(cx, cy, size * 0.16, 0, Math.PI * 2); ctx.fillStyle = '#000000'; ctx.fill();
  // Button inner white
  ctx.beginPath(); ctx.arc(cx, cy, size * 0.12, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

type Props = {
  position?: [number, number, number];
};

export default function Pokeball({ position = [0, 0, 0] }: Props) {
  const ref = useRef<THREE.Mesh>(null!);
  const mat = useRef<THREE.MeshBasicMaterial>(null!);
  const textureRef = useRef<THREE.Texture | null>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.y = t * 0.8;
    ref.current.position.y = 0.3 + Math.sin(t * 1.6) * 0.06;
  });

  // Lazy create texture on first render (client only)
  if (!textureRef.current && typeof window !== 'undefined') {
    textureRef.current = createPokeballTexture(1024);
  }

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.45, 32, 32]} />
      {/* Use basic material to avoid lighting/shading (no "sombra") */}
      <meshBasicMaterial ref={mat} map={textureRef.current ?? undefined} />
    </mesh>
  );
}
