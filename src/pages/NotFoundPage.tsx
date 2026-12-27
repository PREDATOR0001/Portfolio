import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Compass, Mail, User } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { AnimatedGradient, MagneticButton, PageTransition } from '../components/motion';

interface NotFoundPageProps {
  onNavigateSection: (sectionId: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigateSection,
}) => {
  useEffect(() => {
    const prev = document.title;
    document.title = `404 — Page Not Found | ${portfolioData.profile.name}`;
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <PageTransition routeKey="404">
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden px-4 pt-28 pb-20 sm:px-6">
        <AnimatedGradient />

        <div className="relative z-10 mx-auto w-full max-w-xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#765BFF]/30 bg-[#765BFF]/12 text-[#765BFF] dark:border-[#24D6B1]/30 dark:bg-[#24D6B1]/10 dark:text-[#24D6B1]"
          >
            <Compass className="h-7 w-7" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-display text-7xl leading-none font-bold tracking-tight sm:text-8xl"
          >
            <span className="bg-gradient-to-r from-[#765BFF] via-indigo-400 to-[#24D6B1] bg-clip-text text-transparent">
              404
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-[#F5F7FF]"
          >
            This page couldn&apos;t be found.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#A3ADC2]"
          >
            The link you followed may be broken or the project route may have moved. Head back home or jump straight into my featured work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticButton
              onClick={() => onNavigateSection('hero')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#765BFF] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#765BFF]/25 transition hover:bg-[#6446ff]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </MagneticButton>

            <MagneticButton
              onClick={() => onNavigateSection('projects')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-[#765BFF]/60 hover:text-[#765BFF] dark:border-white/15 dark:bg-[#151D30] dark:text-[#F5F7FF] dark:hover:border-[#24D6B1]/60 dark:hover:text-[#24D6B1]"
            >
              <span>Explore Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex items-center justify-center gap-5 border-t border-slate-200/80 pt-6 dark:border-white/10"
          >
            <button
              type="button"
              onClick={() => onNavigateSection('about')}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 transition hover:text-[#765BFF] dark:text-[#A3ADC2] dark:hover:text-[#24D6B1]"
            >
              <User className="h-3.5 w-3.5" />
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigateSection('contact')}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 transition hover:text-[#765BFF] dark:text-[#A3ADC2] dark:hover:text-[#24D6B1]"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </button>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
};

export default NotFoundPage;
