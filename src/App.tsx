import { lazy, Suspense, useEffect, useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { About } from '@/components/About';
import { ExportProcess } from '@/components/ExportProcess';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { OpeningGate } from '@/components/OpeningGate';
import { Packaging } from '@/components/Packaging';
import { Products } from '@/components/Products';
import { BlogSection } from '@/components/ui/blog-section';

const GlobalReach = lazy(() =>
  import('@/components/GlobalReach').then((m) => ({ default: m.GlobalReach }))
);
const TradeFairs = lazy(() =>
  import('@/components/TradeFairs').then((m) => ({ default: m.TradeFairs }))
);
const Testimonials = lazy(() =>
  import('@/components/Testimonials').then((m) => ({ default: m.Testimonials }))
);
const Contact = lazy(() =>
  import('@/components/Contact').then((m) => ({ default: m.Contact }))
);

export default function App() {
  const [gateDone, setGateDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = gateDone ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateDone]);

  return (
    <div className="bg-bark-950">
      <OpeningGate onComplete={() => setGateDone(true)} />
      <Navbar gateDone={gateDone} />
      <main>
        <Hero entered={gateDone} />
        <About />
        <Products />
        <ExportProcess />
        <Packaging />
        <BlogSection />
        <Suspense fallback={<div className="min-h-[400px] bg-bark-950" />}>
          <GlobalReach />
          <TradeFairs />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
