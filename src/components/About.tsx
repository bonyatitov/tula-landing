'use client';

import Icon from '@/components/ui/icon';
import { useLang } from '@/i18n';

const About = () => {
  const { t } = useLang();

  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36">
      <div className="mx-auto grid max-w-[1360px] items-center gap-14 px-6 md:px-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="reveal relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(60%_60%_at_50%_40%,hsl(var(--primary)/0.16),transparent_70%)]" />
          <img
            src="/img/about.webp"
            alt={t.about.imageAlt}
            width={900}
            height={1125}
            loading="lazy"
            decoding="async"
            data-parallax="0.06"
            className="parallax aspect-[4/5] w-full rounded-[1.75rem] border border-border object-cover grayscale-[0.15] transition-[filter] duration-700 ease-silk hover:grayscale-0"
          />
          <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-border bg-card px-6 py-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
            <p className="font-head text-lg tracking-tight">{t.about.name}</p>
            <p className="mt-1 text-[13px] text-muted-foreground">{t.about.caption}</p>
          </div>
        </div>

        <div className="reveal" style={{ transitionDelay: '120ms' }}>
          <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {t.about.kicker}
          </p>
          <h2 className="mt-5 font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
            {t.about.titleStart}{' '}
            <span className="font-medium text-primary">{t.about.titleAccent}</span>{' '}
            {t.about.titleEnd}
          </h2>
          <div className="mt-7 space-y-5 text-[15px] leading-[1.7] text-muted-foreground">
            {t.about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {t.about.facts.map((fact) => (
              <div
                key={fact.label}
                className="group bg-card px-5 py-6 transition-colors duration-300 hover:bg-secondary"
              >
                <Icon
                  name={fact.icon}
                  size={18}
                  className="text-primary transition-transform duration-300 ease-silk group-hover:-translate-y-0.5"
                />
                <p className="mt-4 font-head text-xl font-light tracking-tight">{fact.value}</p>
                <p className="mt-1 text-[12px] leading-snug text-muted-foreground">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
