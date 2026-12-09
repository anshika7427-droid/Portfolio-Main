import { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';
import { MobileHero3D } from '../3d/MobileHero3D';

interface HeroSectionProps {
  onCopyEmail: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onCopyEmail }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !sectionRef.current)
      return;
    const rect = sectionRef.current.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    sectionRef.current.style.setProperty('--hero-x', `${xPct.toFixed(2)}%`);
    sectionRef.current.style.setProperty('--hero-y', `${yPct.toFixed(2)}%`);
  };

  const handleCopyClick = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  const taglineWords = PROFILE.tagline.split(' ');

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={handlePointerMove}
      className="relative z-10 scroll-mt-20 flex flex-col justify-between pt-24 pb-12 md:py-16 md:pt-24 px-5 sm:px-8 lg:px-12 bg-transparent backdrop-blur-none overflow-x-clip"
    >
      {/* Subtle interactive dot-grid & warm ambient radial glow reacting to cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-dot-grid opacity-65 -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(92,26,38,0.06)_0%,transparent_70%)] -z-10"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full flex flex-col lg:grid lg:grid-cols-12 gap-7 lg:gap-8 lg:items-center">
        <div className="lg:col-span-6">
          {/* Availability Badge with Pulsing Live Green Status Dot */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2.5 mb-4 md:mb-6"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/75 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
            </span>
            <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5C1A26] font-medium">
              {PROFILE.status}
            </span>
          </motion.div>

          {/* Mask-Reveal Hero Display Title */}
          <h1 className="overflow-hidden font-display text-6xl sm:text-8xl lg:text-[6.75rem] font-semibold tracking-[-0.03em] text-[#262523] leading-[0.94]">
            <motion.span
              initial={prefersReducedMotion ? false : { y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.58, delay: 0.08, ease: EASE_EDITORIAL }}
              className="inline-block"
            >
              {PROFILE.name}
            </motion.span>
          </h1>

          {/* Sharp Monospace Role Subtitle */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_EDITORIAL }}
            className="mt-4 md:mt-5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.15em] text-[#5C1A26] font-medium"
          >
            {PROFILE.role}
          </motion.p>

          {/* Word-by-Word Mask-Reveal Positioning Statement */}
          <p className="mt-4 md:mt-5 text-[15px] sm:text-lg text-[#262523]/85 leading-relaxed max-w-xl flex flex-wrap gap-x-1.5">
            {taglineWords.map((word, idx) => (
              <span key={`${word}-${idx}`} className="inline-block overflow-hidden">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: '100%', opacity: 0 }
                  }
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.44,
                    delay: 0.24 + idx * 0.025,
                    ease: EASE_EDITORIAL,
                  }}
                  className="inline-block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </p>

          {/* Responsive CTAs: Side-by-side equal width on mobile, inline flex on desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: EASE_EDITORIAL }}
            className="mt-7 md:mt-9 space-y-3 sm:space-y-0 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <div className="grid grid-cols-2 gap-3 w-full sm:w-auto sm:flex sm:items-center sm:gap-3.5">
              <MagneticButton
                href="#projects"
                wrapperClassName="w-full sm:w-auto"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#5C1A26] px-5 sm:px-6 py-2.5 text-sm font-medium tracking-wide text-[#F5EFE6] hover:bg-[#7A2334] active:scale-95 transition-all duration-150 shadow-[0_12px_28px_rgba(92,26,38,0.22)]"
              >
                Explore Work
                <ArrowDownRight className="h-4 w-4 shrink-0" />
              </MagneticButton>

              <MagneticButton
                href={PROFILE.links.resume}
                download="Anshika_Resume.pdf"
                wrapperClassName="w-full sm:w-auto"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#8C8A85]/55 px-5 py-2.5 text-sm font-medium text-[#262523] hover:border-[#5C1A26] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
              >
                Resume
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={handleCopyClick}
              className="min-h-[44px] w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2 sm:border-b sm:border-[#8C8A85]/50 rounded-full sm:rounded-none border border-[#8C8A85]/35 sm:border-x-0 sm:border-t-0 px-4 sm:px-0 sm:pb-1 sm:ml-1 font-mono text-xs text-[#262523] hover:border-[#5C1A26] hover:text-[#5C1A26] active:scale-95 transition-all duration-150 cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="text-[#5C1A26]">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8C8A85] shrink-0" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Dedicated Touch-Interactive 3D Stage on Mobile (< 768px) — Zero Overlap */}
          <div className="mt-7 md:hidden">
            <MobileHero3D />
          </div>

          {/* Architectural Hairline Metadata Row — Balanced 2 Rows on Mobile */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.52, ease: EASE_EDITORIAL }}
            className="mt-6 md:mt-8 pt-4 border-t border-[#8C8A85]/30 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center sm:justify-between max-w-xl"
          >
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <span className="h-3 w-px bg-[#8C8A85]/40" />
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
            </div>

            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8C8A85]">
              PSIT · B.Tech CSE · 8.42 CGPA
            </span>
          </motion.div>
        </div>

        {/* Right half open on desktop so the fixed 3D Backend Monolith breathes freely */}
        <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
      </div>

      {/* Bottom Editorial Scroll Ledger */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.58, ease: EASE_EDITORIAL }}
        className="relative z-10 mx-auto max-w-7xl w-full mt-6 md:mt-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between pt-4 border-t border-[#8C8A85]/20"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8A85]">
          00 / Scroll to Traverse Architecture
        </span>
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C8A85]">
          Interactive 3D Monolith · Pointer Reactive
        </span>
      </motion.div>
    </section>
  );
}
