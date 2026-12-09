import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
}

interface CameraKeyframe {
  scroll: number;
  position: [number, number, number];
  lookAt: [number, number, number];
}

const DESKTOP_KEYFRAMES: CameraKeyframe[] = [
  { scroll: 0.0, position: [0.2, 0.2, 6.6], lookAt: [0.5, 0.0, 0.0] },
  { scroll: 0.25, position: [-0.8, 0.45, 7.0], lookAt: [-0.45, -0.05, 0.0] },
  { scroll: 0.5, position: [0.9, 0.35, 6.8], lookAt: [0.45, 0.1, 0.0] },
  { scroll: 0.75, position: [-0.65, -0.1, 6.9], lookAt: [-0.35, 0.05, 0.0] },
  { scroll: 1.0, position: [0.35, 0.15, 6.4], lookAt: [0.4, 0.0, 0.0] },
];

const MOBILE_KEYFRAMES: CameraKeyframe[] = [
  { scroll: 0.0, position: [0.0, 0.25, 7.8], lookAt: [0.0, -0.1, 0.0] },
  { scroll: 0.25, position: [-0.35, 0.45, 8.2], lookAt: [0.0, 0.0, 0.0] },
  { scroll: 0.5, position: [0.4, 0.35, 8.0], lookAt: [0.0, 0.0, 0.0] },
  { scroll: 0.75, position: [-0.3, 0.0, 8.1], lookAt: [0.0, 0.0, 0.0] },
  { scroll: 1.0, position: [0.0, 0.2, 7.5], lookAt: [0.0, -0.1, 0.0] },
];

function sampleKeyframes(
  keyframes: CameraKeyframe[],
  t: number,
  outPos: THREE.Vector3,
  outLook: THREE.Vector3
) {
  const clamped = THREE.MathUtils.clamp(t, 0, 1);
  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (clamped >= a.scroll && clamped <= b.scroll) {
      const span = b.scroll - a.scroll || 1;
      const localT = THREE.MathUtils.smoothstep((clamped - a.scroll) / span, 0, 1);
      outPos.set(
        THREE.MathUtils.lerp(a.position[0], b.position[0], localT),
        THREE.MathUtils.lerp(a.position[1], b.position[1], localT),
        THREE.MathUtils.lerp(a.position[2], b.position[2], localT)
      );
      outLook.set(
        THREE.MathUtils.lerp(a.lookAt[0], b.lookAt[0], localT),
        THREE.MathUtils.lerp(a.lookAt[1], b.lookAt[1], localT),
        THREE.MathUtils.lerp(a.lookAt[2], b.lookAt[2], localT)
      );
      return;
    }
  }
  const last = keyframes[keyframes.length - 1];
  outPos.set(...last.position);
  outLook.set(...last.lookAt);
}

export function CameraRig({ scrollProgressRef, mouseRef }: CameraRigProps) {
  const { camera, size } = useThree();
  const targetPos = useRef(new THREE.Vector3(0.2, 0.25, 6.4));
  const targetLook = useRef(new THREE.Vector3(0.55, 0.0, 0.0));
  const currentLook = useRef(new THREE.Vector3(0.55, 0.0, 0.0));

  useFrame((_, delta) => {
    const isMobile = size.width < 768;
    const keyframes = isMobile ? MOBILE_KEYFRAMES : DESKTOP_KEYFRAMES;

    sampleKeyframes(
      keyframes,
      scrollProgressRef.current,
      targetPos.current,
      targetLook.current
    );

    // Subtle pointer parallax
    const parallaxScale = isMobile ? 0.12 : 0.28;
    targetPos.current.x += mouseRef.current.x * parallaxScale;
    targetPos.current.y += mouseRef.current.y * (parallaxScale * 0.65);

    const dampFactor = 1 - Math.exp(-delta * 4.2);
    camera.position.lerp(targetPos.current, dampFactor);
    currentLook.current.lerp(targetLook.current, dampFactor);
    camera.lookAt(currentLook.current);
  });

  return null;
}
