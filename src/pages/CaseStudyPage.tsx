import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  ShieldAlert,
  Sparkles,
  Target,
  Wrench,
} from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolio';
import { ProjectMockup } from '../components/ProjectMockup';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { MagneticButton, PageTransition, TiltCard } from '../components/motion';
import { trackEvent } from '../lib/analytics';

interface CaseStudyPageProps {
  project: Project;
  onNavigateHome: (sectionId?: string) => void;
  onOpenProject: (slug: string) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  project,
  onNavigateHome,
  onOpenProject,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const prevTitle = document.title;
    document.title = `${project.title} — Case Study | ${portfolioData.profile.name}`;
    trackEvent('case_study_view', { project: project.title, slug: project.slug });
    return () => {
      document.title = prevTitle;
    };
  }, [project.title, project.slug]);

  const currentIdx = portfolioData.projects.findIndex((p) => p.slug === project.slug);
  const nextProject =
    portfolioData.projects[(currentIdx + 1) % portfolioData.projects.length];

  return (
    <PageTransition routeKey={project.slug}>
      <article className="relative pt-28 pb-24 sm:pt-32 sm:pb-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Back Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => onNavigateHome('projects')}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/80 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#765BFF]/60 hover:text-[#765BFF] dark:border-white/10 dark:bg-[#151D30]/80 dark:text-[#F5F7FF] dark:hover:border-[#765BFF]/60"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Projects
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <MagneticButton
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('project_demo_click', { project: project.title })
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-[#765BFF] px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-[#765BFF]/25 transition hover:bg-[#6446ff]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Project
                </MagneticButton>
              )}
              {project.repoUrl && (
                <MagneticButton
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('project_repo_click', { project: project.title })
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#765BFF] dark:border-white/15 dark:bg-[#151D30] dark:text-[#F5F7FF]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Repository
                </MagneticButton>
              )}
            </div>
          </div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs text-[#765BFF] dark:text-[#24D6B1]">
              <span className="rounded-lg bg-[#765BFF]/12 px-2.5 py-1 text-[#765BFF] dark:text-[#a896ff]">
                {project.category}
              </span>
              <span>·</span>
              <span className="text-slate-600 dark:text-[#A3ADC2]">{project.year}</span>
              <span>·</span>
              <span className="text-slate-600 dark:text-[#A3ADC2]">{project.role}</span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 ${
                  project.status === 'Live'
                    ? 'bg-[#24D6B1]/15 text-[#0d9478] dark:text-[#24D6B1]'
                    : project.status === 'Demo'
                      ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300'
                      : 'bg-amber-500/12 text-amber-700 dark:text-amber-300'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === 'Live'
                      ? 'bg-[#24D6B1]'
                      : project.status === 'Demo'
                        ? 'bg-sky-400'
                        : 'bg-amber-400'
                  }`}
                />
                {project.status}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-[#F5F7FF]">
              {project.title}
            </h1>
            <p className="mt-2 text-lg font-medium text-slate-600 dark:text-[#A3ADC2]">
              {project.subtitle}
            </p>
          </motion.div>

          {/* Visual Showcase */}
          <div className="mt-8 aspect-[16/10] w-full overflow-hidden rounded-xl sm:aspect-[16/9]">
            <ProjectMockup
              variant={project.mockupVariant}
              accentColor={project.accentColor}
              imageSrc={project.previewImage}
              imageAlt={project.previewAlt}
              liveUrl={project.liveUrl}
            />
          </div>

          {/* Key Highlights Strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <TiltCard key={metric.label} tilt={false} className="p-4 text-center">
                <div className="font-display text-xl font-bold text-slate-950 dark:text-[#F5F7FF]">
                  {metric.value}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                  {metric.label}
                </div>
              </TiltCard>
            ))}
          </div>

          {/* Case Study Sections */}
          <div className="mt-10 space-y-6">
            {/* 1. Overview */}
            <TiltCard tilt={false} className="p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#765BFF] uppercase dark:text-[#24D6B1]">
                <Sparkles className="h-4 w-4" />
                01 · Project Overview
              </div>
              <p className="text-base leading-relaxed text-slate-700 dark:text-[#A3ADC2]">
                {project.description}
              </p>
            </TiltCard>

            {/* 2 & 3. Problem & Proposed Solution */}
            <div className="grid gap-6 md:grid-cols-2">
              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-rose-500 uppercase dark:text-rose-400">
                  <Target className="h-4 w-4" />
                  02 · Problem Statement
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-[#A3ADC2]">
                  {project.problemStatement}
                </p>
              </TiltCard>

              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0d9478] uppercase dark:text-[#24D6B1]">
                  <Cpu className="h-4 w-4" />
                  03 · Proposed Solution
                </div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-[#A3ADC2]">
                  {project.proposedSolution}
                </p>
              </TiltCard>
            </div>

            {/* 4. Architecture & Tech Stack */}
            <TiltCard tilt={false} className="p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#765BFF] uppercase dark:text-[#a896ff]">
                <Layers className="h-4 w-4" />
                04 · Architecture &amp; Technology Stack
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-[#A3ADC2]">
                {project.architectureSummary}
              </p>
              <div className="mt-5">
                <ArchitectureDiagram
                  layers={project.architectureLayers}
                  accentColor={project.accentColor}
                />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1 font-mono text-xs font-medium text-slate-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-[#F5F7FF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </TiltCard>

            {/* 5 & 6. Key Features & My Contribution */}
            <div className="grid gap-6 md:grid-cols-2">
              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#765BFF] uppercase dark:text-[#24D6B1]">
                  <Code2 className="h-4 w-4" />
                  05 · Key Features
                </div>
                <ul className="space-y-3">
                  {project.keyFeatures.map((feat, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24D6B1]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>

              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#765BFF] uppercase dark:text-[#a896ff]">
                  <Wrench className="h-4 w-4" />
                  06 · My Contribution
                </div>
                <ul className="space-y-3">
                  {project.myContribution.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#765BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </div>

            {/* 7 & 8. Technical Challenges & Implementation Details */}
            <div className="grid gap-6 md:grid-cols-2">
              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-amber-600 uppercase dark:text-amber-300">
                  <ShieldAlert className="h-4 w-4" />
                  07 · Technical Challenges
                </div>
                <ul className="space-y-3">
                  {project.technicalChallenges.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>

              <TiltCard tilt={false} className="p-6 sm:p-7">
                <div className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0d9478] uppercase dark:text-[#24D6B1]">
                  <Code2 className="h-4 w-4" />
                  08 · Implementation Details
                </div>
                <ul className="space-y-3">
                  {project.implementationDetails.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#24D6B1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </div>

            {/* 9 & 10. Results & Links */}
            <TiltCard tilt={false} className="p-6 sm:p-8">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#0d9478] uppercase dark:text-[#24D6B1]">
                <CheckCircle2 className="h-4 w-4" />
                09 · Outcomes &amp; Verified Results
              </div>
              <ul className="space-y-2.5">
                {project.results.map((res, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#A3ADC2]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#24D6B1]" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>

              {!project.liveUrl && !project.repoUrl && (
                <p className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-mono text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-[#A3ADC2]">
                  Public demo and repository links are not yet published for this project. Reach out via the Contact section for a live walkthrough.
                </p>
              )}
            </TiltCard>
          </div>

          {/* Next Case Study */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white/80 p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#151D30]/80">
            <div>
              <div className="font-mono text-[11px] tracking-wider text-slate-500 uppercase dark:text-[#A3ADC2]">
                Next Case Study
              </div>
              <div className="mt-1 font-display text-xl font-bold text-slate-950 dark:text-[#F5F7FF]">
                {nextProject.title} — {nextProject.subtitle}
              </div>
            </div>
            <button
              onClick={() => onOpenProject(nextProject.slug)}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#765BFF] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#6446ff]"
            >
              <span>Read Case Study</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>
    </PageTransition>
  );
};

export default CaseStudyPage;
