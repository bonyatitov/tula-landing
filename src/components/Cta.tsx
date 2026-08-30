'use client';

import Icon from '@/components/ui/icon';
import { useLang } from '@/i18n';

const Cta = () => {
  const { t } = useLang();

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="reveal grain relative overflow-hidden rounded-[2rem] border border-border bg-card">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="relative z-10 p-9 md:p-14">
              <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                {t.cta.kicker}
              </p>
              <h2 className="mt-5 max-w-[18ch] font-head text-[clamp(28px,4vw,44px)] font-extralight leading-[1.1] tracking-[-0.03em]">
                {t.cta.titleStart}{' '}
                <span className="font-medium text-primary">{t.cta.titleAccent}</span>
              </h2>
              <p className="mt-6 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground">
                {t.cta.text}
              </p>
              <a
                href="#contacts"
                className="mt-9 inline-flex items-center gap-3 rounded-pill bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-all duration-300 ease-silk hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-18px_hsl(var(--primary))]"
              >
                {t.cta.button}
                <Icon name="ArrowRight" size={16} />
              </a>
            </div>

            <div className="relative h-full min-h-[280px] overflow-hidden">
              <img
                src="/img/cta.webp"
                alt={t.cta.imageAlt}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
                data-parallax="0.09"
                className="parallax absolute -inset-y-[9%] left-0 h-[118%] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-card via-card/40 to-transparent lg:bg-gradient-to-r lg:from-card lg:via-card/20 lg:to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cta;
