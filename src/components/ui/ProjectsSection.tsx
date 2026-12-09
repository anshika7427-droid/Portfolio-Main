import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { ProjectPreview } from './ProjectPreview';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onHoverProject: (index: number | null) => void;
}

type FilterId = 'all' | 'ai' | 'backend' | 'fintech';

interface ProjectFilter {
  id: FilterId;
  label: string;
  projectIds?: string[];
}

const PROJECT_FILTERS: ProjectFilter[] = [
  { id: 'all', label: `All (${PROJECTS.length})` },
  {
    id: 'ai',
    label: 'AI & Agents',
    projectIds: ['resolve-cybersec', 'setu-relief', 'sems-academic'],
  },
  {
    id: 'backend',
    label: 'Backend',
    projectIds: ['credit-engine', 'setu-relief', 'sems-academic'],
  },
  {
    id: 'fintech',
    label: 'FinTech',
    projectIds: ['credit-engine'],
  },
];

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({
  onSelectProject,
  onHoverProject,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleProjects = useMemo(() => {
    const filter = PROJECT_FILTERS.find((f) => f.id === activeFilter);
    if (!filter?.projectIds) return PROJECTS;
    return PROJECTS.filter((p) => filter.projectIds!.includes(p.id));
  }, [activeFilter]);

  return (
    <section
      id="projects"
      className="relative z-10 scroll-mt-20 py-12 md:py-16 px-5 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="mx-auto max-w-7xl">
        {/* Open Editorial Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
          className="pb-6 md:pb-8 border-b border-[#8C8A85]/28 flex flex-col lg:flex-row lg:items-end justify-between gap-5"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5C1A26]">
              01 / Selected Systems
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-[#262523] leading-[0.98] tracking-tight">
              Backend Architecture & AI Platforms
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4A48] max-w-md leading-relaxed">
            Four production-grade architectures spanning explainable FinTech credit
            underwriting, multi-agent security telemetry, crisis dispatch, and LLM
            academic tooling.
          </p>
        </motion.div>

        {/* Interactive Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="mt-5 flex items-center gap-2 overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PROJECT_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`min-h-[40px] shrink-0 rounded-full border px-4 py-1.5 font-mono text-xs transition-all duration-150 active:scale-95 cursor-pointer ${
                  isActive
                    ? 'bg-[#5E1924] text-white border-[#5E1924] shadow-sm'
                    : 'bg-[#FBF9F5] text-[#4A4A48] border-[#1C1917]/12 hover:border-[#5E1924]/45 hover:text-[#5E1924]'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Elevated Card List / Desktop Alternating Editorial Split Showcase */}
        <div className="mt-7 md:mt-10 flex flex-col gap-6 md:gap-16">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const visualFirst = idx % 2 === 0;
              const originalIndex = PROJECTS.findIndex((p) => p.id === project.id);

              return (
                <motion.article
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.98 }
                  }
                  transition={{
                    duration: 0.42,
                    delay: Math.min(idx * 0.06, 0.2),
                    ease: EASE_EDITORIAL,
                  }}
                  onMouseEnter={() => onHoverProject(originalIndex)}
                  onMouseLeave={() => onHoverProject(null)}
                  className="group bg-[#FBF9F5] border border-[#1C1917]/10 rounded-2xl p-5 shadow-sm md:bg-transparent md:border-0 md:rounded-none md:p-0 md:shadow-none grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-10 lg:gap-14 items-center"
                >
                  {/* Visual Side — 3D Tilt + Spotlight + 1.04 Image Micro-Zoom */}
                  <div
                    className={`lg:col-span-7 ${
                      visualFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ProjectPreview
                      project={project}
                      onInspect={() => onSelectProject(project)}
                      onHoverChange={(hovering) =>
                        onHoverProject(hovering ? originalIndex : null)
                      }
                    />
                  </div>

                  {/* Editorial Side — Elevated Mobile Content / Spotlight Desktop */}
                  <div
                    className={`lg:col-span-5 ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <SpotlightCard className="rounded-2xl p-0 md:p-6 transition-colors">
                      <div className="flex items-baseline justify-between border-b border-[#8C8A85]/28 pb-3 md:pb-4">
                        <span className="font-display text-5xl sm:text-7xl font-light text-[#8C8A85]/55 leading-none select-none">
                          {project.index}
                        </span>
                        <span className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-[#5C1A26] text-right transition-transform duration-300 group-hover:-translate-y-0.5">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 md:mt-5 font-display text-3xl sm:text-4xl font-semibold text-[#262523] leading-[1.12]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] text-[#4A4A48] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* Mobile: 2+1 grid inside #F3EFE6 tinted box | Desktop: 3-column inline hairline strip */}
                      <div className="mt-5 bg-[#F3EFE6] rounded-xl p-3 grid grid-cols-2 gap-3 md:mt-6 md:bg-transparent md:rounded-none md:p-0 md:py-4 md:border-y md:border-[#8C8A85]/28 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#8C8A85]/30">
                        {project.metrics.map((metric, mIdx) => (
                          <div
                            key={metric.label}
                            className={
                              mIdx === 2
                                ? 'col-span-2 pt-2.5 border-t border-[#8C8A85]/22 md:col-span-1 md:pt-0 md:border-t-0 md:px-3'
                                : mIdx === 0
                                  ? 'md:pr-3'
                                  : 'md:px-3'
                            }
                          >
                            <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8C8A85]">
                              {metric.label}
                            </div>
                            <div className="mt-0.5 text-xs sm:text-sm font-semibold text-[#262523] leading-snug">
                              {metric.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Minimal Monospace Tech Tags */}
                      <div className="mt-4 md:mt-5 flex flex-wrap gap-x-2.5 gap-y-1.5 font-mono text-[11px] text-[#4A4A48]">
                        {project.stack.slice(0, 8).map((tech, tIdx) => (
                          <span key={tech} className="inline-flex items-center gap-2.5">
                            <span>{tech}</span>
                            {tIdx < Math.min(project.stack.length, 8) - 1 && (
                              <span className="text-[#8C8A85]/55">·</span>
                            )}
                          </span>
                        ))}
                        {project.stack.length > 8 && (
                          <span className="text-[#5C1A26]">
                            +{project.stack.length - 8} more
                          </span>
                        )}
                      </div>

                      {/* Tactile Full-Width Action Button on Mobile / Clean Button on Desktop */}
                      <div className="mt-5 md:mt-6 transition-transform duration-300 group-hover:-translate-y-0.5">
                        <MagneticButton
                          type="button"
                          strength={4}
                          wrapperClassName="w-full md:w-auto"
                          onClick={() => onSelectProject(project)}
                          className="w-full md:w-auto py-3 md:py-2.5 md:px-5 rounded-xl border border-[#5E1924]/25 bg-[#5E1924]/5 hover:bg-[#5E1924] hover:text-[#F5EFE6] text-[#5E1924] font-mono text-xs uppercase tracking-[0.12em] font-medium flex items-center justify-center gap-2 active:scale-95 transition-all duration-150 cursor-pointer"
                        >
                          Inspect Architecture
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </MagneticButton>
                      </div>
                    </SpotlightCard>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
