import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface MagneticBaseProps {
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  strength?: number;
}

interface MagneticAnchorProps
  extends MagneticBaseProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> {
  href: string;
}

interface MagneticButtonElementProps
  extends MagneticBaseProps,
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> {
  href?: undefined;
}

type MagneticButtonProps = MagneticAnchorProps | MagneticButtonElementProps;

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    className = '',
    wrapperClassName = '',
    strength = 6,
    ...rest
  } = props;
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.5 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(relX * strength * 2);
    y.set(relY * strength * 2);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = rest as Omit<
      MagneticAnchorProps,
      'children' | 'className' | 'wrapperClassName' | 'strength'
    >;
    return (
      <motion.div
        ref={ref}
        style={{ x: springX, y: springY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`inline-block ${wrapperClassName}`}
      >
        <a
          href={href}
          className={`btn-shimmer active:scale-95 transition-transform duration-150 ${className}`}
          {...anchorProps}
        >
          {children}
        </a>
      </motion.div>
    );
  }

  const buttonProps = rest as Omit<
    MagneticButtonElementProps,
    'children' | 'className' | 'wrapperClassName' | 'strength'
  >;
  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`inline-block ${wrapperClassName}`}
    >
      <button
        className={`btn-shimmer active:scale-95 transition-transform duration-150 ${className}`}
        {...buttonProps}
      >
        {children}
      </button>
    </motion.div>
  );
}
