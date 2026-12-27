import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { portfolioData, type Project, type ProjectCategory, type ProjectStatus } from '../data/portfolio';
import { ProjectMockup } from './ProjectMockup';
import { RevealOnScroll, TiltCard } from './motion';
import { trackEvent } from '../lib/analytics';

const statusBadgeStyles: Record<ProjectStatus, string> = {
  Live: 'bg-[#24D6B1]/15 text-[#0d9478] dark:text-[#24D6B1]',
  Demo: 'bg-sky-500/15 text-sky-700 dark:text-sky-300',
  'In Development': 'bg-amber-500/12 text-amber-700 dark:text-amber-300',
  Archived: 'bg-slate-200/80 text-slate-600 dark:bg-white/10 dark:text-[#A3ADC2]',
};

interface ProjectsProps {
  onOpenCaseStudy: (slug: string) => void;
}

const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'AI & SaaS',
  'Full-Stack',
  'Systems & Platforms',
];

export const Projects: React.FC<ProjectsProps> = ({ onOpenCaseStudy }) => {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');

  const visibleProjects: Project[] =
    filter === 'All'
      ? portfolioData.projects
      : portfolioData.projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <RevealOnScroll className="max-w-xl">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs tracking-widest text-[#765BFF] uppercase dark:text-[#24D6B1]">
              <span className="h-px w-6 bg-[#765BFF] dark:bg-[#24D6B1]" />
              Featured Projects
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-[#F5F7FF]">
              Real-world products engineered from schema to production.
            </h2>
          </RevealOnScroll>

          {/* Animated Category Filter */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-slate-200/80 bg-white/75 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0F1728]/80">
            {projectCategories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'text-white dark:text-[#090D18]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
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

        {/* Bento Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const isFeatured = Boolean(project.featured);
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className={
                    isFeatured || visibleProjects.length === 1
                      ? 'md:col-span-2 lg:col-span-6'
                      : 'lg:col-span-3'
                  }
                >
                  <TiltCard
                    spotlightColor={`${project.accentColor}28`}
                    className="h-full cursor-pointer p-5 sm:p-7"
                    onClick={() => onOpenCaseStudy(project.slug)}
                  >
                    <div
                      className={`grid h-full gap-6 ${
                        isFeatured ? 'items-center lg:grid-cols-12' : 'grid-cols-1'
                      }`}
                    >
                      {/* Visual Preview */}
                      <div
                        className={`${
                          isFeatured ? 'h-60 sm:h-68 lg:col-span-5' : 'h-48 sm:h-52'
                        }`}
                      >
                        <ProjectMockup
                          variant={project.mockupVariant}
                          accentColor={project.accentColor}
                          imageSrc={project.previewImage}
                          imageAlt={project.previewAlt}
                          liveUrl={project.liveUrl}
                        />
                      </div>

                      {/* Details */}
                      <div
                        className={`flex flex-col justify-between ${
                          isFeatured ? 'lg:col-span-7' : ''
                        }`}
                      >
                        <div>
                          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-lg bg-[#765BFF]/12 px-2.5 py-1 font-mono text-[11px] font-medium text-[#765BFF] dark:text-[#a896ff]">
                                {project.category}
                              </span>
                              {project.featured && (
                                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-amber-600 dark:text-amber-300">
                                  <Sparkles className="h-3 w-3" />
                                  Featured
                                </span>
                              )}
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium ${statusBadgeStyles[project.status]}`}
                              >
                                <span
                                  className={`h-1.5 w-1.5 rounded-full ${
                                    project.status === 'Live'
                                      ? 'bg-[#24D6B1]'
                                      : project.status === 'Demo'
                                        ? 'bg-sky-400'
                                        : project.status === 'In Development'
                                          ? 'bg-amber-400'
                                          : 'bg-slate-400'
                                  }`}
                                />
                                {project.status}
                              </span>
                            </div>
                            <span className="font-mono text-xs text-slate-500 dark:text-[#A3ADC2]">
                              {project.year}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-bold text-slate-950 transition-colors group-hover:text-[#765BFF] sm:text-2xl dark:text-[#F5F7FF] dark:group-hover:text-[#24D6B1]">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-[#A3ADC2]">
                            {project.subtitle}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-[#A3ADC2]">
                            {project.summary}
                          </p>

                          {/* Mini Architecture Strip */}
                          <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-white/[0.03]">
                            {project.metrics.map((m) => (
                              <div key={m.label} className="min-w-0">
                                <div className="font-display text-[12px] leading-tight font-bold text-slate-900 sm:text-[13px] dark:text-[#F5F7FF]">
                                  {m.value}
                                </div>
                                <div className="mt-0.5 font-mono text-[10px] text-slate-500 dark:text-[#A3ADC2]">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech Stack & CTAs */}
                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-white/10">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech.slice(0, 4).map((t) => (
                              <span
                                key={t}
                                className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                              >
                                {t}
                              </span>
                            ))}
                            {project.tech.length > 4 && (
                              <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                                +{project.tech.length - 4}
                              </span>
                            )}
                          </div>

                          <div
                            className="flex items-center gap-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() =>
                                  trackEvent('project_repo_click', { project: project.title })
                                }
                                aria-label={`${project.title} GitHub repository`}
                                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-[#765BFF] hover:text-[#765BFF] dark:border-white/10 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]"
                              >
                                <Github className="h-3.5 w-3.5" />
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={() =>
                                  trackEvent('project_demo_click', { project: project.title })
                                }
                                aria-label={`${project.title} Live Website`}
                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#24D6B1]/40 bg-[#24D6B1]/10 px-3 py-1.5 text-xs font-medium text-[#0d9478] transition hover:bg-[#24D6B1]/20 dark:text-[#24D6B1]"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                Live Demo
                              </a>
                            )}
                            <button
                              onClick={() => onOpenCaseStudy(project.slug)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#765BFF] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#6446ff]"
                            >
                              View Case Study
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
