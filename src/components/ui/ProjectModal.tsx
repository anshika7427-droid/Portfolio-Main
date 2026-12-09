import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#262523]/45 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-[#8C8A85]/35 bg-[#F5EFE6] p-6 sm:p-9 shadow-[0_32px_90px_rgba(38,37,35,0.28)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#5C1A26]">
                  System {project.index} · {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#262523] leading-tight"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#8C8A85]">
                  {project.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="shrink-0 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-full border border-[#8C8A85]/35 bg-[#EAE0D5] p-2.5 text-[#262523] hover:bg-[#5C1A26] hover:text-[#F5EFE6] active:scale-95 transition-all duration-150 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Summary */}
            <p className="mt-5 text-sm sm:text-base text-[#4A4A48] leading-relaxed">
              {project.summary}
            </p>

            {/* Key Metrics */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-2xl border border-[#8C8A85]/25 bg-[#EAE0D5]/75 px-4 py-3"
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8C8A85]">
                    {m.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#262523]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Architecture Flow Diagram */}
            <div className="mt-7 rounded-2xl border border-[#8C8A85]/25 bg-[#EAE0D5]/55 p-5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#5C1A26] mb-4">
                <Layers className="h-3.5 w-3.5" />
                <span>Pipeline & Architecture Flow</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                {project.architectureFlow.map((node, idx) => (
                  <div
                    key={node.label}
                    className="relative rounded-xl border border-[#8C8A85]/30 bg-[#F5EFE6] p-3.5"
                  >
                    <div className="font-mono text-[10px] text-[#8C8A85]">
                      0{idx + 1}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-[#262523]">
                      {node.label}
                    </div>
                    <div className="mt-1 text-[11px] text-[#4A4A48] leading-snug">
                      {node.detail}
                    </div>
                    {idx < project.architectureFlow.length - 1 && (
                      <ArrowRight className="hidden sm:block absolute -right-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5C1A26] bg-[#F5EFE6] rounded-full p-0.5 border border-[#8C8A85]/30 z-10" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Highlights */}
            <div className="mt-7">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#262523] mb-3.5">
                Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-[#4A4A48] leading-relaxed"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5C1A26] mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Tech Stack */}
            <div className="mt-7 pt-5 border-t border-[#8C8A85]/25">
              <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#8C8A85] mb-3">
                Technology Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#8C8A85]/30 bg-[#EAE0D5]/75 px-3 py-1 font-mono text-[11px] text-[#262523]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
