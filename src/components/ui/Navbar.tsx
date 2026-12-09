import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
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

  const currentIndicatorId = hoveredId ?? activeId;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#F5EFE6]/88 backdrop-blur-sm border-b border-[#8C8A85]/28'
          : 'bg-transparent border-b border-[#8C8A85]/18'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between"
      >
        <a
          href="#hero"
          className="flex items-baseline gap-3 group focus:outline-none"
        >
          <span className="font-display text-2xl font-semibold text-[#262523] tracking-tight group-hover:text-[#5C1A26] transition-colors">
            {PROFILE.name}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C8A85]">
            / SDE · BACKEND & AI
          </span>
        </a>

        {/* Desktop Links with Sliding Pill + Underline Indicator */}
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
                className={`relative px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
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
            className="inline-flex items-center gap-1.5 border border-[#5C1A26] bg-[#5C1A26] px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5EFE6] hover:bg-[#7A2334] hover:border-[#7A2334] transition-colors"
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
          className="md:hidden inline-flex items-center justify-center p-2 text-[#262523] hover:text-[#5C1A26] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#8C8A85]/25 bg-[#F5EFE6]/96 backdrop-blur-md px-5 py-5">
          <div className="flex flex-col gap-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-1 font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  activeId === link.id
                    ? 'text-[#5C1A26] font-semibold'
                    : 'text-[#262523] hover:text-[#5C1A26]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-[#8C8A85]/25">
              <a
                href={PROFILE.links.resume}
                download="Anshika_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#5C1A26] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5EFE6] hover:bg-[#7A2334] transition-colors"
              >
                Download Resume
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
