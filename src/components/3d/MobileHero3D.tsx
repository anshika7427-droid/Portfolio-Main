import { Component, Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { BackendMonolith } from './BackendMonolith';

class MobileWebGLBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="h-full w-full rounded-2xl border border-[#8C8A85]/25 bg-gradient-to-br from-[#F5EFE6] via-[#EAE0D5] to-[#F5EFE6]" />
      );
    }
    return this.props.children;
  }
}

export function MobileHero3D() {
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const dragRotationRef = useRef({ x: 0, y: 0 });
  const tapPulseRef = useRef(0);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    lastX: number;
    lastY: number;
    moved: number;
  } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      lastX: touch.clientX,
      lastY: touch.clientY,
      moved: 0,
    };
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    const state = touchStartRef.current;
    if (!touch || !state) return;

    const dx = touch.clientX - state.lastX;
    const dy = touch.clientY - state.lastY;
    state.moved += Math.hypot(dx, dy);
    state.lastX = touch.clientX;
    state.lastY = touch.clientY;

    // Horizontal swipe rotates monolith; vertical scroll still pans page smoothly via touch-action: pan-y
    dragRotationRef.current.x += dx * 0.015;
    dragRotationRef.current.y = THREE.MathUtils.clamp(
      dragRotationRef.current.y + dy * 0.004,
      -0.45,
      0.45
    );
  };

  const handleTouchEnd = () => {
    const state = touchStartRef.current;
    if (state && state.moved < 10) {
      tapPulseRef.current = 1.0;
    }
    touchStartRef.current = null;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    touchStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      lastX: e.clientX,
      lastY: e.clientY,
      moved: 0,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !touchStartRef.current) return;
    const dx = e.clientX - touchStartRef.current.lastX;
    const dy = e.clientY - touchStartRef.current.lastY;
    touchStartRef.current.moved += Math.hypot(dx, dy);
    touchStartRef.current.lastX = e.clientX;
    touchStartRef.current.lastY = e.clientY;
    dragRotationRef.current.x += dx * 0.015;
    dragRotationRef.current.y = THREE.MathUtils.clamp(
      dragRotationRef.current.y + dy * 0.005,
      -0.45,
      0.45
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (touchStartRef.current && touchStartRef.current.moved < 10) {
      tapPulseRef.current = 1.0;
    }
    touchStartRef.current = null;
  };

  return (
    <MobileWebGLBoundary>
      <div
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{ touchAction: 'pan-y' }}
        className="relative h-[240px] w-full rounded-2xl border border-[#8C8A85]/22 bg-[#EAE0D5]/35 overflow-hidden select-none cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D backend monolith — drag to rotate or tap to spin"
      >
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.15, 5.4], fov: 44, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.06,
          }}
        >
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.3}
              color="#FFFBF5"
              position={[4, 4, 4]}
              scale={[8, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.3}
              color="#EAE0D5"
              position={[-5, 2, 2]}
              scale={[6, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.1}
              color="#7A2334"
              position={[0, -4, -3]}
              scale={[5, 5, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <ambientLight intensity={0.7} color="#FFFDF9" />
          <directionalLight position={[4, 6, 4]} intensity={1.5} color="#FFF9F0" />
          <pointLight position={[2, -1.5, 2]} intensity={1.0} distance={8} color="#7A2334" />

          <Suspense fallback={null}>
            <BackendMonolith
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
              activeProjectIndex={null}
              centeredMode
              dragRotationRef={dragRotationRef}
              tapPulseRef={tapPulseRef}
            />
            <ContactShadows
              position={[0, -1.85, 0]}
              opacity={0.22}
              scale={9}
              blur={2.4}
              far={4}
              color="#3D0F18"
            />
          </Suspense>
        </Canvas>

        <div className="pointer-events-none absolute bottom-2.5 inset-x-0 text-center">
          <span className="rounded-full border border-[#8C8A85]/25 bg-[#F5EFE6]/85 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8C8A85]">
            Drag to Rotate · Tap to Spin
          </span>
        </div>
      </div>
    </MobileWebGLBoundary>
  );
}
