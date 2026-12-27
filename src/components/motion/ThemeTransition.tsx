import React from 'react';

interface ViewTransitionDocument {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
}

export function triggerThemeTransition(
  event: React.MouseEvent<HTMLElement> | undefined,
  applyTheme: () => void
) {
  const root = document.documentElement;
  if (event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = `${rect.left + rect.width / 2}px`;
    const y = `${rect.top + rect.height / 2}px`;
    root.style.setProperty('--theme-x', x);
    root.style.setProperty('--theme-y', y);
  } else {
    root.style.setProperty('--theme-x', '50%');
    root.style.setProperty('--theme-y', '0%');
  }

  const doc = document as unknown as ViewTransitionDocument;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReduced && typeof doc.startViewTransition === 'function') {
    doc.startViewTransition(() => {
      applyTheme();
    });
  } else {
    applyTheme();
  }
}

export const ThemeTransition: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <>{children}</>;
