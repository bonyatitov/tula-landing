'use client';

import Icon from '@/components/ui/icon';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useLang } from '@/i18n';

const Reviews = () => {
  const { t } = useLang();

  return (
    <section id="reviews" className="relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="reveal flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              {t.reviews.kicker}
            </p>
            <h2 className="mt-5 max-w-[18ch] font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
              {t.reviews.titleStart}{' '}
              <span className="font-medium text-primary">{t.reviews.titleAccent}</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <Icon name="Star" size={15} className="text-primary" />
            {t.reviews.rating}
          </div>
        </div>

        <Carousel opts={{ align: 'start', loop: true }} className="reveal mt-14">
          <CarouselContent className="-ml-5">
            {t.reviews.items.map((r, i) => (
              <CarouselItem key={`${r.name}-${i}`} className="pl-5 md:basis-1/2 lg:basis-1/3">
                <figure className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-8 transition-all duration-500 ease-silk hover:-translate-y-1 hover:border-primary/40">
                  <Icon name="Quote" size={22} className="text-primary/70" />
                  <blockquote className="mt-6 flex-1 text-[15px] leading-[1.7] text-muted-foreground">
                    {r.text}
                  </blockquote>
                  <figcaption className="mt-8 border-t border-border pt-5">
                    <p className="font-head text-base tracking-tight">{r.name}</p>
                    <p className="mt-1 text-[12px] text-muted-foreground">{r.role}</p>
                    <p className="mt-3 inline-block rounded-pill border border-border px-3 py-1 text-[11px] text-primary">
                      {r.tour}
                    </p>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-8 flex gap-3">
            <CarouselPrevious className="static translate-y-0 border-border bg-card text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" />
            <CarouselNext className="static translate-y-0 border-border bg-card text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground" />
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Reviews;
