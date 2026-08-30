'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/icon';
import LangSwitcher from '@/components/LangSwitcher';
import { useLang } from '@/i18n';

const Header = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: '#programs', label: t.nav.programs },
    { href: '#about', label: t.nav.about },
    { href: '#prices', label: t.nav.prices },
    { href: '#reviews', label: t.nav.reviews },
    { href: '#faq', label: t.nav.faq },
    { href: '#contacts', label: t.nav.contacts },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-silk ${
        scrolled
          ? 'border-b border-border bg-background/80 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-6 py-5 md:px-14">
        <a href="#top" className="flex items-baseline gap-2.5 font-head text-[15px] font-medium tracking-tight">
          {t.brand.city}
          <span className="font-body text-[11px] font-light uppercase tracking-[0.16em] text-muted-foreground">
            {t.brand.role}
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="story-link text-[13px] tracking-wide text-muted-foreground transition-colors duration-300 hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LangSwitcher />
          </div>
          <a
            href="#contacts"
            className="hidden rounded-pill bg-primary px-5 py-2.5 text-[13px] font-medium text-primary-foreground transition-all duration-300 ease-silk hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-18px_hsl(var(--primary))] lg:inline-flex"
          >
            {t.ctaBook}
          </a>
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-primary/60 lg:hidden"
          >
            <Icon name={open ? 'X' : 'Menu'} size={18} />
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fade-in border-t border-border bg-background/95 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto flex max-w-[1360px] flex-col px-6 py-4">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                style={{ animationDelay: `${i * 45}ms` }}
                className="animate-fade-in border-b border-border/60 py-4 font-head text-lg tracking-tight text-foreground/90 opacity-0 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-5 sm:hidden">
              <LangSwitcher full />
            </div>
            <a
              href="#contacts"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-pill bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              {t.ctaBook}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
