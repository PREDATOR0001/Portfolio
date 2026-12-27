import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RevealOnScroll, TiltCard } from './motion';

export const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 85%'],
  });

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll className="mb-14 max-w-xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
            <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
            Experience &amp; Education
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
            Industry experience &amp; academic foundation.
          </h2>
        </RevealOnScroll>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          <div className="absolute top-2 bottom-2 left-3 w-px bg-slate-200 sm:left-5 dark:bg-white/10" />
          {/* GPU-composited scaleY instead of layout-thrashing height */}
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-[#765BFF] via-indigo-400 to-[#24D6B1] sm:left-5"
          />

          <div className="space-y-8">
            {portfolioData.experience.map((item, idx) => {
              const isEducation = item.type === 'education';
              const isIntern = item.role.toLowerCase().includes('intern');
              const Icon = isEducation ? GraduationCap : Briefcase;
              const badgeLabel = isEducation
                ? 'Education'
                : isIntern
                  ? 'Internship'
                  : 'Employment';
              const badgeClass = isEducation
                ? 'border-sky-400/35 bg-sky-500/10 text-sky-700 dark:text-sky-300'
                : isIntern
                  ? 'border-amber-400/35 bg-amber-500/10 text-amber-700 dark:text-amber-300'
                  : 'border-[#24D6B1]/35 bg-[#24D6B1]/12 text-[#0d9478] dark:text-[#24D6B1]';

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative"
                >
                  <div className="absolute top-6 -left-8 flex h-7 w-7 items-center justify-center rounded-full border border-[#765BFF]/40 bg-white text-[#765BFF] sm:-left-10 sm:h-9 sm:w-9 dark:bg-[#090D18] dark:text-[#24D6B1]">
                    <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </div>

                  <TiltCard className="p-6 sm:p-7">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <div className="mb-2 flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${badgeClass}`}
                          >
                            {badgeLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-bold text-slate-950 sm:text-xl dark:text-[#F5F7FF]">
                          {item.role}
                        </h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-sm font-medium text-[#765BFF] dark:text-[#24D6B1]">
                          <span>{item.organization}</span>
                          <span className="text-slate-400">•</span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-[#A3ADC2]">
                            <MapPin className="h-3 w-3" />
                            {item.location}
                          </span>
                        </div>
                      </div>

                      <span className="inline-flex w-fit items-center rounded-full border border-slate-200 bg-slate-100/80 px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]">
                        {item.period}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-[#A3ADC2]">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.achievements.map((ach, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#24D6B1]" />
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-slate-200/80 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
