import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';

interface HeroSectionProps {
  onCopyEmail: () => void;
}

interface MobileStatItem {
  id: string;
  value: string;
  label: string;
  detail: string;
  scrollTargetId?: string;
}

const MOBILE_STATS: MobileStatItem[] = [
  {
    id: 'cgpa',
    value: '8.42 / 10',
    label: 'B.TECH CSE CGPA',
    detail: 'Pranveer Singh Institute of Technology (PSIT) · 2024–2028',
  },
  {
    id: 'systems',
    value: '04',
    label: 'PRODUCTION SYSTEMS',
    detail: 'AURA, RESOLVE, SETU & SEMS — Tap to explore ↓',
    scrollTargetId: 'projects',
  },
  {
    id: 'leetcode',
    value: '150+',
    label: 'LEETCODE DSA',
    detail: 'Consistent problem-solving across data structures & algorithms',
  },
  {
    id: 'challenge',
    value: 'Selected',
    label: 'SOLUTION CHALLENGE',
    detail: 'Google Solution Challenge — SETU disaster relief backend',
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection({ onCopyEmail }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);
  const [activeStatId, setActiveStatId] = useState<string>('systems');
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
  const activeStat =
    MOBILE_STATS.find((stat) => stat.id === activeStatId) ?? MOBILE_STATS[0];

  const handleStatDetailClick = () => {
    if (!activeStat.scrollTargetId) return;
    const target = document.getElementById(activeStat.scrollTargetId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={handlePointerMove}
      className="relative z-10 scroll-mt-20 pt-20 pb-6 md:py-16 md:pt-24 px-4 sm:px-8 lg:px-12 bg-transparent backdrop-blur-none overflow-x-clip"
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

      {/* ==================== MOBILE BENTO HERO (< 768px) ==================== */}
      <div className="block md:hidden mx-auto max-w-lg space-y-3">
        {/* Part 1: Crisp #FBF9F5 Top Hero Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
          className="rounded-3xl p-5 bg-[#FBF9F5] border border-[#1C1917]/10 shadow-sm"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#5E1924] font-medium">
            PSIT · B.Tech CSE · 8.42 CGPA
          </p>

          <h1 className="mt-2.5 font-display text-[2.25rem] leading-[1.04] font-semibold tracking-tight text-[#262523]">
            Backend Systems &amp; Applied AI Architecture
          </h1>

          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#4A4A48]">
            {PROFILE.tagline}
          </p>

          {/* Primary CTAs: Full-width 2-column grid */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href="#projects"
              className="btn-shimmer min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#5E1924] px-3 py-2.5 text-xs font-semibold tracking-wide text-white active:scale-95 transition-transform duration-150 shadow-[0_8px_20px_rgba(94,25,36,0.22)]"
            >
              <span>Explore Work</span>
              <ArrowDownRight className="h-3.5 w-3.5 shrink-0" />
            </a>

            <a
              href={PROFILE.links.resume}
              download="Anshika_Resume.pdf"
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#1C1917]/20 bg-white px-3 py-2.5 text-xs font-semibold text-[#262523] active:scale-95 transition-transform duration-150"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>

          {/* 3-Column Untruncated Action Strip (360px safe) */}
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleCopyClick}
              className="min-h-[40px] rounded-xl border border-[#1C1917]/12 bg-[#F3EFE6]/75 py-2.5 px-2 text-xs font-medium text-[#262523] flex items-center justify-center gap-1.5 active:scale-95 transition-transform duration-150 cursor-pointer"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                  <span className="text-[#5E1924]">Copied</span>
                </>
              ) : (
                <>
                  <Mail className="h-3.5 w-3.5 text-[#5E1924] shrink-0" />
                  <span>Email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-[40px] rounded-xl border border-[#1C1917]/12 bg-[#F3EFE6]/75 py-2.5 px-2 text-xs font-medium text-[#262523] flex items-center justify-center gap-1.5 active:scale-95 transition-transform duration-150"
            >
              <Github className="h-3.5 w-3.5 shrink-0" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-[40px] rounded-xl border border-[#1C1917]/12 bg-[#F3EFE6]/75 py-2.5 px-2 text-xs font-medium text-[#262523] flex items-center justify-center gap-1.5 active:scale-95 transition-transform duration-150"
            >
              <Linkedin className="h-3.5 w-3.5 shrink-0" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* Part 2: 2x2 Interactive Bento Stats Grid + Detail Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.08, ease: EASE_EDITORIAL }}
          className="space-y-2.5"
        >
          <div className="grid grid-cols-2 gap-2.5">
            {MOBILE_STATS.map((stat) => {
              const isActive = stat.id === activeStat.id;
              return (
                <button
                  key={stat.id}
                  type="button"
                  onClick={() => setActiveStatId(stat.id)}
                  aria-pressed={isActive}
                  className={`rounded-2xl border p-3.5 text-left active:scale-95 transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'border-[#5E1924] bg-[#5E1924]/5 shadow-xs'
                      : 'border-[#1C1917]/12 bg-[#FBF9F5]'
                  }`}
                >
                  <div
                    className={`font-display text-2xl font-semibold leading-none ${
                      isActive ? 'text-[#5E1924]' : 'text-[#262523]'
                    }`}
                  >
                    {stat.value}
                  </div>
                  <div className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-[#4A4A48]">
                    {stat.label}
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStat.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            >
              {activeStat.scrollTargetId ? (
                <button
                  type="button"
                  onClick={handleStatDetailClick}
                  className="w-full rounded-xl border border-[#5E1924]/25 bg-[#FBF9F5] px-3.5 py-2.5 text-left font-mono text-[11px] text-[#5E1924] font-medium active:scale-95 transition-transform duration-150 cursor-pointer"
                >
                  {activeStat.detail}
                </button>
              ) : (
                <div className="w-full rounded-xl border border-[#1C1917]/12 bg-[#FBF9F5] px-3.5 py-2.5 font-mono text-[11px] text-[#4A4A48]">
                  {activeStat.detail}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* ==================== DESKTOP EDITORIAL HERO (>= 768px) ==================== */}
      <div className="hidden md:block">
        <div className="relative z-10 mx-auto max-w-7xl w-full grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6">
            {/* Mask-Reveal Hero Display Title */}
            <h1 className="overflow-hidden font-display text-8xl lg:text-[6.75rem] font-semibold tracking-[-0.03em] text-[#262523] leading-[0.94]">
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
              className="mt-5 font-mono text-[13px] uppercase tracking-[0.16em] text-[#5C1A26] font-medium"
            >
              {PROFILE.role}
            </motion.p>

            {/* Word-by-Word Mask-Reveal Positioning Statement */}
            <p className="mt-5 text-lg text-[#262523]/85 leading-relaxed max-w-xl flex flex-wrap gap-x-1.5">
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
                className="inline-flex items-center gap-2 border-b border-[#8C8A85]/50 pb-1 ml-1 font-mono text-xs text-[#262523] hover:border-[#5C1A26] hover:text-[#5C1A26] active:scale-95 transition-all duration-150 cursor-pointer"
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
              className="mt-8 pt-4 border-t border-[#8C8A85]/30 flex items-center justify-between gap-4 max-w-xl"
            >
              <div className="flex items-center gap-5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <span className="h-3 w-px bg-[#8C8A85]/40" />
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#4A4A48] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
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

          {/* Right half open so the fixed 3D Backend Monolith breathes freely */}
          <div className="col-span-6" aria-hidden="true" />
        </div>

        {/* Bottom Editorial Scroll Ledger */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.58, ease: EASE_EDITORIAL }}
          className="relative z-10 mx-auto max-w-7xl w-full mt-8 flex items-center justify-between pt-4 border-t border-[#8C8A85]/20"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C8A85]">
            00 / Scroll to Traverse Architecture
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C8A85]">
            Interactive 3D Monolith · Pointer Reactive
          </span>
        </motion.div>
      </div>
    </section>
  );
}
