import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';

const NAV_LINKS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'credentials', label: 'Credentials', href: '#credentials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy across sections
  useEffect(() => {
    const sectionElements = NAV_LINKS.map((l) =>
      document.getElementById(l.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const currentIndicatorId = hoveredId ?? activeId;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#F5EFE6]/92 backdrop-blur-sm border-b border-[#8C8A85]/28'
          : 'bg-transparent border-b border-[#8C8A85]/18'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between"
      >
        <a
          href="#hero"
          className="flex items-baseline gap-3 group focus:outline-none active:scale-95 transition-transform duration-150"
        >
          <span className="font-display text-2xl font-semibold text-[#262523] tracking-tight group-hover:text-[#5C1A26] transition-colors">
            {PROFILE.name}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8A85]">
            / SDE · BACKEND & AI
          </span>
        </a>

        {/* Desktop Links with Sliding Pill Indicator */}
        <div
          className="hidden md:flex items-center gap-2"
          onMouseLeave={() => setHoveredId(null)}
        >
          {NAV_LINKS.map((link) => {
            const isHighlighted = currentIndicatorId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onMouseEnter={() => setHoveredId(link.id)}
                className={`relative px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] active:scale-95 transition-all duration-150 ${
                  isHighlighted
                    ? 'text-[#5C1A26] font-medium'
                    : 'text-[#4A4A48] hover:text-[#262523]'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-full bg-[#5C1A26]/10 border border-[#5C1A26]/20"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="hidden md:flex items-center">
          <MagneticButton
            href={PROFILE.links.resume}
            download="Anshika_Resume.pdf"
            strength={4}
            className="inline-flex items-center gap-1.5 border border-[#5C1A26] bg-[#5C1A26] px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5EFE6] hover:bg-[#7A2334] hover:border-[#7A2334] active:scale-95 transition-all duration-150"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#262523] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Animated Slide-In Mobile Drawer + Backdrop Blur */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 top-16 z-30 bg-[#262523]/28 backdrop-blur-xs"
            />

            <motion.div
              key="mobile-nav-drawer"
              initial={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { x: '100%' }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="md:hidden fixed top-16 right-0 bottom-0 z-40 w-[80vw] max-w-xs border-l border-[#8C8A85]/28 bg-[#F5EFE6]/96 backdrop-blur-md px-6 py-7 shadow-2xl flex flex-col justify-between will-change-transform"
            >
              <div className="flex flex-col gap-2">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8A85] pb-3 border-b border-[#8C8A85]/20">
                  Navigation
                </p>

                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: 18 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: prefersReducedMotion ? 0 : 0.05 + idx * 0.045,
                        ease: EASE_EDITORIAL,
                      }}
                      className={`min-h-[44px] flex items-center justify-between px-3 rounded-xl font-mono text-xs uppercase tracking-[0.16em] active:scale-95 transition-all duration-150 ${
                        isActive
                          ? 'bg-[#5C1A26]/10 text-[#5C1A26] font-semibold'
                          : 'text-[#262523] hover:bg-[#EAE0D5]/60 hover:text-[#5C1A26]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-[#8C8A85]">
                        0{idx + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: EASE_EDITORIAL,
                }}
                className="pt-5 border-t border-[#8C8A85]/25 space-y-3"
              >
                <a
                  href={PROFILE.links.resume}
                  download="Anshika_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="min-h-[44px] inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5C1A26] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5EFE6] hover:bg-[#7A2334] active:scale-95 transition-all duration-150"
                >
                  Download Resume
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <p className="text-center font-mono text-[10px] text-[#8C8A85]">
                  {PROFILE.email}
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
