'use client';

import Icon from '@/components/ui/icon';
import { useLang } from '@/i18n';

const Contacts = () => {
  const { t } = useLang();

  return (
    <section id="contacts" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="mx-auto grid max-w-[1360px] gap-14 px-6 md:px-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="reveal">
          <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {t.contacts.kicker}
          </p>
          <h2 className="mt-5 font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
            {t.contacts.titleStart}{' '}
            <span className="font-medium text-primary">{t.contacts.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-muted-foreground">
            {t.contacts.lead}
          </p>

          <div className="mt-10 space-y-px overflow-hidden rounded-2xl border border-border bg-border">
            {t.contacts.channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="group flex items-center gap-4 bg-card px-6 py-5 transition-colors duration-500 hover:bg-secondary"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-primary transition-colors duration-300 group-hover:border-primary">
                  <Icon name={c.icon} size={17} />
                </span>
                <span>
                  <span className="block text-[15px]">{c.label}</span>
                  <span className="block text-[12px] text-muted-foreground">{c.note}</span>
                </span>
                <Icon
                  name="ArrowUpRight"
                  size={16}
                  className="ml-auto text-muted-foreground transition-transform duration-500 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                />
              </a>
            ))}
          </div>

          <div className="mt-6 flex items-center gap-3 text-[13px] text-muted-foreground">
            <Icon name="MapPin" size={15} className="text-primary" />
            {t.contacts.place}
          </div>
        </div>

        <div
          className="reveal rounded-[1.75rem] border border-border bg-card p-7 md:p-10"
          style={{ transitionDelay: '120ms' }}
        >
          <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {t.contacts.howTitle}
          </p>
          <div className="mt-8 space-y-7">
            {t.contacts.steps.map((s, i) => (
              <div key={s.title} className="flex gap-5">
                <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border text-primary">
                  <Icon name={s.icon} size={18} />
                  <span className="absolute -right-1 -top-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="font-head text-lg font-light tracking-tight">{s.title}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 space-y-3">
            <a
              href="tel:+79534387736"
              className="inline-flex w-full items-center justify-center gap-3 rounded-pill bg-primary px-8 py-4 text-sm font-medium text-primary-foreground shadow-[0_14px_34px_-18px_hsl(var(--primary))] transition-all duration-300 ease-silk hover:-translate-y-0.5 hover:shadow-[0_20px_44px_-18px_hsl(var(--primary))]"
            >
              {t.contacts.call}
              <Icon name="Phone" size={16} />
            </a>
            <a
              href="https://web.max.ru/357988421"
              className="inline-flex w-full items-center justify-center gap-3 rounded-pill border border-border px-8 py-4 text-sm text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              {t.contacts.whatsapp}
              <Icon name="ArrowUpRight" size={16} />
            </a>
          </div>

          <p className="mt-6 text-center text-[12px] leading-relaxed text-muted-foreground">
            {t.contacts.footnote}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
