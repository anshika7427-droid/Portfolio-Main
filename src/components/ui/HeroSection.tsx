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
      className="relative z-10 min-h-screen flex flex-col justify-between pt-28 pb-10 px-5 sm:px-8 lg:px-12 bg-transparent backdrop-blur-none overflow-x-clip"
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

      <div className="relative z-10 mx-auto max-w-7xl w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6">
          {/* Availability Badge with Pulsing Live Green Status Dot */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
            className="inline-flex items-center gap-2.5 mb-6"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/75 animate-ping motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.65)]" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5C1A26] font-medium">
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
            className="mt-5 font-mono text-xs sm:text-[13px] uppercase tracking-[0.16em] text-[#5C1A26] font-medium"
          >
            {PROFILE.role}
          </motion.p>

          {/* Word-by-Word Mask-Reveal Positioning Statement */}
          <p className="mt-5 text-base sm:text-lg text-[#262523]/85 leading-relaxed max-w-xl flex flex-wrap gap-x-1.5">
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

          {/* Magnetic CTA Buttons + Click-to-Copy Email */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: EASE_EDITORIAL }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#5C1A26] px-6 py-3 text-sm font-medium tracking-wide text-[#F5EFE6] hover:bg-[#7A2334] transition-colors shadow-[0_12px_28px_rgba(92,26,38,0.22)]"
            >
              Explore Work
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              href={PROFILE.links.resume}
              download="Anshika_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8C8A85]/55 px-5 py-3 text-sm font-medium text-[#262523] hover:border-[#5C1A26] hover:text-[#5C1A26] transition-colors"
            >
              Resume
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyClick}
              className="inline-flex items-center gap-2 border-b border-[#8C8A85]/50 pb-1 ml-1 font-mono text-xs text-[#262523] hover:border-[#5C1A26] hover:text-[#5C1A26] transition-colors cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-[#5C1A26]">Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#8C8A85]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </motion.div>

          {/* Architectural Hairline Metadata Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.52, ease: EASE_EDITORIAL }}
            className="mt-10 pt-5 border-t border-[#8C8A85]/30 flex flex-wrap items-center justify-between gap-4 max-w-xl"
          >
            <div className="flex items-center gap-5">
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <span className="h-3 w-px bg-[#8C8A85]/40" />
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] transition-colors"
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

        {/* Right half open so the 3D Backend Monolith breathes freely */}
        <div className="hidden lg:block lg:col-span-6" aria-hidden="true" />
      </div>

      {/* Bottom Editorial Scroll Ledger */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.58, ease: EASE_EDITORIAL }}
        className="relative z-10 mx-auto max-w-7xl w-full flex items-center justify-between pt-6 border-t border-[#8C8A85]/20"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C8A85]">
          00 / Scroll to Traverse Architecture
        </span>
        <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C8A85]">
          Interactive 3D Monolith · Pointer Reactive
        </span>
      </motion.div>
    </section>
  );
}
