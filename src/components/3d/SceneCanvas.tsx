import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { BackendMonolith } from './BackendMonolith';
import { CameraRig } from './CameraRig';
import { AmbientParticles } from './AmbientParticles';

interface SceneCanvasProps {
  activeProjectIndex?: number | null;
}

class WebGLErrorBoundary extends Component<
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
        <div className="fixed inset-0 w-screen h-screen z-0 bg-gradient-to-br from-[#F5EFE6] via-[#EAE0D5] to-[#F5EFE6]" />
      );
    }
    return this.props.children;
  }
}

export function SceneCanvas({ activeProjectIndex = null }: SceneCanvasProps) {
  const scrollProgressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const syncViewport = () => setIsDesktop(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);

    const handleScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? Math.min(Math.max(window.scrollY / maxScroll, 0), 1) : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      mq.removeEventListener('change', syncViewport);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  // On mobile (< 768px), skip full-screen background WebGL so Hero uses its dedicated touch-interactive stage with zero text overlap
  if (!isDesktop) {
    return null;
  }

  return (
    <WebGLErrorBoundary>
      <div
        className="fixed inset-0 w-screen h-screen z-0 pointer-events-none select-none"
        aria-hidden="true"
      >
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0.2, 0.2, 6.6], fov: 43, near: 0.1, far: 60 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
        >
          <color attach="background" args={['#F5EFE6']} />
          <fog attach="fog" args={['#F5EFE6', 9.5, 21]} />

          {/* Procedural Warm Studio Lighting (zero external HDRI fetch) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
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

          <ambientLight intensity={0.65} color="#FFFDF9" />

          <directionalLight
            position={[5, 7, 5]}
            intensity={1.55}
            color="#FFF9F0"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0004}
          />

          <directionalLight
            position={[-5, 2, -3]}
            intensity={0.6}
            color="#EAE0D5"
          />

          <pointLight
            position={[2.5, -1.5, 2.5]}
            intensity={1.1}
            distance={9}
            color="#7A2334"
          />

          <Suspense fallback={null}>
            <CameraRig
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
            />
            <BackendMonolith
              scrollProgressRef={scrollProgressRef}
              mouseRef={mouseRef}
              activeProjectIndex={activeProjectIndex}
            />
            <AmbientParticles scrollProgressRef={scrollProgressRef} />

            <ContactShadows
              position={[0, -2.05, 0]}
              opacity={0.22}
              scale={12}
              blur={2.8}
              far={4.5}
              color="#3D0F18"
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}
