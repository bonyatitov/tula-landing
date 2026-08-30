'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import About from '@/components/About';
import Programs from '@/components/Programs';
import Prices from '@/components/Prices';
import Cta from '@/components/Cta';
import Reviews from '@/components/Reviews';
import Faq from '@/components/Faq';
import Contacts from '@/components/Contacts';
import Footer from '@/components/Footer';
import useReveal from '@/hooks/use-reveal';
import useScrollFx from '@/hooks/use-scroll-fx';
import useSmoothAnchors from '@/hooks/use-smooth-anchors';

export default function Home() {
  useReveal();
  useScrollFx();
  useSmoothAnchors();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="scroll-progress" aria-hidden />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Programs />
        <Prices />
        <Cta />
        <Reviews />
        <Faq />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}
