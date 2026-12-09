import { useState } from 'react';
import type { ProjectItem } from '../../data/projects';
import { TiltCard } from './TiltCard';

interface ProjectPreviewProps {
  project: ProjectItem;
  onInspect: () => void;
  onHoverChange: (hovering: boolean) => void;
}

export function ProjectPreview({
  project,
  onInspect,
  onHoverChange,
}: ProjectPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <TiltCard
      maxTilt={5}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onClick={onInspect}
      className="group relative cursor-pointer rounded-2xl border border-[#8C8A85]/24 shadow-[0_24px_65px_rgba(38,37,35,0.1)] group-hover:shadow-[0_28px_75px_rgba(92,26,38,0.16)] transition-shadow duration-500 overflow-hidden"
    >
      {!imgFailed ? (
        <div className="overflow-hidden rounded-2xl">
          <img
            src={project.previewImage}
            alt={`${project.title} landing page preview`}
            onError={() => setImgFailed(true)}
            className="block w-full h-auto object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
          />
        </div>
      ) : (
        <div className="sm:aspect-[16/9] rounded-2xl bg-[#EAE0D5]/70 flex items-center justify-center p-8 text-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#5C1A26]">
              {project.index} · {project.category}
            </p>
            <p className="mt-2 font-display text-2xl font-semibold text-[#262523]">
              {project.title}
            </p>
          </div>
        </div>
      )}
    </TiltCard>
  );
}
