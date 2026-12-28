import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPORT_STEPS } from '@/data/site';
import { useInView, useReducedMotion } from '@/lib/hooks';

gsap.registerPlugin(ScrollTrigger);

export function ExportProcess() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  const { ref: headRef, inView } = useInView<HTMLDivElement>({
    rootMargin: '-80px',
  });

  useEffect(() => {
    if (reduced) return;

    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 75%',
            scrub: 0.4,
          },
        }
      );

      mm.add('(min-width: 768px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
          const xOffset = step.dataset.step === 'left' ? -32 : 32;
          gsap.fromTo(
            step,
            { opacity: 0, x: xOffset },
            {
              opacity: 1,
              x: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      });

      mm.add('(max-width: 767px)', () => {
        gsap.utils.toArray<HTMLElement>('[data-step]').forEach((step) => {
          gsap.fromTo(
            step,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-number]').forEach((num) => {
        gsap.fromTo(
          num,
          { scale: 0.75, opacity: 0, xPercent: -50 },
          {
            scale: 1,
            opacity: 1,
            xPercent: -50,
            duration: 0.6,
            ease: 'back.out(1.5)',
            scrollTrigger: {
              trigger: num,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  const headReveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Export process"
      className="relative overflow-hidden bg-bark-950"
    >
      <div className="container-editorial py-20 sm:py-28">
        {/* Section Heading */}
        <div ref={headRef} className="mx-auto max-w-2xl text-center">
          <p className="eyebrow" style={headReveal(0)}>
            The Export Journey
          </p>
          <h2
            className="mt-5 font-display text-4xl font-light leading-tight text-ivory-50 sm:text-5xl"
            style={headReveal(120)}
          >
            From Indian Fields to{' '}
            <span className="italic text-gold-400">Global Markets.</span>
          </h2>
          <p
            className="mt-5 font-body text-base text-ivory-100/70"
            style={headReveal(240)}
          >
            Six disciplined stages take every order from first conversation to
            long-term partnership.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 max-w-4xl">
          {/* Vertical Center Spine */}
          <div
            className="absolute left-6 top-0 h-full w-px -translate-x-1/2 bg-gold-500/20 md:left-1/2"
            aria-hidden="true"
          >
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-gold-500 via-gold-400 to-gold-600"
              style={
                reduced
                  ? { transform: 'scaleY(1)' }
                  : { transform: 'scaleY(0)' }
              }
            />
          </div>

          <ol className="space-y-12 md:space-y-14">
            {EXPORT_STEPS.map((step, i) => {
              const isLeft = i % 2 === 0;

              return (
                <li
                  key={step.number}
                  data-step={isLeft ? 'left' : 'right'}
                  className="relative grid grid-cols-1 items-start pl-20 md:grid-cols-2 md:gap-x-24 md:pl-0"
                >
                  {/* Desktop Left Column (Stages 01, 03, 05) */}
                  <div className="hidden min-w-0 md:block md:text-right">
                    {isLeft && (
                      <>
                        <h3 className="font-display text-2xl font-normal text-ivory-50">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 font-body text-sm leading-relaxed text-ivory-100/70">
                          {step.description}
                        </p>
                        <p className="mt-2.5 font-body text-[10px] uppercase tracking-widest2 text-gold-600">
                          Stage {step.number}
                        </p>
                      </>
                    )}
                  </div>

                  {/* Center Number Badge */}
                  <div
                    className="absolute left-6 top-0 z-10 flex h-12 w-12 -translate-x-1/2 items-center justify-center border border-gold-500/50 bg-[#140e0a] bg-bark-950 font-display text-sm font-medium text-gold-400 md:left-1/2"
                    data-number
                    aria-hidden="true"
                  >
                    {step.number}
                  </div>

                  {/* Mobile (All Stages) + Desktop Right Column (Stages 02, 04, 06) */}
                  <div
                    className={
                      !isLeft
                        ? 'min-w-0 md:text-left'
                        : 'min-w-0 md:hidden'
                    }
                  >
                    <h3 className="font-display text-2xl font-normal text-ivory-50">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 font-body text-sm leading-relaxed text-ivory-100/70">
                      {step.description}
                    </p>
                    <p className="mt-2.5 font-body text-[10px] uppercase tracking-widest2 text-gold-600">
                      Stage {step.number}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}