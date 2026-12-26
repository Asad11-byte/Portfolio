'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Wraps the app in Lenis's inertia-based smooth scroll. Respects
 * prefers-reduced-motion by falling back to native scrolling entirely.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.2,
      }}
    >
      <ScrollResetOnRouteChange />
      {children}
    </ReactLenis>
  );
}

/** Jumps to top instantly on route change instead of smooth-animating there. */
function ScrollResetOnRouteChange() {
  const lenis = useLenis();
  const pathname = usePathname();

  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

/** Helper to stop/start Lenis while a modal with its own scroll is open. */
export function useBodyScrollLock(locked: boolean) {
  const lenis = useLenis();

  useEffect(() => {
    if (locked) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [locked, lenis]);
}
