'use client';

import { useLang } from '@/i18n';

const Hero = () => {
  const { t } = useLang();

  return (
    <section
      id="top"
      className="hero-glow grain relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      <div
        data-hero-fade
        className="hero-fade flex flex-1 flex-col items-center justify-center px-5 pb-8 pt-24 text-center sm:px-6 sm:pb-10 md:px-10 md:pt-32"
      >
        <div
          className="animate-rise text-[11px] uppercase tracking-[0.3em] text-muted-foreground opacity-0"
          style={{ animationDelay: '.15s' }}
        >
          {t.hero.kicker}
        </div>

        <h1
          className="animate-rise mt-4 max-w-full font-head text-[clamp(34px,8.6vw,74px)] font-extralight leading-[1.05] tracking-[-0.035em] opacity-0"
          style={{ animationDelay: '.3s', animationDuration: '1.1s' }}
        >
          {t.hero.titleStart}{' '}
          <em className="not-italic font-medium text-primary">{t.hero.titleAccent}</em>
        </h1>

        <div
          className="hero-object relative my-2 h-[min(46vw,190px)] w-[min(46vw,190px)] opacity-0 sm:h-[322px] sm:w-[322px]"
          style={{
            animation:
              'reveal 1.6s cubic-bezier(.2,.7,.2,1) .5s forwards, float 9s ease-in-out 2.1s infinite',
          }}
        >
          <img
            src="/img/hero.webp"
            alt={t.hero.imageAlt}
            width={660}
            height={660}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full rounded-full bg-card object-cover"
          />
        </div>

        <p
          className="animate-rise max-w-[520px] text-[13.5px] leading-[1.5] text-muted-foreground opacity-0 sm:text-[15px] sm:leading-[1.55]"
          style={{ animationDelay: '1.05s', animationDuration: '1s' }}
        >
          {t.hero.lead}
        </p>

        <div
          className="animate-rise mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3 opacity-0"
          style={{ animationDelay: '1.25s', animationDuration: '1s' }}
        >
          <a
            href="#contacts"
            className="inline-flex items-center gap-3 rounded-pill bg-primary px-6 py-3 text-[13px] sm:px-[30px] sm:py-[15px] sm:text-sm font-medium text-primary-foreground shadow-[0_14px_34px_-18px_hsl(var(--primary))] transition-all duration-300 ease-silk hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-18px_hsl(var(--primary))]"
          >
            {t.hero.primary}
            <i className="block h-[5px] w-[5px] rounded-full bg-primary-foreground opacity-55" />
          </a>
          <a
            href="#programs"
            className="inline-flex items-center gap-3 rounded-pill border border-border px-6 py-3 text-[13px] sm:px-[28px] sm:py-[14px] sm:text-sm text-foreground/85 transition-colors duration-300 hover:border-primary/60 hover:text-foreground"
          >
            {t.hero.secondary}
          </a>
        </div>
      </div>

      <div
        className="animate-rise relative flex flex-col items-center gap-1.5 px-5 pb-5 pt-4 text-[11px] tracking-wide text-muted-foreground opacity-0 sm:gap-3 sm:px-6 sm:pb-7 sm:pt-5 sm:text-[12px] md:flex-row md:justify-between md:px-14"
        style={{ animationDelay: '1.45s', animationDuration: '1s' }}
      >
        <div className="absolute inset-x-5 top-0 hairline sm:inset-x-6 md:inset-x-14" />
        {t.hero.ticker.map((item) => (
          <div key={item}>{item}</div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
