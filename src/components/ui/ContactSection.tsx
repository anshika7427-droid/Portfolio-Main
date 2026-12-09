import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  onCopyEmail: () => void;
}

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function ContactSection({ onCopyEmail }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopyClick = () => {
    onCopyEmail();
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer
      id="contact"
      className="relative z-10 scroll-mt-20 w-full bg-[#5C1A26] text-[#F5EFE6]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 pt-12 pb-24 md:py-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pb-10 md:pb-12 border-b border-[#F5EFE6]/20"
        >
          {/* Left Monumental Editorial Statement */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#EAE0D5]/80">
              04 / Initiate Conversation
            </p>
            <h2 className="mt-4 font-display text-5xl sm:text-7xl font-semibold text-[#F5EFE6] leading-[0.95] tracking-tight">
              Let’s build resilient systems together.
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#EAE0D5]/85 leading-relaxed max-w-xl">
              {PROFILE.status}. Open to Software Development Engineer, Backend
              Engineering, and Applied AI engineering internships.
            </p>

            {/* Magnetic High-Contrast Cream / Outline CTAs */}
            <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-3.5">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                wrapperClassName="w-full sm:w-auto"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#F5EFE6] px-5 sm:px-6 py-3 text-sm font-medium text-[#5C1A26] hover:bg-[#EAE0D5] active:scale-95 transition-all duration-150"
              >
                <Mail className="h-4 w-4 shrink-0" />
                Email Anshika
              </MagneticButton>

              <MagneticButton
                href={PROFILE.links.resume}
                download="Anshika_Resume.pdf"
                wrapperClassName="w-full sm:w-auto"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#F5EFE6]/40 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#F5EFE6] hover:bg-[#F5EFE6] hover:text-[#5C1A26] active:scale-95 transition-all duration-150"
              >
                <FileDown className="h-3.5 w-3.5 shrink-0" />
                Resume
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={handleCopyClick}
                wrapperClassName="col-span-2 sm:col-span-1 w-full sm:w-auto"
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#F5EFE6]/40 px-5 py-3 font-mono text-xs text-[#F5EFE6] hover:bg-[#F5EFE6]/10 hover:border-[#F5EFE6] active:scale-95 transition-all duration-150 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>Copied {PROFILE.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy {PROFILE.email}</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </div>

          {/* Right Direct Channels Ledger */}
          <div className="lg:col-span-5 divide-y divide-[#F5EFE6]/20 border-t lg:border-t-0 border-[#F5EFE6]/20">
            <div className="py-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAE0D5]/70">
                Direct Mail
              </span>
              <button
                type="button"
                onClick={handleCopyClick}
                className="min-h-[44px] inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-[#F5EFE6] hover:text-[#EAE0D5] active:scale-95 transition-all duration-150 cursor-pointer group"
                title="Click to copy email"
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[#EAE0D5]/70 group-hover:text-[#F5EFE6]" />
                )}
              </button>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAE0D5]/70">
                Phone
              </span>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-[#F5EFE6] hover:underline active:scale-95 transition-all duration-150"
              >
                <Phone className="h-3.5 w-3.5 text-[#EAE0D5]/70" />
                {PROFILE.phone}
              </a>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#EAE0D5]/70">
                Profiles
              </span>
              <div className="flex items-center gap-5">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5EFE6] hover:text-[#EAE0D5] active:scale-95 transition-all duration-150"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#F5EFE6] hover:text-[#EAE0D5] active:scale-95 transition-all duration-150"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer Colophon */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#EAE0D5]/70">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · Software Development
            Engineer
          </p>
          <p>React · TypeScript · Tailwind CSS · Three.js</p>
        </div>
      </div>
    </footer>
  );
}
