'use client';

import { useLang } from '@/i18n';

const Marquee = () => {
  const { t } = useLang();
  const words = t.marquee;

  return (
    <section className="relative overflow-hidden border-y border-border py-8">
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap">
        {[...words, ...words].map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center gap-10">
            <span className="font-head text-[clamp(20px,3vw,34px)] font-extralight tracking-[-0.02em] text-foreground/35">
              {word}
            </span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary/70" />
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </section>
  );
};

export default Marquee;
