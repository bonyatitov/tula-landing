'use client';

import { langOptions, useLang } from '@/i18n';

const LangSwitcher = ({ full = false }: { full?: boolean }) => {
  const { lang, setLang } = useLang();

  return (
    <div
      className={`flex items-center gap-0.5 rounded-pill border border-border p-0.5 ${
        full ? 'w-full justify-between' : ''
      }`}
    >
      {langOptions.map((o) => (
        <button
          key={o.code}
          type="button"
          onClick={() => setLang(o.code)}
          aria-label={o.label}
          className={`rounded-pill px-3 py-1.5 text-[11px] tracking-[0.08em] transition-colors duration-300 ${
            full ? 'flex-1' : ''
          } ${
            lang === o.code
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          {full ? o.label : o.short}
        </button>
      ))}
    </div>
  );
};

export default LangSwitcher;
