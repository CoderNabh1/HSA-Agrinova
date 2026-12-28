import { Award } from 'lucide-react';
import { SECTION_IMAGES, STATS } from '@/data/site';
import { CertificationBadges } from '@/components/CertificationBadges';
import { useInView } from '@/lib/hooks';
import { useEffect, useRef, useState } from 'react';

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const { ref, inView } = useInView<HTMLSpanElement>();
  const [value, setValue] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!inView || started.current) return;
    started.current = true;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target]);

  return (
    <span ref={ref} className="font-display text-4xl font-medium text-gold-400 sm:text-5xl">
      {value}
      {suffix}
    </span>
  );
}

export function About() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });

  const reveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  return (
    <section id="about" aria-label="About HSA Agrinova" className="relative overflow-hidden bg-ivory-50 text-bark-900">
      <div className="container-editorial py-24 sm:py-32">
        <div ref={ref} className="grid items-start gap-14 lg:grid-cols-12">
          {/* Editorial image column */}
          <div className="relative order-2 lg:order-1 lg:col-span-5">
            <div style={reveal(150)} className="relative">
              <img
                src={SECTION_IMAGES.aboutLattice}
                alt={SECTION_IMAGES.aboutLatticeAlt}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute -bottom-8 -right-6 hidden w-52 sm:block lg:-right-10">
                <img
                  src={SECTION_IMAGES.aboutField}
                  alt={SECTION_IMAGES.aboutFieldAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full border-4 border-ivory-50 object-cover shadow-xl"
                />
              </div>
              <div className="absolute -left-4 top-6 bg-bark-900 px-5 py-4 shadow-lg lg:-left-8">
                <p className="font-display text-2xl text-gold-400">10+</p>
                <p className="font-body text-[10px] uppercase tracking-widest2 text-ivory-100/80">
                  Years of
                  <br />
                  Experience
                </p>
              </div>
            </div>
          </div>

          {/* Story column */}
          <div className="order-1 lg:order-2 lg:col-span-7 lg:pl-8">
            <p className="eyebrow !text-gold-600" style={reveal(0)}>
              About HSA Agrinova
            </p>
            <h2
              className="mt-5 font-display text-4xl font-light leading-[1.15] text-bark-900 sm:text-5xl"
              style={reveal(100)}
            >
              Rooted in Indian Heritage.
              <span className="block italic text-leaf-600">
                Driven by Global Standards.
              </span>
            </h2>

            <div className="mt-8 space-y-5 font-body text-base leading-relaxed text-bark-700 sm:text-lg" style={reveal(220)}>
              <p>
                India has fed the world's imagination — and its tables — for
                centuries. HSA Agrinova Exim LLP carries that legacy forward,
                connecting the country's finest agricultural produce with
                importers, distributors and food businesses across the globe.
              </p>
              <p>
                From the Basmati heartland to spice farms and nut orchards, we
                source with care, prepare to specification, and dispatch with
                the documentation and reliability international buyers depend
                on. Every consignment reflects the same standard: authentic
                Indian quality, professionally delivered.
              </p>
            </div>

            {/* Certifications */}
            <div style={reveal(320)} className="mt-10">
              <p className="font-body text-[11px] font-semibold uppercase tracking-widest2 text-bark-600">
                Certifications & Compliance
              </p>
              <CertificationBadges variant="light" className="mt-4" />
            </div>
          </div>
        </div>

        {/* Statistics band */}
        <dl className="mt-24 grid grid-cols-2 gap-y-12 border-y border-bark-900/15 py-12 lg:grid-cols-4" style={reveal(100)}>
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <dt className="order-last mt-3 font-body text-xs uppercase tracking-widest text-bark-600">
                {stat.label}
              </dt>
              <dd className="order-first">
                {stat.value !== null ? (
                  <Counter target={stat.value} suffix={stat.suffix} />
                ) : (
                  <span className="font-display text-4xl font-medium text-gold-600 sm:text-5xl">
                    10–15
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-8 flex items-center justify-center gap-2 text-center font-body text-sm text-bark-600 lg:justify-start">
          <Award className="h-4 w-4 text-gold-600" aria-hidden="true" />
          Certified quality systems across sourcing, processing and dispatch.
        </p>
      </div>
    </section>
  );
}
