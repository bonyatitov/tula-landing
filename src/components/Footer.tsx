'use client';

import Icon from '@/components/ui/icon';
import LangSwitcher from '@/components/LangSwitcher';
import { useLang } from '@/i18n';

const Footer = () => {
  const { t } = useLang();

  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-baseline gap-2.5 font-head text-[15px] font-medium tracking-tight">
              {t.brand.city}
              <span className="font-body text-[11px] font-light uppercase tracking-[0.16em] text-muted-foreground">
                {t.brand.role}
              </span>
            </div>
            <p className="mt-4 max-w-[36ch] text-[13px] leading-relaxed text-muted-foreground">
              {t.footer.about}
            </p>
            <div className="mt-6 inline-flex">
              <LangSwitcher />
            </div>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-muted-foreground">
            {t.footer.links.map((l) => (
              <a key={l.href} href={l.href} className="story-link hover:text-foreground">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex gap-3">
            {[
              { icon: 'MessageCircle', href: 'https://web.max.ru/357988421', label: 'MAX' },
              { icon: 'Phone', href: 'tel:+79534387736', label: 'Phone' },
              { icon: 'Mail', href: 'mailto:me@jarkovskaja-motorina.ru', label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 ease-silk hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Icon name={s.icon} size={17} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-7 text-[12px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>{t.footer.copyright(new Date().getFullYear())}</span>
          <span>{t.footer.terms}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
