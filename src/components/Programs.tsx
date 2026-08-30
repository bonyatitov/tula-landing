'use client';

import { useState } from 'react';
import Icon from '@/components/ui/icon';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useLang, type TourContent } from '@/i18n';

const Programs = () => {
  const { t } = useLang();
  const [activeId, setActiveId] = useState<string | null>(null);
  const active: TourContent | null = t.tours.find((x) => x.id === activeId) ?? null;

  return (
    <section id="programs" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {t.programs.kicker}
            </p>
            <h2 className="mt-5 max-w-[16ch] font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
              {t.programs.titleStart}{' '}
              <span className="font-medium text-primary">{t.programs.titleAccent}</span>
            </h2>
          </div>
          <p className="max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
            {t.programs.note}
          </p>
        </div>

        <div className="reveal mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {t.tours.map((tour, i) => (
            <button
              key={tour.id}
              type="button"
              onClick={() => setActiveId(tour.id)}
              style={{ transitionDelay: `${i * 70}ms` }}
              className="reveal group relative flex flex-col items-start bg-card p-8 text-left transition-colors duration-500 hover:bg-secondary md:p-10"
            >
              <div className="flex w-full items-start justify-between">
                <span className="font-head text-[13px] tracking-[0.2em] text-muted-foreground">
                  {tour.index}
                </span>
                <Icon
                  name={tour.icon}
                  size={22}
                  className="text-primary transition-transform duration-500 ease-silk group-hover:-translate-y-1 group-hover:rotate-6"
                />
              </div>

              <h3 className="mt-10 font-head text-[26px] font-light leading-[1.15] tracking-[-0.02em]">
                {tour.title}
              </h3>
              <p className="mt-3 text-[13px] uppercase tracking-[0.14em] text-muted-foreground">
                {tour.short}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {tour.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-pill border border-border px-3 py-1.5 text-[11px] text-muted-foreground"
                  >
                    {h}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex w-full items-end justify-between pt-10">
                <div>
                  <p className="font-head text-2xl font-light tracking-tight text-primary">
                    {tour.price}
                  </p>
                  <p className="mt-1 max-w-[24ch] text-[12px] leading-snug text-muted-foreground">
                    {tour.priceNote}
                  </p>
                </div>
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-500 ease-silk group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon name="ArrowUpRight" size={17} />
                </span>
              </div>
            </button>
          ))}

          <a
            href="#contacts"
            className="reveal group flex flex-col justify-between bg-card p-8 text-left transition-colors duration-500 hover:bg-secondary md:p-10"
          >
            <Icon name="Sparkles" size={22} className="text-primary" />
            <div>
              <h3 className="font-head text-[26px] font-light leading-[1.15] tracking-[-0.02em]">
                {t.programs.customTitle}
              </h3>
              <p className="mt-3 max-w-[26ch] text-[14px] leading-relaxed text-muted-foreground">
                {t.programs.customText}
              </p>
              <span className="story-link mt-6 inline-block text-[13px] text-primary">
                {t.programs.customLink}
              </span>
            </div>
          </a>
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(v) => !v && setActiveId(null)}>
        <DialogContent className="max-h-[88vh] overflow-y-auto border-border bg-card sm:max-w-[620px]">
          {active && (
            <>
              <DialogHeader>
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground">
                  {t.programs.modalProgram} {active.index}
                </p>
                <DialogTitle className="pt-2 font-head text-[30px] font-light leading-tight tracking-[-0.02em]">
                  {active.title}
                </DialogTitle>
                <DialogDescription className="text-[13px] uppercase tracking-[0.14em]">
                  {active.short}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 text-[15px] leading-[1.7] text-muted-foreground">
                {active.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3">
                <div className="bg-background px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {t.programs.duration}
                  </p>
                  <p className="mt-2 text-sm">{active.duration}</p>
                </div>
                <div className="bg-background px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {t.programs.audience}
                  </p>
                  <p className="mt-2 text-sm">{active.audience}</p>
                </div>
                <div className="bg-background px-4 py-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                    {t.programs.price}
                  </p>
                  <p className="mt-2 text-sm text-primary">{active.price}</p>
                </div>
              </div>

              <a
                href="#contacts"
                onClick={() => setActiveId(null)}
                className="inline-flex items-center justify-center gap-3 rounded-pill bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-transform duration-300 ease-silk hover:-translate-y-0.5"
              >
                {t.programs.book}
                <Icon name="ArrowRight" size={16} />
              </a>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Programs;
