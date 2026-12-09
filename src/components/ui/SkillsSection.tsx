import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { SpotlightCard } from './SpotlightCard';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

const MOBILE_TAB_LABELS: Record<string, string> = {
  languages: 'Languages',
  backend: 'Backend',
  frontend: 'Frontend',
  databases: 'Databases',
  'ml-ai': 'ML & AI',
  'core-cs': 'Core CS & Tools',
};

const SKILL_ALIASES: Record<string, string[]> = {
  'React.js': ['React'],
  'JavaScript (ES6+)': ['JavaScript'],
  'Firebase Firestore': ['Firebase Firestore (NoSQL)'],
  'REST API Design': ['FastAPI'],
  Microservices: ['FastAPI', 'Firebase Firestore (NoSQL)'],
  SQL: ['SQLite', 'SQLAlchemy'],
  'Multi-Agent AI Pipelines': ['Ollama', 'Groq API', 'Gemini API'],
  'Prompt Grounding': ['Ollama', 'Groq API', 'Gemini API', 'Llama 3.3 70B'],
};

const EXTRA_SKILL_CONTEXT: Record<string, string> = {
  'Tailwind CSS': 'Applied in: Portfolio 3D & Modern Web UIs',
  HTML: 'Applied in: AURA, RESOLVE, SETU & SEMS',
  CSS: 'Applied in: AURA, RESOLVE, SETU & SEMS',
  PostgreSQL: 'Relational schema design & transactional queries',
  MySQL: 'Relational database design & query optimization',
  Java: 'Core OOP, DSA & backend problem solving (LeetCode 150+)',
  C: 'Systems programming, memory & OS fundamentals',
  DSA: 'Applied in: 150+ LeetCode problems & SEMS scheduler',
  OOD: 'Applied across: AURA, RESOLVE, SETU & SEMS',
  OS: 'Core CS foundation · Concurrency & process scheduling',
  'Computer Networking': 'Applied in: REST APIs, HTTPX & SSE streaming',
  Git: 'Version control across all engineering projects',
  GitHub: 'Source hosting & Google Solution Challenge workflow',
  'VS Code': 'Primary development & debugging environment',
};

