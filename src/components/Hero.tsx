import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { AVAILABILITY_CONFIG, portfolioData } from '../data/portfolio';
import { trackEvent } from '../lib/analytics';
import {
  AnimatedGradient,
  FloatingElement,
  MagneticButton,
  TextReveal,
  TiltCard,
} from './motion';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const { profile } = portfolioData;
  const availability =
    profile.availabilityStatus === 'hidden'
      ? null
      : AVAILABILITY_CONFIG[profile.availabilityStatus];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <AnimatedGradient />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="min-w-0 lg:col-span-7">
            {/* Identity & Availability */}
            {availability && (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="mb-5 flex flex-wrap items-center gap-3"
              >
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase ${availability.badgeClass}`}
                >
                  <span className="relative flex h-2 w-2">
                    {availability.pulse && (
                      <span
                        className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${availability.dotClass}`}
                      />
                    )}
                    <span
                      className={`relative inline-flex h-2 w-2 rounded-full ${availability.dotClass}`}
                    />
                  </span>
                  {availability.label}
                </span>
              </motion.div>
            )}

            {/* Professional Identity Line */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="mb-4 flex items-center gap-2 font-mono text-xs tracking-wide text-[#765BFF] uppercase dark:text-[#24D6B1]"
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>{profile.identityLine}</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-[#F5F7FF]">
              <TextReveal text="Building Intelligent Products &" delay={0.1} />{' '}
              <span className="bg-gradient-to-r from-[#765BFF] via-indigo-400 to-[#24D6B1] bg-clip-text text-transparent">
                <TextReveal text="Digital Experiences." delay={0.28} />
              </span>
            </h1>

            {/* Supporting Description */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-[#A3ADC2]"
            >
              {profile.heroDescription}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                onClick={() => scrollToSection('projects')}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#765BFF] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#765BFF]/25 transition hover:bg-[#6446ff]"
              >
                <span className="animate-shimmer pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <span>Explore My Work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition hover:border-[#765BFF]/60 hover:text-[#765BFF] dark:border-white/15 dark:bg-[#151D30] dark:text-[#F5F7FF] dark:hover:border-[#24D6B1]/60 dark:hover:text-[#24D6B1]"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-transparent px-5 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-400 dark:border-white/10 dark:text-[#A3ADC2] dark:hover:border-white/25 dark:hover:text-[#F5F7FF]"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
              </MagneticButton>
            </motion.div>

            {/* Links Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.48 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                {profile.name}
              </span>
              <span className="h-px w-6 bg-slate-300 dark:bg-white/15" />
              <a
                href={`mailto:${profile.email}`}
                onClick={() => trackEvent('email_click', { location: 'hero' })}
                className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-slate-200 bg-white/80 px-3 py-1.5 font-mono text-[11px] text-slate-700 transition hover:border-[#765BFF]/50 hover:text-[#765BFF] sm:text-xs dark:border-white/10 dark:bg-[#151D30]/80 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#765BFF] dark:text-[#24D6B1]" />
                <span className="truncate">{profile.email}</span>
              </a>
              {profile.socials.github && (
                <a
                  href={profile.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('github_profile_click', { location: 'hero' })}
                  aria-label="GitHub profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-[#765BFF]/50 dark:border-white/10 dark:bg-[#151D30]/80 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]"
                >
                  <Github className="h-4 w-4" />
                </a>
              )}
              {profile.socials.linkedin && (
                <a
                  href={profile.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => trackEvent('linkedin_profile_click', { location: 'hero' })}
                  aria-label="LinkedIn profile"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white/80 text-slate-700 transition hover:border-[#765BFF]/50 dark:border-white/10 dark:bg-[#151D30]/80 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Floating UI Card */}
          <motion.div
            initial={{ opacity: 0, x: 24, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 sm:pb-7 lg:col-span-5"
          >
            <TiltCard
              spotlightColor="rgba(118, 91, 255, 0.22)"
              className="p-4 shadow-2xl shadow-slate-900/10 sm:p-6 sm:pb-14 dark:shadow-black/50"
            >
              <div className="mb-4 flex items-center justify-between border-b border-slate-200/80 pb-3 dark:border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#24D6B1]" />
                  <span className="ml-2 font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                    system.architecture.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#765BFF]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#765BFF] dark:text-[#24D6B1]">
                  <Terminal className="h-3 w-3" />
                  PROD
                </span>
              </div>

              <pre className="max-w-full overflow-x-auto font-mono text-[11px] leading-6 text-slate-700 sm:text-xs dark:text-[#A3ADC2]">
                <code>
                  <span className="text-[#765BFF] dark:text-[#a896ff]">export const</span>{' '}
                  <span className="text-sky-600 dark:text-[#24D6B1]">engineer</span>{' '}
                  <span className="text-slate-400">=</span> {'{\n'}
                  {'  '}name:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &quot;{profile.name}&quot;
                  </span>
                  {',\n'}
                  {'  '}role:{' '}
                  <span className="text-emerald-600 dark:text-emerald-400">
                    &quot;Full Stack Developer&quot;
                  </span>
                  {',\n'}
                  {'  '}stack: [
                  <span className="text-amber-600 dark:text-amber-300">&quot;React&quot;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&quot;TS&quot;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&quot;Node&quot;</span>,{' '}
                  <span className="text-amber-600 dark:text-amber-300">&quot;Gemini&quot;</span>
                  ],{'\n'}
                  {'  '}data:{' '}
                  <span className="text-indigo-600 dark:text-[#a896ff]">
                    &quot;PostgreSQL · Drizzle ORM&quot;
                  </span>
                  {',\n'}
                  {'  '}cloud:{' '}
                  <span className="text-cyan-600 dark:text-[#24D6B1]">&quot;AWS EC2&quot;</span>
                  {'\n};'}
                </code>
              </pre>

              <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-white/10">
                <div className="mb-2.5 flex items-center justify-between text-xs text-slate-500 dark:text-[#A3ADC2]">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Code2 className="h-3.5 w-3.5 text-[#765BFF]" />
                    CORE CAPABILITIES
                  </span>
                  <span className="font-mono text-[#0d9478] dark:text-[#24D6B1]">
                    ● Verified Stack
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {['SaaS Apps', 'Google Gemini', 'RBAC & Billing', 'Zego / WS', 'AWS EC2'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>
            </TiltCard>

            {/* Floating Highlight Card (Zero Overlap) */}
            <FloatingElement
              offset={5}
              className="absolute bottom-0 left-5 z-20 hidden rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-2.5 shadow-xl backdrop-blur-md sm:flex sm:items-center sm:gap-3 dark:border-white/15 dark:bg-[#0F1728]/95"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#765BFF] to-[#24D6B1] text-xs font-bold text-white">
                AI
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-900 dark:text-[#F5F7FF]">
                  SaaS &amp; GenAI Architecture
                </div>
                <div className="font-mono text-[10px] text-slate-500 dark:text-[#A3ADC2]">
                  End-to-End Full Stack Delivery
                </div>
              </div>
            </FloatingElement>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85 }}
          className="mt-14 flex justify-center lg:mt-18"
        >
          <button
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to About section"
            className="group flex flex-col items-center gap-2 font-mono text-xs text-slate-500 transition hover:text-[#765BFF] dark:text-[#A3ADC2] dark:hover:text-[#24D6B1]"
          >
            <span>SCROLL TO EXPLORE</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-300 dark:border-white/15"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
