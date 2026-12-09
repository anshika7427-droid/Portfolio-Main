import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DOCK_TABS = [
  { id: 'hero', label: 'Overview', href: '#hero' },
  { id: 'projects', label: 'Work', href: '#projects' },
  { id: 'skills', label: 'Stack', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function MobileThumbDock() {
  const [activeId, setActiveId] = useState('hero');
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const trackedIds = ['hero', 'projects', 'skills', 'credentials', 'contact'];
    const elements = trackedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.id;
          // Map credentials to stack tab if between skills & contact
          setActiveId(id === 'credentials' ? 'skills' : id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleBottomCheck = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;
      if (atBottom) {
        setActiveId('contact');
      }
    };

    window.addEventListener('scroll', handleBottomCheck, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleBottomCheck);
    };
  }, []);

  const handleJump = (e: React.MouseEvent<HTMLAnchorElement>, id: string, href: string) => {
    e.preventDefault();
    setActiveId(id);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav
      aria-label="Mobile Thumb Navigation"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:hidden w-[calc(100vw-2rem)] max-w-sm"
    >
      <div className="grid grid-cols-4 items-center gap-1 rounded-full border border-[#1C1917]/15 bg-[#FBF9F5]/88 backdrop-blur-md p-1.5 shadow-[0_14px_36px_rgba(28,20,22,0.16)]">
        {DOCK_TABS.map((tab) => {
          const isActive = activeId === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              onClick={(e) => handleJump(e, tab.id, tab.href)}
              className={`relative min-h-[40px] flex items-center justify-center rounded-full px-2 font-mono text-[10.5px] uppercase tracking-[0.08em] active:scale-95 transition-colors duration-150 ${
                isActive ? 'text-white font-semibold' : 'text-[#4A4A48]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-thumb-dock-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-[#5E1924] shadow-xs"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
