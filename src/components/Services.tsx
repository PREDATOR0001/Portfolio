import React from 'react';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  LayoutDashboard,
  Palette,
  RefreshCw,
  Webhook,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton, RevealOnScroll, StaggerContainer, StaggerItem, TiltCard } from './motion';

const serviceIcons: Record<string, React.FC<{ className?: string }>> = {
  'full-stack-web': Code2,
  'saas-dev': Layers,
  'ai-integration': BrainCircuit,
  'custom-dashboards': LayoutDashboard,
  'api-development': Webhook,
  'database-architecture': Database,
  'ui-ux-implementation': Palette,
  'app-modernization': RefreshCw,
};

export const Services: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealOnScroll className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
              <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
              Services
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
              How I help teams ship modern software &amp; AI products.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#A3ADC2]">
              From zero-to-one SaaS MVPs and AI integrations to modernizing existing web applications for speed, clarity, and reliability.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <MagneticButton
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 rounded-xl bg-[#765BFF] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#765BFF]/25 transition hover:bg-[#6446ff]"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </RevealOnScroll>
        </div>

        <StaggerContainer className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.services.map((service) => {
            const Icon = serviceIcons[service.id] ?? Code2;
            return (
              <StaggerItem key={service.id}>
                <TiltCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                  <div>
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-md`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-slate-950 dark:text-[#F5F7FF]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#A3ADC2]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3.5 dark:border-white/10">
                    {service.deliverables.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200/80 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#A3ADC2]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};
