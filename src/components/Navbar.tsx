import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { triggerThemeTransition } from './motion';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
  onNavigateSection: (sectionId: string) => void;
  routeKind: 'home' | 'case-study' | 'not-found';
}

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenResume,
  onNavigateSection,
  routeKind,
}) => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (routeKind === 'case-study') {
      setActiveSection('projects');
      return;
    }
    if (routeKind === 'not-found') {
      setActiveSection('');
      return;
    }

    let observer: IntersectionObserver | null = null;

    const attachObserver = () => {
      const sections = navItems
        .map((n) => document.getElementById(n.id))
        .filter((el): el is HTMLElement => Boolean(el));

      if (sections.length === 0) return false;

      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible.length > 0) {
            setActiveSection(visible[0].target.id);
          }
        },
        { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.25, 0.5] }
      );

      sections.forEach((sec) => observer!.observe(sec));
      return true;
    };

    const handleScrollSpy = () => {
      const scrollMid = window.scrollY + window.innerHeight * 0.38;
      let current = 'hero';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMid) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    // Retry briefly after route transition mounts home sections
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    if (!attachObserver()) {
      retryTimer = setTimeout(() => {
        attachObserver();
        handleScrollSpy();
      }, 420);
    } else {
      handleScrollSpy();
    }

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => {
      if (retryTimer) clearTimeout(retryTimer);
      observer?.disconnect();
      window.removeEventListener('scroll', handleScrollSpy);
    };
  }, [routeKind]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#765BFF] via-[#24D6B1] to-[#765BFF]"
      />

      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 right-0 left-0 z-40 mx-auto max-w-6xl px-4 sm:px-6"
      >
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-2xl border px-3 py-2.5 transition-all duration-300 ${
            scrolled
              ? 'border-slate-200/90 bg-white/85 shadow-lg shadow-slate-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0F1728]/85 dark:shadow-black/40'
              : 'border-slate-200/60 bg-white/65 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#090D18]/65'
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => handleNavClick('hero')}
            className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#765BFF] to-[#24D6B1] font-display text-sm font-bold text-white shadow-md shadow-[#765BFF]/25 transition-transform duration-300 group-hover:scale-105">
              {portfolioData.profile.initials}
            </div>
            <div className="hidden sm:block">
              <div className="font-display text-sm font-semibold tracking-tight text-slate-900 dark:text-[#F5F7FF]">
                {portfolioData.profile.name}
              </div>
              <div className="font-mono text-[10px] text-slate-500 dark:text-[#A3ADC2]">
                Full Stack Developer
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative rounded-xl px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-slate-950 dark:text-[#F5F7FF]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#A3ADC2] dark:hover:text-[#F5F7FF]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#765BFF]/10 ring-1 ring-[#765BFF]/30 dark:bg-white/[0.08] dark:ring-white/15"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#765BFF]/50 hover:text-[#765BFF] sm:inline-flex dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF] dark:hover:border-[#24D6B1]/50 dark:hover:text-[#24D6B1]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </button>

            <button
              onClick={(e) => triggerThemeTransition(e, onToggleTheme)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-[#765BFF]/50 hover:text-[#765BFF] dark:border-white/10 dark:bg-[#151D30] dark:text-[#A3ADC2] dark:hover:border-[#24D6B1]/50 dark:hover:text-[#24D6B1]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -90, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-white/10 dark:bg-[#151D30] dark:text-[#F5F7FF]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mt-2 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden dark:border-white/10 dark:bg-[#0F1728]/95"
            >
              <div className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                      activeSection === item.id
                        ? 'bg-[#765BFF]/15 text-[#765BFF] dark:text-[#24D6B1]'
                        : 'text-slate-700 hover:bg-slate-100 dark:text-[#A3ADC2] dark:hover:bg-white/5 dark:hover:text-[#F5F7FF]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className="mt-1 flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 dark:border-white/10 dark:text-[#F5F7FF]"
                >
                  <Download className="h-4 w-4 text-[#765BFF] dark:text-[#24D6B1]" />
                  Download Resume
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
};
