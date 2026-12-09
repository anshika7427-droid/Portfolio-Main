import { motion, useReducedMotion } from 'framer-motion';
import { SKILL_GROUPS } from '../../data/skills';
import { SpotlightCard } from './SpotlightCard';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 scroll-mt-20 py-12 md:py-16 px-5 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="mx-auto max-w-7xl">
        {/* Open Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
          className="pb-6 md:pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5C1A26]">
              02 / Technical Ledger
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-[#262523] leading-[0.98] tracking-tight">
              Systems, Languages & AI Stack
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4A48] max-w-md leading-relaxed">
            Engineered across Python/FastAPI microservices, typed React
            interfaces, relational & NoSQL storage, and explainable ML pipelines.
          </p>
        </motion.div>

        {/* Horizontal Architectural Ledger with Staggered Rows & Spotlight */}
        <div className="border-y border-[#8C8A85]/28 divide-y divide-[#8C8A85]/28">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.48,
                delay: idx * 0.085,
                ease: EASE_EDITORIAL,
              }}
            >
              <SpotlightCard className="group rounded-xl py-6 sm:py-7 px-3 sm:px-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-baseline">
                {/* Category Index & Name */}
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#8C8A85] group-hover:text-[#5C1A26] transition-colors">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#262523] group-hover:text-[#5C1A26] transition-colors">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#8C8A85] leading-relaxed">
                      {group.subtitle}
                    </p>
                  </div>
                </div>

                {/* Clean Interactive Skill Tags with Micro-Stagger */}
                <div className="lg:col-span-8 flex flex-wrap gap-2">
                  {group.items.map((item, itemIdx) => (
                    <motion.span
                      key={item}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 8 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{
                        duration: 0.36,
                        delay: Math.min(idx * 0.06 + itemIdx * 0.025, 0.45),
                        ease: EASE_EDITORIAL,
                      }}
                      className="rounded-full border border-[#8C8A85]/35 bg-[#F5EFE6]/85 backdrop-blur-xs px-3.5 py-1.5 font-mono text-xs text-[#262523] hover:bg-[#5C1A26] hover:text-[#F5EFE6] hover:border-[#5C1A26] hover:-translate-y-0.5 transition-all duration-200 cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
