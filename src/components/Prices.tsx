'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Icon from '@/components/ui/icon';
import { useLang } from '@/i18n';

const Prices = () => {
  const { t } = useLang();

  return (
    <section id="prices" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="mx-auto max-w-[1360px] px-6 md:px-14">
        <div className="reveal max-w-[46ch]">
          <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {t.prices.kicker}
          </p>
          <h2 className="mt-5 font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
            {t.prices.titleStart}{' '}
            <span className="font-medium text-primary">{t.prices.titleAccent}</span>
          </h2>
        </div>

        <Tabs defaultValue="corporate" className="reveal mt-12">
          <TabsList className="h-auto flex-wrap gap-1 rounded-pill border border-border bg-card p-1.5">
            {t.prices.groups.map((g) => (
              <TabsTrigger
                key={g.value}
                value={g.value}
                className="rounded-pill px-6 py-2.5 text-[13px] text-muted-foreground transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-none"
              >
                {g.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {t.prices.groups.map((g) => (
            <TabsContent key={g.value} value={g.value} className="mt-10 animate-fade-in">
              <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
                {g.note}
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl border border-border">
                {g.ids.map((id, i) => {
                  const tour = t.tours.find((x) => x.id === id);
                  if (!tour) return null;
                  return (
                    <div
                      key={id}
                      className={`group flex flex-col gap-4 bg-card px-6 py-6 transition-colors duration-500 hover:bg-secondary sm:flex-row sm:items-center sm:justify-between sm:px-9 ${
                        i > 0 ? 'border-t border-border' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <Icon
                          name={tour.icon}
                          size={20}
                          className="mt-1 shrink-0 text-primary transition-transform duration-500 ease-silk group-hover:-translate-y-0.5"
                        />
                        <div>
                          <p className="font-head text-lg font-light tracking-tight">{tour.title}</p>
                          <p className="mt-1 text-[13px] text-muted-foreground">
                            {tour.duration} · {tour.audience}
                          </p>
                        </div>
                      </div>
                      <div className="sm:text-right">
                        <p className="font-head text-xl font-light text-primary">{tour.price}</p>
                        <p className="mt-1 text-[12px] text-muted-foreground">{tour.priceNote}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {t.prices.included.map((item, i) => (
            <div
              key={item.text}
              style={{ transitionDelay: `${i * 80}ms` }}
              className="reveal flex items-center gap-4 bg-card px-6 py-6"
            >
              <Icon name={item.icon} size={19} className="shrink-0 text-primary" />
              <p className="text-[13px] leading-snug text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Prices;
