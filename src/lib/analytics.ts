declare global {
  interface Window {
    umami?: {
      track: {
        (eventName: string, data?: Record<string, string | number | boolean>): void;
        (mapper: (props: Record<string, unknown>) => Record<string, unknown>): void;
      };
    };
  }
}

const UMAMI_SCRIPT_ID = 'umami-analytics-script';
let lastTrackedPath: string | null = null;
let initialized = false;

export function initUmami(): void {
  if (typeof window === 'undefined' || initialized) return;
  const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
  if (!websiteId) return;

  initialized = true;
  if (document.getElementById(UMAMI_SCRIPT_ID)) return;

  const script = document.createElement('script');
  script.id = UMAMI_SCRIPT_ID;
  script.defer = true;
  script.src =
    import.meta.env.VITE_UMAMI_SCRIPT_URL || 'https://cloud.umami.is/script.js';
  script.setAttribute('data-website-id', websiteId);
  // Disabled auto-track so SPA route transitions never emit duplicate pageviews
  script.setAttribute('data-auto-track', 'false');
  script.addEventListener('load', () => {
    lastTrackedPath = null;
    trackPageView(window.location.pathname, document.title);
  });
  document.head.appendChild(script);
}

export function trackPageView(pathname: string, title?: string): void {
  if (typeof window === 'undefined') return;
  const normalized = pathname || '/';
  if (lastTrackedPath === normalized) return;
  if (!window.umami?.track) return;

  lastTrackedPath = normalized;
  try {
    window.umami.track((props) => ({
      ...props,
      url: normalized,
      title: title || document.title,
    }));
  } catch {
    // Never break the portfolio if analytics fails or is blocked
  }
}

export function trackEvent(
  eventName: string,
  data?: Record<string, string | number | boolean>
): void {
  if (typeof window === 'undefined' || !window.umami?.track) return;
  try {
    window.umami.track(eventName, data);
  } catch {
    // Silently ignore blocked/unavailable analytics
  }
}
