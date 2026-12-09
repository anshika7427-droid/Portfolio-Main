import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 5,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 260, damping: 24, mass: 0.6 });
  const springY = useSpring(rotateY, { stiffness: 260, damping: 24, mass: 0.6 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    // GPU-accelerated spotlight CSS vars
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);

    if (!prefersReducedMotion) {
      rotateY.set((px - 0.5) * 2 * maxTilt);
      rotateX.set((0.5 - py) * 2 * maxTilt);
    }
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    onMouseLeave?.();
  };

  return (
    <div style={{ perspective: 1000 }} className="w-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onMouseEnter={onMouseEnter}
        onMouseLeave={handlePointerLeave}
        onClick={onClick}
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: springX,
                rotateY: springY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`spotlight-card will-change-transform active:scale-95 transition-transform duration-150 ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
