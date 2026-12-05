import { useEffect, useState } from 'react';

export interface UseMediaQueryBreakpoints<T> {
  readonly mobile?: T;
  readonly tablet?: T;
  readonly desktop?: T;
  readonly wide?: T;
}

type Breakpoint = 'mobile' | 'tablet' | 'desktop' | 'wide';

const MOBILE_QUERY = '(max-width: 767px)';
const TABLET_QUERY = '(min-width: 768px) and (max-width: 1023px)';
const WIDE_QUERY = '(min-width: 1440px)';

function canMatchMedia(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function';
}

function getBreakpoint(): Breakpoint | null {
  if (!canMatchMedia()) {
    return null;
  }
  if (window.matchMedia(MOBILE_QUERY).matches) {
    return 'mobile';
  }
  if (window.matchMedia(TABLET_QUERY).matches) {
    return 'tablet';
  }
  if (window.matchMedia(WIDE_QUERY).matches) {
    return 'wide';
  }
  return 'desktop';
}

/**
 * Responsive media query hook on the Blueprint design system grid.
 *
 * @param defaultValue - Fallback value if no breakpoint value matches, and before the
 *                       viewport is measured (SSR and the first client render).
 * @param config - Object defining values per breakpoint (`mobile`, `tablet`, `desktop`, `wide`).
 *                 All keys are optional; `wide` falls back to `desktop` when omitted.
 *
 * Breakpoints:
 * - mobile: < 768px
 * - tablet: 768px - 1023px
 * - desktop: 1024px+
 * - wide: 1440px+
 *
 * @example
 * ```tsx
 * const columns = useMediaQuery(4, { mobile: 1, tablet: 2 });
 * ```
 */
export function useMediaQuery<T>(defaultValue: T, config: UseMediaQueryBreakpoints<T>): T {
  const [breakpoint, setBreakpoint] = useState<Breakpoint | null>(null);

  useEffect(() => {
    if (!canMatchMedia()) {
      return undefined;
    }

    const mqls = [MOBILE_QUERY, TABLET_QUERY, WIDE_QUERY].map((query) => window.matchMedia(query));
    const update = () => setBreakpoint(getBreakpoint());

    mqls.forEach((mql) => mql.addEventListener('change', update));
    update();

    return () => {
      mqls.forEach((mql) => mql.removeEventListener('change', update));
    };
  }, []);

  switch (breakpoint) {
    case 'mobile':
      return config.mobile ?? defaultValue;
    case 'tablet':
      return config.tablet ?? defaultValue;
    case 'wide':
      return config.wide ?? config.desktop ?? defaultValue;
    case 'desktop':
      return config.desktop ?? defaultValue;
    default:
      return defaultValue;
  }
}
