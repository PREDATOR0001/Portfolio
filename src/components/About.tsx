import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Cpu, Database, GraduationCap, Layers, MapPin, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { AnimatedCounter, RevealOnScroll, TiltCard } from './motion';

/**
 * Isolated live clock component so the 1s tick never re-renders the entire About section.
 */
const LiveClock: React.FC<{ timeZone: string }> = React.memo(({ timeZone }) => {
  const [timeString, setTimeString] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        setTimeString(
          new Intl.DateTimeFormat('en-US', {
            timeZone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTimeString(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const id = setInterval(updateTime, 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <div className="shrink-0 whitespace-nowrap rounded-xl border border-slate-200 bg-slate-100/80 px-3 py-2 text-right font-mono text-xs font-semibold tabular-nums text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#24D6B1]">
      {timeString || '--:--:--'}
    </div>
  );
});
LiveClock.displayName = 'LiveClock';

export const About: React.FC = () => {
  const { profile, stats } = portfolioData;

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <RevealOnScroll className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
            <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
            About Me
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
            Engineering scalable SaaS platforms &amp; intelligent AI products.
          </h2>
        </RevealOnScroll>

        <div className="grid gap-5 lg:grid-cols-12">
          <RevealOnScroll className="min-w-0 lg:col-span-7">
            <TiltCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-lg bg-[#765BFF]/10 px-3 py-1 font-mono text-xs text-[#765BFF] dark:text-[#a896ff]">
                  <Compass className="h-3.5 w-3.5" />
                  Background &amp; Engineering Focus
                </div>
                <div className="space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#A3ADC2]">
                  {profile.aboutParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-slate-200/80 pt-6 sm:grid-cols-4 dark:border-white/10">
                {[
                  { icon: GraduationCap, label: 'MCA Candidate' },
                  { icon: Cpu, label: 'Gemini GenAI' },
                  { icon: Database, label: 'PostgreSQL DB' },
                  { icon: Zap, label: 'AWS Deploy' },
                ].map((pill) => (
                  <div
                    key={pill.label}
                    className="flex items-center gap-2 rounded-xl border border-slate-200/70 bg-slate-50/80 px-3 py-2 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#F5F7FF]"
                  >
                    <pill.icon className="h-3.5 w-3.5 shrink-0 text-[#765BFF] dark:text-[#24D6B1]" />
                    <span className="truncate">{pill.label}</span>
                  </div>
                ))}
              </div>
            </TiltCard>
          </RevealOnScroll>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <RevealOnScroll delay={0.08}>
              <TiltCard spotlightColor="rgba(36, 214, 177, 0.16)" className="p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3 sm:flex-nowrap">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                      <MapPin className="h-3.5 w-3.5 text-[#24D6B1]" />
                      LOCATION &amp; TIMEZONE
                    </div>
                    <div className="mt-2 font-display text-lg font-semibold text-slate-900 dark:text-[#F5F7FF]">
                      {profile.location}
                    </div>
                    <div className="mt-1 font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                      {profile.timezone}
                    </div>
                  </div>
                  <LiveClock timeZone={profile.ianaTimezone} />
                </div>
              </TiltCard>
            </RevealOnScroll>

            <RevealOnScroll delay={0.14} className="flex-1">
              <TiltCard spotlightColor="rgba(118, 91, 255, 0.16)" className="h-full p-6">
                <div className="flex items-center gap-2 font-mono text-xs text-[#765BFF] uppercase dark:text-[#24D6B1]">
                  <Layers className="h-3.5 w-3.5" />
                  Core Pillars
                </div>
                <ul className="mt-4 space-y-3">
                  {profile.currentFocus.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-slate-700 dark:text-[#A3ADC2]"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#765BFF] to-[#24D6B1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </RevealOnScroll>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <TiltCard className="p-5 sm:p-6">
                <div className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-[#F5F7FF]">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-xs text-slate-500 dark:text-[#A3ADC2]">
                  {stat.detail}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
