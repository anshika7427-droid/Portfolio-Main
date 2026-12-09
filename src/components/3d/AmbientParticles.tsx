import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AmbientParticlesProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface ParticleSpec {
  position: [number, number, number];
  scale: number;
  speed: number;
  phase: number;
  variant: 'cream' | 'grey' | 'burgundy';
}

export function AmbientParticles({ scrollProgressRef }: AmbientParticlesProps) {
  const groupRef = useRef<THREE.Group>(null);

  const particles = useMemo<ParticleSpec[]>(() => {
    const items: ParticleSpec[] = [];
    // Deterministic architectural distribution
    for (let i = 0; i < 36; i++) {
      const angle = (i / 36) * Math.PI * 2 * 2.3;
      const radius = 2.8 + ((i * 17) % 10) * 0.35;
      const x = Math.cos(angle) * radius;
      const y = (((i * 29) % 20) - 10) * 0.38;
      const z = -3.0 - ((i * 13) % 8) * 0.55;
      const variant: ParticleSpec['variant'] =
        i % 7 === 0 ? 'burgundy' : i % 3 === 0 ? 'grey' : 'cream';

      items.push({
        position: [x, y, z],
        scale: 0.026 + ((i * 7) % 5) * 0.01,
        speed: 0.25 + ((i * 11) % 6) * 0.08,
        phase: i * 0.65,
        variant,
      });
    }
    return items;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;
    const scrollOffset = scroll * 0.45;
    groupRef.current.rotation.y += delta * 0.025;
    groupRef.current.position.y = THREE.MathUtils.lerp(
      groupRef.current.position.y,
      -scrollOffset + Math.sin(t * 0.3) * 0.08,
      1 - Math.exp(-delta * 3)
    );
    // Recede particles softly behind fog past Hero
    const targetZ = scroll < 0.12 ? 0 : -1.8;
    groupRef.current.position.z = THREE.MathUtils.lerp(
      groupRef.current.position.z,
      targetZ,
      1 - Math.exp(-delta * 3.5)
    );
  });

  return (
    <group ref={groupRef}>
      {particles.map((p, idx) => (
        <mesh
          key={idx}
          position={p.position}
          rotation={[p.phase, p.phase * 0.5, 0]}
          scale={p.scale}
        >
          {p.variant === 'burgundy' ? (
            <octahedronGeometry args={[1, 0]} />
          ) : (
            <boxGeometry args={[1, 1, 1]} />
          )}
          <meshStandardMaterial
            color={
              p.variant === 'burgundy'
                ? '#5C1A26'
                : p.variant === 'grey'
                  ? '#8C8A85'
                  : '#EAE0D5'
            }
            roughness={p.variant === 'burgundy' ? 0.22 : 0.65}
            metalness={p.variant === 'grey' ? 0.55 : 0.08}
            transparent
            opacity={p.variant === 'burgundy' ? 0.52 : 0.42}
          />
        </mesh>
      ))}
    </group>
  );
}
