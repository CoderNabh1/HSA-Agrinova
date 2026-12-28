import { useEffect, useRef } from 'react';
import { ArrowRight, Globe2, Wheat } from 'lucide-react';
import { motion } from 'motion/react';
import { SECTION_IMAGES } from '@/data/site';
import { useReducedMotion } from '@/lib/hooks';
import {
  DraggableCardBody,
  DraggableCardContainer,
} from '@/components/ui/draggable-card';

interface HeroProps {
  entered: boolean;
}

export function Hero({ entered }: HeroProps) {
  const reduced = useReducedMotion();
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (parallaxRef.current) {
          parallaxRef.current.style.transform = `translate3d(0, ${window.scrollY * 0.18}px, 0)`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const textReveal = (delay: number) => ({
    transition: 'opacity 900ms ease, transform 900ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: entered ? 1 : 0,
    transform: entered ? 'translateY(0)' : 'translateY(28px)',
  });

  return (
    <section
      id="home"
      aria-label="HSA Agrinova — Indian agricultural exports"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-bark-950"
    >
      {/* Layer 1 — sweeping Indian agricultural landscape */}
      <div ref={parallaxRef} className="absolute inset-0 will-change-transform">
        <img
          src={SECTION_IMAGES.heroLandscape}
          alt={SECTION_IMAGES.heroLandscapeAlt}
          fetchPriority="high"
          className={`h-[115%] w-full object-cover transition-transform duration-[3000ms] ${entered ? 'scale-100' : 'scale-110'
            } ${reduced ? '' : 'motion-safe:animate-[heroDrift_24s_ease-in-out_infinite_alternate]'}`}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-bark-950/80 via-bark-950/55 to-bark-950" />
      <div className="absolute inset-0 bg-gradient-to-r from-bark-950/85 via-bark-950/35 to-transparent" />

      {/* Content */}
      <div className="container-editorial relative z-10 pb-28 pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p
              className="eyebrow flex items-center gap-3"
              style={textReveal(100)}
            >
              <Wheat className="h-4 w-4 text-gold-500" aria-hidden="true" />
              Indian Agricultural Exports
              <span className="hidden h-px w-12 bg-gold-500/50 sm:block" aria-hidden="true" />
              <span className="hidden sm:inline">Est. with Heritage</span>
            </p>

            <h1
              className="mt-6 font-display text-[2.6rem] font-light leading-[1.08] text-ivory-50 sm:text-6xl lg:text-7xl"
              style={textReveal(250)}
            >
              From the Heart of India,
              <span className="block italic text-gold-400">
                To Tables Around the World.
              </span>
            </h1>

            <p
              className="mt-7 max-w-xl font-body text-base leading-relaxed text-ivory-100/85 sm:text-lg"
              style={textReveal(400)}
            >
              Discover the richness of India's finest Basmati rice, authentic
              spices, and premium nuts — sourced, prepared, and delivered with a
              commitment to quality and global trade excellence.
            </p>

            <div
              className="mt-10 flex flex-col gap-4 sm:flex-row"
              style={textReveal(550)}
            >
              <a href="#products" className="btn-primary group">
                Explore Our Products
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className="btn-secondary">
                Partner With Us
              </a>
            </div>

            {/* Trust indicators */}
            <dl
              className="mt-14 flex flex-col gap-5 border-t border-ivory-50/15 pt-8 sm:flex-row sm:items-center sm:gap-10"
              style={textReveal(700)}
            >
              {[
                ['25+', 'Countries'],
                ['500+', 'Tons Monthly Capacity'],
                ['10+', 'Years of Experience'],
              ].map(([value, label]) => (
                <div key={label} className="flex items-center gap-3">
                  <dt className="sr-only">{label}</dt>
                  <dd className="flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-medium text-gold-400 sm:text-3xl">
                      {value}
                    </span>
                    <span className="font-body text-xs uppercase tracking-widest text-ivory-100/70">
                      {label}
                    </span>
                  </dd>
                </div>
              ))}
              <div className="hidden items-center gap-2 text-ivory-100/50 lg:flex">
                <Globe2 className="h-4 w-4" aria-hidden="true" />
                <span className="font-body text-xs uppercase tracking-widest">
                  Shipping Worldwide
                </span>
              </div>
            </dl>
          </div>

          {/* Right side — single floating draggable card */}
          <div
            className="flex items-center justify-center lg:col-span-5"
            style={textReveal(450)}
          >
            <DraggableCardContainer className="relative flex h-[440px] w-full max-w-md items-center justify-center sm:h-[480px]">
              <motion.div
                animate={reduced ? undefined : { y: [0, -10, 0] }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <DraggableCardBody className="relative w-[280px] cursor-grab overflow-hidden rounded-2xl border border-gold-500/20 !bg-transparent !p-0 shadow-[0_20px_50px_rgba(0,0,0,0.55)] active:cursor-grabbing sm:w-[310px]">
                  <img
                    src="/hero%20rice.png"
                    alt="Aged Indian Basmati Rice"
                    draggable={false}
                    className="pointer-events-none h-[380px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark-950/90 via-bark-950/40 to-transparent px-5 pb-5 pt-12 text-center">
                    <p className="font-display text-xl font-light italic tracking-wide text-gold-400 sm:text-2xl">
                      Aged Indian Basmati
                    </p>
                    <p className="mt-1 font-body text-[10px] uppercase tracking-[0.22em] text-ivory-100/70">
                      Drag to interact
                    </p>
                  </div>
                </DraggableCardBody>
              </motion.div>
            </DraggableCardContainer>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className={`absolute bottom-8 left-1/2 z-10 -translate-x-1/2 transition-opacity delay-1000 duration-1000 ${entered ? 'opacity-100' : 'opacity-0'
          }`}
        aria-hidden="true"
      >
        <div className="h-14 w-px overflow-hidden bg-ivory-50/15">
          <div
            className={`h-1/2 w-full bg-gold-500 ${reduced ? '' : 'animate-[scrollCue_2.2s_ease-in-out_infinite]'
              }`}
          />
        </div>
      </div>
    </section>
  );
}
