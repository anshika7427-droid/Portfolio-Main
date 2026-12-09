import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../../data/projects';
import { ProjectPreview } from './ProjectPreview';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onHoverProject: (index: number | null) => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ProjectsSection({
  onSelectProject,
  onHoverProject,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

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
          className="pb-6 md:pb-8 border-b border-[#8C8A85]/28 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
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

        {/* Alternating Full-Width Editorial Split Showcase */}
        <div className="mt-10 md:mt-12 space-y-12 md:space-y-16">
          {PROJECTS.map((project, idx) => {
            const visualFirst = idx % 2 === 0;

            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-65px' }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.085, 0.25),
                  ease: EASE_EDITORIAL,
                }}
                onMouseEnter={() => onHoverProject(idx)}
                onMouseLeave={() => onHoverProject(null)}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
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
                      onHoverProject(hovering ? idx : null)
                    }
                  />
                </div>

                {/* Editorial Side — Mouse-Tracking Spotlight Surface + Staggered Details */}
                <div
                  className={`lg:col-span-5 ${
                    visualFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <SpotlightCard className="rounded-2xl p-4 sm:p-6 transition-colors">
                    <div className="flex items-baseline justify-between border-b border-[#8C8A85]/28 pb-4">
                      <span className="font-display text-6xl sm:text-7xl font-light text-[#8C8A85]/55 leading-none select-none">
                        {project.index}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C1A26] text-right transition-transform duration-300 group-hover:-translate-y-0.5">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-3xl sm:text-4xl font-semibold text-[#262523] leading-[1.12]">
                      {project.title}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[#4A4A48] leading-relaxed">
                      {project.summary}
                    </p>

                    {/* 3 Inline Metrics Separated by 1px Vertical Hairlines */}
                    <div className="mt-6 py-4 border-y border-[#8C8A85]/28 grid grid-cols-3 divide-x divide-[#8C8A85]/30">
                      {project.metrics.map((metric, mIdx) => (
                        <div
                          key={metric.label}
                          className={mIdx === 0 ? 'pr-3' : 'px-3'}
                        >
                          <div className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#8C8A85] truncate">
                            {metric.label}
                          </div>
                          <div className="mt-1 text-xs sm:text-sm font-semibold text-[#262523] leading-snug">
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Minimal Monospace Tech Tags */}
                    <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] text-[#4A4A48]">
                      {project.stack.slice(0, 8).map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-3">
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

                    {/* Unified Underlined Magnetic CTA Link */}
                    <div className="mt-6 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <MagneticButton
                        type="button"
                        strength={4}
                        onClick={() => onSelectProject(project)}
                        className="min-h-[44px] md:min-h-0 inline-flex items-center gap-2 border-b border-[#5C1A26] pb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#5C1A26] hover:text-[#7A2334] hover:border-[#7A2334] active:scale-95 transition-all duration-150 cursor-pointer"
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
        </div>
      </div>
    </section>
  );
}