function getSkillContextLabel(skill: string): string {
  const candidates = [skill, ...(SKILL_ALIASES[skill] ?? [])];
  const matchedTitles = PROJECTS.filter((project) =>
    project.stack.some((tech) => candidates.includes(tech))
  ).map((p) => p.title.split(' — ')[0]);

  if (matchedTitles.length > 0) {
    if (matchedTitles.length === 1) {
      return `Applied in: ${matchedTitles[0]}`;
    }
    const last = matchedTitles[matchedTitles.length - 1];
    const rest = matchedTitles.slice(0, -1).join(', ');
    return `Applied in: ${rest} & ${last}`;
  }

  return EXTRA_SKILL_CONTEXT[skill] ?? 'Core engineering capability';
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const [selectedSkill, setSelectedSkill] = useState<string | null>('FastAPI');
  const [expandAll, setExpandAll] = useState(false);

  const activeIndex = SKILL_GROUPS.findIndex((g) => g.id === activeGroupId);
  const activeGroup = SKILL_GROUPS[activeIndex >= 0 ? activeIndex : 0];

  const handleSelectTab = (groupId: string) => {
    setActiveGroupId(groupId);
    const nextGroup = SKILL_GROUPS.find((g) => g.id === groupId);
    if (nextGroup) {
      setSelectedSkill(nextGroup.items[0] ?? null);
    }
  };

  const renderSkillCard = (
    group: (typeof SKILL_GROUPS)[number],
    idx: number
  ) => (
    <div className="rounded-2xl bg-[#FBF9F5] border border-[#1C1917]/10 p-5 shadow-sm">
      <div className="flex items-baseline justify-between gap-3">
        <div className="flex items-baseline gap-2.5">
          <span className="font-mono text-xs font-medium text-[#5E1924]">
            0{idx + 1}
          </span>
          <h3 className="font-display text-2xl font-semibold text-[#262523]">
            {group.title}
          </h3>
        </div>
        <span className="font-mono text-[10px] text-[#8C8A85]">
          {group.items.length} skills
        </span>
      </div>

      <p className="mt-1 text-xs text-[#4A4A48] leading-relaxed">
        {group.subtitle}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => {
          const isSelected = selectedSkill === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() =>
                setSelectedSkill((prev) => (prev === item ? null : item))
              }
              className={`rounded-full border px-3 py-1.5 font-mono text-xs active:scale-95 transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'border-[#5E1924] bg-[#5E1924]/10 text-[#5E1924] font-medium'
                  : 'border-[#1C1917]/14 bg-[#F3EFE6]/70 text-[#262523]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Contextual Bar Showing Projects Using the Selected Skill */}
      <AnimatePresence mode="wait">
        {selectedSkill && group.items.includes(selectedSkill) && (
          <motion.div
            key={selectedSkill}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
            className="mt-4 pt-3 border-t border-[#1C1917]/10 flex items-start gap-2"
          >
            <Layers className="h-3.5 w-3.5 text-[#5E1924] shrink-0 mt-0.5" />
            <p className="font-mono text-[11px] text-[#4A4A48] leading-snug">
              <span className="font-semibold text-[#5E1924]">
                {selectedSkill}
              </span>{' '}
              · {getSkillContextLabel(selectedSkill)}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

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
          className="pb-6 md:pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4 md:gap-6"
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5C1A26]">
                02 / Technical Ledger
              </p>

              {/* Mobile-Only View All / Compact Tabs Toggle */}
              <button
                type="button"
                onClick={() => setExpandAll((prev) => !prev)}
                className="md:hidden font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E1924] underline underline-offset-4 active:scale-95 transition-transform duration-150 cursor-pointer"
              >
                {expandAll
                  ? 'Compact Tabs'
                  : `View All (${SKILL_GROUPS.length})`}
              </button>
            </div>

            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-[#262523] leading-[0.98] tracking-tight">
              Systems, Languages &amp; AI Stack
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4A48] max-w-md leading-relaxed">
            Engineered across Python/FastAPI microservices, typed React
            interfaces, relational &amp; NoSQL storage, and explainable ML pipelines.
          </p>
        </motion.div>

        {/* ==================== MOBILE INTERACTIVE TABBED CARD (< 768px) ==================== */}
        <div className="block md:hidden">
          {!expandAll ? (
            <>
              {/* Horizontal Scrollable Category Tabs */}
              <div
                role="tablist"
                aria-label="Skill categories"
                className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {SKILL_GROUPS.map((group) => {
                  const isActive = group.id === activeGroup.id;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectTab(group.id)}
                      className={`min-h-[38px] shrink-0 rounded-full px-3.5 py-1.5 font-mono text-xs active:scale-95 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'bg-[#5E1924] text-white font-medium shadow-sm border border-[#5E1924]'
                          : 'bg-[#FBF9F5] border border-[#1C1917]/15 text-[#1C1917]/75'
                      }`}
                    >
                      {MOBILE_TAB_LABELS[group.id] ?? group.title}
                    </button>
                  );
                })}
              </div>

              {/* Single Elevated Active Category Card */}
              <div className="mt-2.5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeGroup.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  >
                    {renderSkillCard(activeGroup, activeIndex)}
                  </motion.div>
                </AnimatePresence>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              {SKILL_GROUPS.map((group, idx) => (
                <div key={group.id}>{renderSkillCard(group, idx)}</div>
              ))}
            </div>
          )}
        </div>

        {/* ==================== DESKTOP ARCHITECTURAL LEDGER (>= 768px) ==================== */}
        <div className="hidden md:block border-y border-[#8C8A85]/28 divide-y divide-[#8C8A85]/28">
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
