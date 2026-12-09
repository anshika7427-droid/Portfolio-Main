import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface BackendMonolithProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  activeProjectIndex: number | null;
  centeredMode?: boolean;
  dragRotationRef?: React.MutableRefObject<{ x: number; y: number }>;
  tapPulseRef?: React.MutableRefObject<number>;
}

interface AgentNodeSpec {
  id: string;
  baseRadius: number;
  heightOffset: number;
  speed: number;
  phase: number;
  size: number;
  kind: 'burgundy-core' | 'cream-prism' | 'grey-octa' | 'burgundy-sphere';
}

const AGENT_NODES: AgentNodeSpec[] = [
  {
    id: 'scout',
    baseRadius: 1.85,
    heightOffset: 0.72,
    speed: 0.42,
    phase: 0.0,
    size: 0.22,
    kind: 'burgundy-core',
  },
  {
    id: 'investigator',
    baseRadius: 2.05,
    heightOffset: -0.32,
    speed: 0.34,
    phase: Math.PI * 0.52,
    size: 0.24,
    kind: 'cream-prism',
  },
  {
    id: 'impact',
    baseRadius: 1.72,
    heightOffset: -0.78,
    speed: 0.48,
    phase: Math.PI * 1.08,
    size: 0.21,
    kind: 'grey-octa',
  },
  {
    id: 'commander',
    baseRadius: 2.18,
    heightOffset: 0.28,
    speed: 0.31,
    phase: Math.PI * 1.58,
    size: 0.2,
    kind: 'burgundy-sphere',
  },
  {
    id: 'gateway',
    baseRadius: 1.55,
    heightOffset: 1.15,
    speed: 0.37,
    phase: Math.PI * 0.85,
    size: 0.16,
    kind: 'grey-octa',
  },
];

// Pairs of node indices connected by architectural data filaments (plus links to core)
const LINK_PAIRS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [0, 4],
  [3, 4],
];

