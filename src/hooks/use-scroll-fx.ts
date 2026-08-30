import { useEffect } from 'react';

/**
 * Тонкие эффекты при скролле:
 * — прогресс чтения в переменной --scroll-progress;
 * — мягкий параллакс для элементов с data-parallax="0.12";
 * — плавное растворение hero при уходе вверх.
 */
export function useScrollFx() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = document.body.scrollHeight - vh;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty('--scroll-progress', progress.toFixed(4));

      const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]');
      nodes.forEach((node) => {
        const speed = parseFloat(node.dataset.parallax || '0.1');
        const rect = node.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const center = rect.top + rect.height / 2 - vh / 2;
        node.style.setProperty('--py', `${(-center * speed).toFixed(2)}px`);
      });

      const hero = document.querySelector<HTMLElement>('[data-hero-fade]');
      if (hero) {
        const ratio = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)));
        hero.style.setProperty('--hero-out', ratio.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
}

export default useScrollFx;
