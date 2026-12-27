import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './motion';
import { trackEvent } from '../lib/analytics';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
}

const footerLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigateSection }) => {
  const { profile } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-200/80 bg-white/40 py-12 dark:border-white/[0.08] dark:bg-[#090D18]/80">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#765BFF] to-[#24D6B1] font-display text-xs font-bold text-white">
              {profile.initials}
            </span>
            <div>
              <div className="font-display text-sm font-semibold text-slate-900 dark:text-[#F5F7FF]">
                {profile.name}
              </div>
              <div className="font-mono text-[11px] text-slate-500 dark:text-[#A3ADC2]">
                {profile.identityLine}
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {footerLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigateSection(link.id)}
                className="text-xs font-medium text-slate-600 transition hover:text-[#765BFF] dark:text-[#A3ADC2] dark:hover:text-[#24D6B1]"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 sm:flex-row sm:items-center dark:border-white/[0.08]">
          <div className="text-xs text-slate-500 dark:text-[#A3ADC2]">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              onClick={() => trackEvent('email_click', { location: 'footer' })}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-600 transition hover:text-[#765BFF] dark:text-[#A3ADC2] dark:hover:text-[#24D6B1]"
            >
              <Mail className="h-3.5 w-3.5" />
              {profile.email}
            </a>

            {profile.socials.github && (
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('github_profile_click', { location: 'footer' })}
                aria-label="GitHub"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:border-[#765BFF] dark:border-white/10 dark:text-[#A3ADC2]"
              >
                <Github className="h-3.5 w-3.5" />
              </a>
            )}
            {profile.socials.linkedin && (
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('linkedin_profile_click', { location: 'footer' })}
                aria-label="LinkedIn"
                className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:border-[#765BFF] dark:border-white/10 dark:text-[#A3ADC2]"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            )}

            <MagneticButton
              onClick={scrollToTop}
              ariaLabel="Back to top"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-slate-700 transition hover:border-[#765BFF] hover:text-[#765BFF] dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF] dark:hover:border-[#24D6B1]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>
      </div>
    </footer>
  );
};
