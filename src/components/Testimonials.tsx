import { useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '@/data/site';
import { useInView, useReducedMotion } from '@/lib/hooks';

export function Testimonials() {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });

  // Two copies of the list create the seamless loop.
  const items = useMemo(
    () => [...TESTIMONIAL_PLACEHOLDERS, ...TESTIMONIAL_PLACEHOLDERS],
    []
  );

  const headReveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  return (
    <section
      id="testimonials"
      aria-label="Buyer testimonials"
      className="overflow-hidden border-y border-ivory-50/10 bg-ivory-50"
    >
      <div className="container-editorial pt-20 sm:pt-24">
        <div ref={ref} className="mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-gold-600" style={headReveal(0)}>
            Buyer Voices
          </p>
          <h2
            className="mt-5 font-display text-4xl font-light leading-tight text-bark-900 sm:text-5xl"
            style={headReveal(120)}
          >
            Trusted Across Borders.
            <span className="block italic text-leaf-600">
              Valued Across Markets.
            </span>
          </h2>
          <p className="mt-5 font-body text-sm text-bark-600" style={headReveal(240)}>
            Verified buyer reviews will be published here. Placeholders shown
            until supplied review text is confirmed.
          </p>
        </div>
      </div>

      {/* Continuous motion ribbon */}
      <div className="group relative mt-14 pb-20">
        <div
          className={`flex w-max gap-6 px-6 ${
            reduced || paused ? '' : 'animate-[ribbon_70s_linear_infinite]'
          } group-hover:[animation-play-state:paused]`}
        >
          {items.map((t, i) => (
            <figure
              key={`${t.market}-${i}`}
              className="flex w-[320px] shrink-0 flex-col justify-between border border-bark-900/12 bg-white p-7 shadow-sm sm:w-[400px]"
              aria-hidden={i >= TESTIMONIAL_PLACEHOLDERS.length}
            >
              <blockquote className="font-body text-sm leading-relaxed text-bark-700">
                "{t.quote}"
              </blockquote>
              <figcaption className="mt-6 flex items-center justify-between border-t border-bark-900/10 pt-4">
                <span className="font-body text-xs font-semibold uppercase tracking-widest text-bark-900">
                  {t.market}
                </span>
                <span className="font-display text-xs italic text-gold-600">
                  Verified Buyer
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Pause control for accessibility */}
        {!reduced && (
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Resume review scrolling' : 'Pause review scrolling'}
            className="focus-ring absolute right-6 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-bark-900/20 bg-ivory-50 text-bark-800 shadow-md transition-colors hover:border-gold-600 hover:text-gold-700"
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
