'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useLang } from '@/i18n';

const Faq = () => {
  const { t } = useLang();

  return (
    <section id="faq" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 hairline" />
      <div className="mx-auto grid max-w-[1360px] gap-14 px-6 md:px-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
        <div className="reveal">
          <p className="rule-draw inline-block text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            {t.faq.kicker}
          </p>
          <h2 className="mt-5 font-head text-[clamp(30px,4.6vw,50px)] font-extralight leading-[1.08] tracking-[-0.03em]">
            {t.faq.titleStart} <span className="font-medium text-primary">{t.faq.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-[34ch] text-[14px] leading-relaxed text-muted-foreground">
            {t.faq.note}
          </p>
        </div>

        <Accordion type="single" collapsible className="reveal w-full">
          {t.faq.items.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border">
              <AccordionTrigger className="py-6 text-left font-head text-[19px] font-light leading-snug tracking-[-0.01em] hover:no-underline [&[data-state=open]]:text-primary">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="pb-7 pr-8 text-[15px] leading-[1.7] text-muted-foreground">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default Faq;
