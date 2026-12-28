import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRADE_FAIRS } from '@/data/site';
import { useInView, useReducedMotion } from '@/lib/hooks';

gsap.registerPlugin(ScrollTrigger);

export function TradeFairs() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const reduced = useReducedMotion();
  const { ref: headRef, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });

  const cardCount = TRADE_FAIRS.length;

  const addToRefs = (el: HTMLDivElement | null, i: number) => {
    if (el && !cardsRef.current.includes(el)) cardsRef.current[i] = el;
  };

  // Scroll-driven sticky card stack: as you scroll, earlier cards scale down
  // and drift while the next card slides up over them.
  const bindStack = (el: HTMLDivElement | null, i: number) => {
    addToRefs(el, i);
    if (!el || reduced) return;
    const cards = cardsRef.current;
    gsap.set(el, { zIndex: i });
    gsap.to(el, {
      scale: 0.92,
      y: -24,
      rotation: i % 2 === 0 ? -1.2 : 1.2,
      transformOrigin: 'center top',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: `${i * 28}% center`,
        end: `${(i + 1) * 28}% center`,
        scrub: true,
      },
    });
  };

  const headReveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  return (
    <section
      id="trade-fairs"
      aria-label="Trade fairs and exhibitions"
      className="relative bg-bark-900"
    >
      <div className="container-editorial py-24 sm:py-32">
        <div ref={headRef} className="max-w-2xl">
          <p className="eyebrow" style={headReveal(0)}>
            Trade Fairs & Exhibitions
          </p>
          <h2
            className="mt-5 font-display text-4xl font-light leading-tight text-ivory-50 sm:text-5xl"
            style={headReveal(120)}
          >
            Meeting Our Buyers{' '}
            <span className="italic text-gold-400">Around the World.</span>
          </h2>
          <p className="mt-5 font-body text-sm leading-relaxed text-ivory-100/60" style={headReveal(240)}>
            Exhibitions we are planning to attend. Confirmed participation
            details and photographs will be published as they are verified.
          </p>
        </div>
      </div>

      {/* Sticky card deck */}
      <div ref={containerRef} className="relative pb-24">
        {TRADE_FAIRS.map((fair, i) => (
          <div
            key={fair.title}
            ref={(el) => bindStack(el, i)}
            className="sticky top-24 mx-auto max-w-4xl px-5 sm:px-8"
            style={{ marginBottom: i < cardCount - 1 ? '2rem' : 0 }}
            data-testid={`fair-card-${i}`}
          >
            <article className="overflow-hidden border border-ivory-50/10 bg-bark-950 shadow-2xl">
              <div className="relative aspect-[16/8] overflow-hidden sm:aspect-[16/7]">
                <img
                  src={fair.image}
                  alt={fair.alt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bark-950 via-bark-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                  <div>
                    <p className="eyebrow !text-gold-400">
                      {fair.city} · {fair.year}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal text-ivory-50 sm:text-3xl">
                      {fair.title}
                    </h3>
                  </div>
                  <p className="max-w-xs font-body text-xs leading-relaxed text-ivory-100/70">
                    {fair.caption}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-ivory-50/10 px-6 py-4 sm:px-8">
                <p className="font-body text-[10px] uppercase tracking-widest2 text-ivory-100/50">
                  Exhibition Preview — Details Pending Verification
                </p>
                <p className="font-display text-sm italic text-gold-500">
                  {String(i + 1).padStart(2, '0')} / {String(cardCount).padStart(2, '0')}
                </p>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
