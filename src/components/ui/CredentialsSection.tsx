import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../../data/profile';
import { SpotlightCard } from './SpotlightCard';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function CredentialsSection() {
  const { education, certifications, achievements } = PROFILE;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="credentials"
      className="relative z-10 scroll-mt-20 py-12 md:py-16 px-5 sm:px-8 lg:px-12 bg-transparent"
    >
      <div className="mx-auto max-w-7xl">
        {/* Open Editorial Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.52, ease: EASE_EDITORIAL }}
          className="pb-6 md:pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4"
        >
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#5C1A26]">
              03 / Credentials & Recognition
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-[#262523] leading-[0.98] tracking-tight">
              Academic & Engineering Record
            </h2>
          </div>

          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C8A85]">
            PSIT · AWS GenAI · LeetCode · Google Solution Challenge
          </span>
        </motion.div>

        {/* Tight 3-Column Architectural Strip with Staggered Reveal & Spotlight */}
        <div className="border-y border-[#8C8A85]/28 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#8C8A85]/28">
          {/* Column 1: Education */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0, ease: EASE_EDITORIAL }}
            className="flex"
          >
            <SpotlightCard className="w-full rounded-xl py-8 px-4 sm:px-6 lg:pl-2 lg:pr-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C8A85]">
                  <span>Education</span>
                  <span>{education.period}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-semibold text-[#262523] leading-snug">
                  {education.degree}
                </h3>
                <p className="mt-2 text-sm text-[#4A4A48]">
                  {education.institution}
                </p>
              </div>

              <div className="pt-5 border-t border-[#8C8A85]/22 flex items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8C8A85]">
                    CGPA
                  </div>
                  <div className="mt-1 font-display text-4xl font-semibold text-[#5C1A26] leading-none">
                    {education.cgpa}
                  </div>
                </div>
                <div className="text-right font-mono text-[11px] text-[#4A4A48] space-y-1">
                  {education.secondaryDetails.map((detail) => (
                    <div key={detail}>{detail}</div>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Column 2: AWS Certifications */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.09, ease: EASE_EDITORIAL }}
            className="flex"
          >
            <SpotlightCard className="w-full rounded-xl py-8 px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C8A85]">
                AWS Certifications
              </div>

              <div className="divide-y divide-[#8C8A85]/22">
                {certifications.map((cert, idx) => (
                  <div
                    key={cert.title}
                    className={idx === 0 ? 'pb-5' : 'pt-5'}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5C1A26]">
                      {cert.issuer}
                    </div>
                    <h4 className="mt-1.5 font-display text-xl sm:text-2xl font-semibold text-[#262523] leading-snug">
                      {cert.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-[#4A4A48] leading-relaxed">
                      {cert.focus}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Column 3: Achievements */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.18, ease: EASE_EDITORIAL }}
            className="flex"
          >
            <SpotlightCard className="w-full rounded-xl py-8 px-4 sm:px-6 lg:pr-2 lg:pl-8 flex flex-col justify-between gap-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8C8A85]">
                Achievements
              </div>

              <div className="divide-y divide-[#8C8A85]/22">
                {achievements.map((item, idx) => (
                  <div
                    key={item.title}
                    className={idx === 0 ? 'pb-5' : 'pt-5'}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-3xl font-semibold text-[#5C1A26] leading-none">
                        {item.metric}
                      </span>
                      <h4 className="text-sm font-semibold text-[#262523]">
                        {item.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs text-[#4A4A48] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
