import { useEffect } from 'react';

export function useReveal(containerRef, depsKey = '') {
  useEffect(() => {
    const root = containerRef?.current || document;
    const revealItems = root.querySelectorAll('.reveal');
    if (revealItems.length === 0) return undefined;

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [containerRef, depsKey]);
}
