import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { portfolioData } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { CredentialsSection } from './components/CredentialsSection';
import { Services } from './components/Services';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ToastProvider } from './components/motion';
import { initUmami, trackPageView } from './lib/analytics';

const CaseStudyPage = lazy(() => import('./pages/CaseStudyPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const PageSkeleton = () => (
  <div className="mx-auto max-w-5xl px-4 pt-32 pb-24 sm:px-6">
    <div className="h-8 w-40 animate-pulse rounded-xl bg-slate-200 dark:bg-white/10" />
    <div className="mt-6 h-12 w-3/4 animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
    <div className="mt-8 h-72 w-full animate-pulse rounded-2xl bg-slate-200 dark:bg-white/10" />
  </div>
);

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const saved = localStorage.getItem('portfolio-theme');
    return saved ? saved === 'dark' : true;
  });

  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('portfolio-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('portfolio-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    initUmami();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    trackPageView(normalized, document.title);
  }, [pathname]);

  const navigateTo = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
      setPathname(path);
    }
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (pathname !== '/') {
        navigateTo('/');
        setTimeout(() => {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [pathname, navigateTo]
  );

  const handleOpenCaseStudy = useCallback(
    (slug: string) => {
      navigateTo(`/projects/${slug}`);
    },
    [navigateTo]
  );

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isHomeRoute = normalizedPath === '/';
  const caseStudyMatch = normalizedPath.match(/^\/projects\/([^/]+)$/);
  const matchedProject = caseStudyMatch
    ? portfolioData.projects.find((p) => p.slug === caseStudyMatch[1])
    : undefined;
  const routeKind: 'home' | 'case-study' | 'not-found' = isHomeRoute
    ? 'home'
    : matchedProject
      ? 'case-study'
      : 'not-found';

  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[#765BFF]/30">
          <Navbar
            isDark={isDark}
            onToggleTheme={() => setIsDark((d) => !d)}
            onOpenResume={() => setResumeOpen(true)}
            onNavigateSection={handleNavigateSection}
            routeKind={routeKind}
          />

          <main>
            <AnimatePresence mode="wait">
              {isHomeRoute ? (
                <div key="home">
                  <Hero onOpenResume={() => setResumeOpen(true)} />
                  <About />
                  <Projects onOpenCaseStudy={handleOpenCaseStudy} />
                  <Skills />
                  <Experience />
                  <CredentialsSection />
                  <Services />
                  <Contact />
                </div>
              ) : matchedProject ? (
                <Suspense fallback={<PageSkeleton />} key={matchedProject.slug}>
                  <CaseStudyPage
                    project={matchedProject}
                    onNavigateHome={(sectionId) =>
                      handleNavigateSection(sectionId || 'hero')
                    }
                    onOpenProject={handleOpenCaseStudy}
                  />
                </Suspense>
              ) : (
                <Suspense fallback={<PageSkeleton />} key="not-found">
                  <NotFoundPage onNavigateSection={handleNavigateSection} />
                </Suspense>
              )}
            </AnimatePresence>
          </main>

          <Footer onNavigateSection={handleNavigateSection} />

          <ResumeModal
            open={resumeOpen}
            onClose={() => setResumeOpen(false)}
          />
        </div>
      </ToastProvider>
    </MotionConfig>
  );
}

export default App;
