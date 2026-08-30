import { useEffect } from 'react';

const DURATION = 1100;
const HEADER_OFFSET = 78;

const easeInOutQuint = (t: number) =>
  t < 0.5 ? 16 * t * t * t * t * t : 1 - Math.pow(-2 * t + 2, 5) / 2;

/**
 * Плавная доводка до раздела по клику на якорную ссылку:
 * длинная мягкая кривая вместо резкого прыжка, с учётом высоты шапки.
 */
export function useSmoothAnchors() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;

    const scrollTo = (target: number) => {
      const start = window.scrollY;
      const distance = target - start;
      if (Math.abs(distance) < 2) return;
      const startTime = performance.now();

      const step = (now: number) => {
        const p = Math.min(1, (now - startTime) / DURATION);
        window.scrollTo(0, start + distance * easeInOutQuint(p));
        if (p < 1) raf = requestAnimationFrame(step);
      };

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(step);
    };

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute('href') || '';
      if (hash.length < 2) return;
      const el = document.querySelector<HTMLElement>(hash);
      if (!el) return;

      e.preventDefault();
      const top = el.getBoundingClientRect().top + window.scrollY;
      scrollTo(hash === '#top' ? 0 : Math.max(0, top - HEADER_OFFSET));
      window.history.replaceState(null, '', hash);
    };

    const stop = () => cancelAnimationFrame(raf);

    document.addEventListener('click', onClick);
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      cancelAnimationFrame(raf);
    };
  }, []);
}

export default useSmoothAnchors;
