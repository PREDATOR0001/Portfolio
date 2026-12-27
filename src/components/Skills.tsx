import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  FlaskConical,
  Server,
} from 'lucide-react';
import { portfolioData, type SkillCategory } from '../data/portfolio';
import { RevealOnScroll, TiltCard } from './motion';

const categories: Array<'All' | SkillCategory> = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'AI',
  'Cloud & Tools',
  'Testing',
];

const categoryIcons: Record<SkillCategory, React.FC<{ className?: string }>> = {
  Frontend: Code2,
  Backend: Server,
  Database: Database,
  AI: BrainCircuit,
  'Cloud & Tools': Cloud,
  Testing: FlaskConical,
};

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filteredGroups =
    selectedCategory === 'All'
      ? portfolioData.skillGroups
      : portfolioData.skillGroups.filter((s) => s.category === selectedCategory);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealOnScroll className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
              <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
              Skills &amp; Technology Stack
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
              Production technologies across the full stack.
            </h2>
          </RevealOnScroll>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white/75 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0F1728]/80">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-xl px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white dark:text-[#090D18]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#765BFF] dark:bg-[#24D6B1]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Skill Cards (Zero arbitrary percentage bars) */}
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group, idx) => {
              const Icon = categoryIcons[group.category];
              return (
                <motion.div
                  key={group.category}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                >
                  <TiltCard className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${group.accent} text-white shadow-md`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <span className="font-mono text-[10px] tracking-wider text-[#765BFF] uppercase dark:text-[#24D6B1]">
                            {group.category}
                          </span>
                          <h3 className="font-display text-base font-semibold text-slate-950 dark:text-[#F5F7FF]">
                            {group.name}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-[#A3ADC2]">
                        {group.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-4 dark:border-white/10">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-lg border border-slate-200/90 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Infinite Tech Marquee */}
        <div className="marquee-container relative mt-14 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/60 py-5 backdrop-blur-md dark:border-white/10 dark:bg-[#0F1728]/60">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[var(--bg-primary)] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[var(--bg-primary)] to-transparent" />

          <div className="flex w-max animate-marquee-left gap-3">
            {[...portfolioData.marqueeTech, ...portfolioData.marqueeTech].map((item, i) => (
              <span
                key={`row1-${i}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2 font-mono text-xs font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#765BFF]" />
                {item}
              </span>
            ))}
          </div>

          <div className="mt-3 flex w-max animate-marquee-right gap-3">
            {[
              ...portfolioData.marqueeTech.slice().reverse(),
              ...portfolioData.marqueeTech.slice().reverse(),
            ].map((item, i) => (
              <span
                key={`row2-${i}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/90 px-4 py-2 font-mono text-xs font-medium text-slate-700 shadow-sm dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#24D6B1]" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