export function BackendMonolith({
  scrollProgressRef,
  mouseRef,
  activeProjectIndex,
  centeredMode = false,
  dragRotationRef,
  tapPulseRef,
}: BackendMonolithProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const latticeRef = useRef<THREE.Mesh>(null);
  const coreAccentRef = useRef<THREE.Mesh>(null);
  const nodeRefs = useRef<(THREE.Group | null)[]>([]);
  const { size } = useThree();

  // Pre-allocated dynamic line geometry connecting orbiting nodes & central monolith
  const totalSegments = LINK_PAIRS.length + AGENT_NODES.length;
  const lineGeometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const positions = new Float32Array(totalSegments * 2 * 3);
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [totalSegments]);

  const nodePositions = useMemo(
    () => AGENT_NODES.map(() => new THREE.Vector3()),
    []
  );

  // Subtle architectural X-position choreography per scroll section on desktop
  const targetGroupPos = useRef(new THREE.Vector3(1.55, 0.05, 0));

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const t = state.clock.elapsedTime;
    const scroll = scrollProgressRef.current;
    const isMobile = size.width < 768;
    const damp = 1 - Math.exp(-delta * 4.5);

    // Choreograph monolith staging: centered in MobileHero3D, side-alternating on Desktop
    if (centeredMode) {
      targetGroupPos.current.set(0.0, 0.02, 0.0);
    } else if (isMobile) {
      targetGroupPos.current.set(
        Math.sin(scroll * Math.PI * 2) * 0.35,
        0.35 - scroll * 0.3,
        -1.0
      );
    } else {
      const xStage =
        scroll < 0.2
          ? THREE.MathUtils.lerp(1.58, -1.65, THREE.MathUtils.smoothstep(scroll, 0.05, 0.25))
          : scroll < 0.48
            ? THREE.MathUtils.lerp(-1.65, 1.65, THREE.MathUtils.smoothstep(scroll, 0.26, 0.48))
            : scroll < 0.74
              ? THREE.MathUtils.lerp(1.65, -1.55, THREE.MathUtils.smoothstep(scroll, 0.5, 0.74))
              : THREE.MathUtils.lerp(-1.55, 1.48, THREE.MathUtils.smoothstep(scroll, 0.75, 0.96));

      const yStage = Math.sin(scroll * Math.PI * 2) * 0.18;
      const zStage = activeProjectIndex !== null ? -0.45 : -0.15;
      targetGroupPos.current.set(xStage, yStage, zStage);
    }

    rootRef.current.position.lerp(targetGroupPos.current, damp);

    // Decay tap pulse smoothly for touch feedback
    let pulse = 0;
    if (tapPulseRef && tapPulseRef.current > 0.001) {
      pulse = tapPulseRef.current;
      tapPulseRef.current = THREE.MathUtils.lerp(tapPulseRef.current, 0, Math.min(delta * 4.2, 1));
    }

    // Mouse/touch-reactive tilt + auto-rotation (stronger steady auto-rotation in centered mobile stage)
    const dragX = dragRotationRef ? dragRotationRef.current.x : 0;
    const dragY = dragRotationRef ? dragRotationRef.current.y : 0;
    const autoSpin = centeredMode ? t * 0.42 : Math.sin(t * 0.22) * 0.08;

    const targetRotY =
      (centeredMode ? autoSpin + dragX + pulse * Math.PI * 1.5 : scroll * Math.PI * 1.45 + mouseRef.current.x * 0.38 + autoSpin);
    const targetRotX =
      (centeredMode ? dragY + Math.cos(t * 0.4) * 0.08 : mouseRef.current.y * -0.24 + Math.cos(t * 0.18) * 0.05 + scroll * 0.18);

    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      targetRotY,
      damp
    );
    rootRef.current.rotation.x = THREE.MathUtils.lerp(
      rootRef.current.rotation.x,
      targetRotX,
      damp
    );

    const pulseScale = 1 + pulse * 0.09;
    const targetScale = (centeredMode ? 0.88 : isMobile ? 0.72 : 1.0) * pulseScale;
    rootRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      damp
    );

    // Rotate metallic rings & wireframe lattice
    const speedBoost = activeProjectIndex !== null ? 1.55 : 1 + pulse * 2.5;
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z += delta * 0.16 * speedBoost;
      outerRingRef.current.rotation.x =
        0.55 + Math.sin(t * 0.35) * 0.12 + scroll * 0.6;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y -= delta * 0.24 * speedBoost;
      innerRingRef.current.rotation.z = -0.45 + scroll * 0.9;
    }
    if (latticeRef.current) {
      latticeRef.current.rotation.y += delta * 0.09 * speedBoost;
      latticeRef.current.rotation.x -= delta * 0.06 * speedBoost;
      const expansion = 1 + Math.sin(scroll * Math.PI) * 0.12;
      latticeRef.current.scale.setScalar(expansion);
    }

    // Subtle burgundy core glow pulse when hovering/viewing projects
    if (coreAccentRef.current) {
      const mat = coreAccentRef.current.material as THREE.MeshPhysicalMaterial;
      const targetEmissive =
        activeProjectIndex !== null ? 0.42 : 0.16 + Math.sin(t * 1.4) * 0.04;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        targetEmissive,
        damp
      );
    }

    // Update orbiting multi-agent nodes + dynamic connection lines
    const posAttr = lineGeometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const spread = 1 + Math.sin(scroll * Math.PI) * 0.14;

    AGENT_NODES.forEach((spec, idx) => {
      const angle = t * spec.speed * speedBoost + spec.phase + scroll * 1.4;
      const r = spec.baseRadius * spread;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = spec.heightOffset + Math.sin(t * 0.9 + spec.phase) * 0.16;

      nodePositions[idx].set(x, y, z);
      const nodeGroup = nodeRefs.current[idx];
      if (nodeGroup) {
        nodeGroup.position.copy(nodePositions[idx]);
        nodeGroup.rotation.y += delta * 0.65;
        nodeGroup.rotation.x += delta * 0.35;
      }
    });

    let ptr = 0;
    // Node-to-node links
    for (const [a, b] of LINK_PAIRS) {
      const va = nodePositions[a];
      const vb = nodePositions[b];
      arr[ptr++] = va.x;
      arr[ptr++] = va.y;
      arr[ptr++] = va.z;
      arr[ptr++] = vb.x;
      arr[ptr++] = vb.y;
      arr[ptr++] = vb.z;
    }

    // Node-to-monolith-core links
    for (let i = 0; i < AGENT_NODES.length; i++) {
      const v = nodePositions[i];
      arr[ptr++] = v.x;
      arr[ptr++] = v.y;
      arr[ptr++] = v.z;
      arr[ptr++] = 0;
      arr[ptr++] = AGENT_NODES[i].heightOffset * 0.35;
      arr[ptr++] = 0;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <group ref={rootRef} position={[1.55, 0.05, 0]}>
      <Float speed={1.5} rotationIntensity={0.08} floatIntensity={0.22}>
        {/* Central Architectural Monolith — Matte Warm Cream */}
        <RoundedBox
          args={[0.88, 2.35, 0.62]}
          radius={0.07}
          smoothness={4}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#F5EFE6"
            roughness={0.72}
            metalness={0.06}
          />
        </RoundedBox>

        {/* Secondary Offset Cream Slab for Layered Backend Architecture */}
        <RoundedBox
          args={[1.08, 1.38, 0.34]}
          radius={0.05}
          smoothness={4}
          position={[0.14, -0.18, -0.18]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial
            color="#EAE0D5"
            roughness={0.78}
            metalness={0.05}
          />
        </RoundedBox>

        {/* Glossy Deep Burgundy Ceramic/Glass Focal Core */}
        <RoundedBox
          ref={coreAccentRef}
          args={[0.42, 1.56, 0.72]}
          radius={0.06}
          smoothness={4}
          position={[-0.12, 0.08, 0.04]}
          castShadow
        >
          <meshPhysicalMaterial
            color="#5C1A26"
            emissive="#7A2334"
            emissiveIntensity={0.18}
            roughness={0.12}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.08}
            reflectivity={0.9}
          />
        </RoundedBox>

        {/* Precision Brushed Muted Grey Metallic Structural Rails */}
        <mesh position={[0.48, 0, 0.34]} castShadow>
          <boxGeometry args={[0.045, 2.52, 0.045]} />
          <meshStandardMaterial color="#8C8A85" metalness={0.85} roughness={0.26} />
        </mesh>
        <mesh position={[-0.48, 0, -0.34]} castShadow>
          <boxGeometry args={[0.045, 2.52, 0.045]} />
          <meshStandardMaterial color="#8C8A85" metalness={0.85} roughness={0.26} />
        </mesh>

        {/* Top & Bottom Precision Collars */}
        <mesh position={[0, 1.24, 0]} castShadow>
          <boxGeometry args={[1.06, 0.05, 0.78]} />
          <meshStandardMaterial color="#8C8A85" metalness={0.82} roughness={0.28} />
        </mesh>
        <mesh position={[0, -1.24, 0]} castShadow>
          <boxGeometry args={[1.06, 0.05, 0.78]} />
          <meshStandardMaterial color="#8C8A85" metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Brushed Metallic Orbital Rings */}
        <mesh ref={outerRingRef} rotation={[0.55, 0.2, 0]}>
          <torusGeometry args={[1.65, 0.016, 16, 96]} />
          <meshStandardMaterial color="#8C8A85" metalness={0.88} roughness={0.22} />
        </mesh>

        <mesh ref={innerRingRef} rotation={[-0.65, 0.4, -0.45]}>
          <torusGeometry args={[1.26, 0.012, 16, 84]} />
          <meshPhysicalMaterial
            color="#5C1A26"
            metalness={0.35}
            roughness={0.2}
            clearcoat={0.8}
          />
        </mesh>

        {/* Subtle Muted Grey Architectural Wireframe Lattice */}
        <mesh ref={latticeRef}>
          <icosahedronGeometry args={[1.45, 1]} />
          <meshBasicMaterial
            color="#8C8A85"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Dynamic Inter-Agent Connection Filaments */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#8C8A85" transparent opacity={0.45} />
        </lineSegments>

        {/* Floating Interconnected Multi-Agent Geometric Nodes */}
        {AGENT_NODES.map((node, idx) => (
          <group
            key={node.id}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
          >
            {node.kind === 'burgundy-core' && (
              <mesh castShadow>
                <octahedronGeometry args={[node.size, 0]} />
                <meshPhysicalMaterial
                  color="#5C1A26"
                  emissive="#7A2334"
                  emissiveIntensity={0.24}
                  roughness={0.14}
                  clearcoat={1}
                  clearcoatRoughness={0.06}
                />
              </mesh>
            )}

            {node.kind === 'cream-prism' && (
              <RoundedBox args={[node.size * 1.4, node.size * 1.4, node.size * 1.4]} radius={0.03} castShadow>
                <meshStandardMaterial color="#F5EFE6" roughness={0.55} metalness={0.08} />
              </RoundedBox>
            )}

            {node.kind === 'grey-octa' && (
              <mesh castShadow>
                <dodecahedronGeometry args={[node.size, 0]} />
                <meshStandardMaterial color="#8C8A85" metalness={0.86} roughness={0.25} />
              </mesh>
            )}

            {node.kind === 'burgundy-sphere' && (
              <mesh castShadow>
                <sphereGeometry args={[node.size, 32, 32]} />
                <meshPhysicalMaterial
                  color="#5C1A26"
                  emissive="#3D0F18"
                  emissiveIntensity={0.2}
                  roughness={0.1}
                  clearcoat={1}
                />
              </mesh>
            )}

            {/* Delicate Wireframe Halo around each Agent Node */}
            <mesh scale={1.45}>
              <octahedronGeometry args={[node.size, 0]} />
              <meshBasicMaterial
                color="#8C8A85"
                wireframe
                transparent
                opacity={0.35}
              />
            </mesh>
          </group>
        ))}
      </Float>
    </group>
  );
}
