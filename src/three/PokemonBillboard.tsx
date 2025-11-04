import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

type Props = { id: number };

export default function PokemonBillboard({ id }: Props) {
  const artworkUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  const texture = useTexture(artworkUrl);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return (
    <group position={[0, 0.8, 0]}>
      <mesh position={[0, 0.6, 0]} receiveShadow castShadow>
        <planeGeometry args={[1.3, 1.3]} />
        <meshStandardMaterial map={texture} transparent />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.08, 32]} />
        <meshStandardMaterial color="#111827" metalness={0.2} roughness={0.8} />
      </mesh>
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.02, 24]} />
        <meshStandardMaterial color="#e11d48" metalness={0.4} roughness={0.5} />
      </mesh>
    </group>
  );
}
