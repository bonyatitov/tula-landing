import { useEffect } from 'react';

/**
 * Подсвечивает элементы с классом .reveal при попадании во вьюпорт.
 * Работает на уровне документа, поэтому подходит для всех секций сразу.
 */
export function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );

    nodes.forEach((node) => observer.observe(node));

    // Подстраховка: если по какой-то причине наблюдатель не сработал,
    // контент всё равно должен стать видимым.
    const fallback = window.setTimeout(() => {
      nodes.forEach((node) => node.classList.add('is-visible'));
    }, 3000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
}

export default useReveal;