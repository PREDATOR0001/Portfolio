import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useToast } from './motion';
import { trackEvent } from '../lib/analytics';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  const { profile, skillGroups, experience, projects, certifications } = portfolioData;
  const { pushToast } = useToast();

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      window.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-10 dark:border-white/15 dark:bg-[#0F1728]"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 dark:border-white/10">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-2xl font-bold text-slate-950 dark:text-[#F5F7FF]"
                >
                  {profile.name}
                </h2>
                <p className="font-mono text-xs text-[#765BFF] dark:text-[#24D6B1]">
                  {profile.identityLine} · {profile.location}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                  {profile.email} · github.com/PREDATOR0001 · linkedin.com/in/aditya-kumar--gupta
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href="/resume.pdf"
                  download="Aditya_Kumar_Gupta_Resume.pdf"
                  onClick={() => {
                    trackEvent('resume_download', { file: 'Aditya_Kumar_Gupta_Resume.pdf' });
                    pushToast({
                      variant: 'success',
                      title: 'Downloading Resume PDF',
                      description: 'Aditya_Kumar_Gupta_Resume.pdf',
                    });
                  }}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#765BFF] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-[#765BFF]/20 transition hover:bg-[#6446ff]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-[#765BFF]/40 dark:border-white/10 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6 text-sm">
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Summary
                </h3>
                <p className="mt-2 leading-relaxed text-slate-700 dark:text-[#F5F7FF]">
                  {profile.heroDescription} {profile.aboutParagraphs[0]}
                </p>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Experience &amp; Education
                </h3>
                <div className="mt-3 space-y-4">
                  {experience.map((item) => (
                    <div key={item.id} className="border-l-2 border-[#765BFF]/50 pl-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div className="font-semibold text-slate-950 dark:text-[#F5F7FF]">
                          {item.role} —{' '}
                          <span className="text-[#765BFF] dark:text-[#24D6B1]">
                            {item.organization}
                          </span>
                        </div>
                        <span className="font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                          {item.period}
                        </span>
                      </div>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-600 dark:text-[#A3ADC2]">
                        {item.achievements.map((a, idx) => (
                          <li key={idx}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Projects
                </h3>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {projects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-slate-200 p-3 dark:border-white/10"
                    >
                      <div className="font-semibold text-slate-900 dark:text-[#F5F7FF]">
                        {p.title}
                      </div>
                      <div className="mt-0.5 text-xs text-slate-600 dark:text-[#A3ADC2]">
                        {p.subtitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Technical Skills
                </h3>
                <div className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-[#A3ADC2]">
                  {skillGroups.map((group) => (
                    <div key={group.category}>
                      <span className="font-semibold text-slate-900 dark:text-[#F5F7FF]">
                        {group.category}:
                      </span>{' '}
                      {group.items.join(', ')}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                  Licenses &amp; Certifications ({certifications.length})
                </h3>
                <ul className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2 dark:text-[#A3ADC2]">
                  {certifications.map((c) => (
                    <li key={c.title} className="leading-snug">
                      <span className="font-semibold text-slate-900 dark:text-[#F5F7FF]">
                        {c.title}
                      </span>{' '}
                      — {c.issuer}
                      {c.issued ? ` (${c.issued})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
