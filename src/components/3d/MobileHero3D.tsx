import { Component, Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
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
        <div className="h-[150px] w-full rounded-3xl border border-[#5E1924]/40 bg-[#1C1416]" />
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
  const [pulseActive, setPulseActive] = useState(false);

  const touchStartRef = useRef<{
    x: number;
    y: number;
    lastX: number;
    lastY: number;
    moved: number;
  } | null>(null);

  const triggerSpinPulse = () => {
    tapPulseRef.current = 1.0;
    setPulseActive(true);
    window.setTimeout(() => setPulseActive(false), 260);
  };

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

    // Horizontal swipe rotates monolith; vertical scroll pans page smoothly via touch-action: pan-y
    dragRotationRef.current.x += dx * 0.016;
    dragRotationRef.current.y = THREE.MathUtils.clamp(
      dragRotationRef.current.y + dy * 0.004,
      -0.45,
      0.45
    );
  };

  const handleTouchEnd = () => {
    const state = touchStartRef.current;
    if (state && state.moved < 10) {
      triggerSpinPulse();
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
    dragRotationRef.current.x += dx * 0.016;
    dragRotationRef.current.y = THREE.MathUtils.clamp(
      dragRotationRef.current.y + dy * 0.005,
      -0.45,
      0.45
    );
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if (touchStartRef.current && touchStartRef.current.moved < 10) {
      triggerSpinPulse();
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
        className={`relative h-[150px] w-full rounded-3xl bg-[#1C1416] text-white border border-[#5E1924]/40 shadow-[0_14px_34px_rgba(28,20,22,0.22)] overflow-hidden select-none cursor-grab active:cursor-grabbing active:scale-[0.985] transition-transform duration-150 ${
          pulseActive ? 'scale-[0.985]' : 'scale-100'
        }`}
        aria-label="Interactive 3D backend monolith — drag or tap to spin"
      >
        {/* Subtle Warm Burgundy Radial Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(122,35,52,0.34)_0%,transparent_72%)]"
        />

        {/* Corner Marker */}
        <div className="pointer-events-none absolute top-2.5 left-4 right-4 z-10 flex items-center justify-between">
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/55">
            SYS.3D // MONOLITH
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]" />
        </div>

        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.08, 6.2], fov: 42, near: 0.1, far: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.6}
              color="#FFFBF5"
              position={[4, 4, 4]}
              scale={[8, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.5}
              color="#EAE0D5"
              position={[-5, 2, 2]}
              scale={[6, 6, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              color="#A33349"
              position={[0, -4, -3]}
              scale={[5, 5, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <ambientLight intensity={0.85} color="#FFF8F0" />
          <directionalLight position={[4, 6, 5]} intensity={1.75} color="#FFF9F0" />
          <pointLight position={[-3, 1.5, 3]} intensity={1.1} distance={9} color="#EAE0D5" />
          <pointLight position={[2.5, -1.5, 2.5]} intensity={1.3} distance={9} color="#9E2A3F" />

          <Suspense fallback={null}>
            <BackendMonolith
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
              activeProjectIndex={null}
              centeredMode
              dragRotationRef={dragRotationRef}
              tapPulseRef={tapPulseRef}
            />
          </Suspense>
        </Canvas>

        {/* Bottom Interactive Glassmorphic Pill */}
        <div className="absolute bottom-2.5 inset-x-0 z-10 flex justify-center">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerSpinPulse();
            }}
            className="rounded-full border border-white/15 bg-white/10 backdrop-blur-md px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-white/95 active:scale-95 transition-transform duration-150 cursor-pointer"
          >
            Drag or Tap to Spin
          </button>
        </div>
      </div>
    </MobileWebGLBoundary>
  );
}
