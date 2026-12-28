import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  EXPORT_DOCUMENTS,
  PACKAGING_OPTIONS,
  SECTION_IMAGES,
} from '@/data/site';
import { useInView, useReducedMotion } from '@/lib/hooks';

gsap.registerPlugin(ScrollTrigger);

interface Scene {
  number: string;
  title: string;
  caption: string;
}

const SCENES: Scene[] = [
  {
    number: 'I',
    title: 'Packaging',
    caption:
      'Filled and sealed to specification — 25 kg and 50 kg PP bags, jute bags, private labeling.',
  },
  {
    number: 'II',
    title: 'Quality & Preparation',
    caption:
      'Moisture-sealed, graded and export-ready. Every lot is verified before it is packed.',
  },
  {
    number: 'III',
    title: 'Container Loading',
    caption:
      'Organized cargo, 20ft and 40ft containers, loaded and secured for the long route.',
  },
  {
    number: 'IV',
    title: 'Documentation',
    caption:
      'Complete paperwork travels with every consignment — from invoice to certificate of origin.',
  },
  {
    number: 'V',
    title: 'Shipment Ready',
    caption:
      'Sealed and dispatched in 10–15 working days. From Indian fields to your port.',
  },
];

const SCENE_IMAGES = [
  { src: SECTION_IMAGES.packaging, alt: SECTION_IMAGES.packagingAlt },
  {
    src: 'https://images.pexels.com/photos/11792273/pexels-photo-11792273.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Hands working together to secure a filled export sack, showing careful preparation',
  },
  { src: SECTION_IMAGES.port, alt: SECTION_IMAGES.portAlt },
  {
    src: 'https://images.pexels.com/photos/5775099/pexels-photo-5775099.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Warehouse aisle lined with organized export cargo ready for documentation',
  },
  {
    src: 'https://images.pexels.com/photos/9806482/pexels-photo-9806482.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Large cargo ship transporting containers across the sea — export shipment underway',
  },
];

function SceneBlock({
  scene,
  image,
  reversed,
}: {
  scene: Scene;
  image: { src: string; alt: string };
  reversed: boolean;
}) {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-25%' });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = imgRef.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        gsap.set(el, { yPercent: -6 + self.progress * 12 });
      },
    });
    return () => st.kill();
  }, [reduced]);

  return (
    <div
      ref={ref}
      className={`grid items-center gap-8 lg:grid-cols-12 lg:gap-14 ${
        reversed ? '' : ''
      }`}
    >
      {/* Cinematic clipped image reveal */}
      <figure
        className={`relative overflow-hidden lg:col-span-7 ${
          reversed ? 'lg:order-2' : ''
        }`}
        style={{
          clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(8% 6% 8% 6%)',
          transition: 'clip-path 1100ms cubic-bezier(0.22,1,0.36,1)',
        }}
      >
        <img
          ref={imgRef}
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="aspect-[16/9] w-full scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bark-950/60 via-transparent to-transparent" />
      </figure>

      {/* Scene text */}
      <div
        className={`lg:col-span-5 ${reversed ? 'lg:order-1 lg:text-right' : ''}`}
        style={{
          transition: 'opacity 800ms ease 150ms, transform 800ms ease 150ms',
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0)' : 'translateY(28px)',
        }}
      >
        <h3 className="font-display text-3xl font-light text-ivory-50 sm:text-4xl">
          {scene.title}
        </h3>
        <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-ivory-100/70 lg:max-w-none">
          {scene.caption}
        </p>

        {/* Scene-specific detail */}
        {scene.number === 'I' && (
          <ul className={`mt-6 flex flex-wrap gap-2 ${reversed ? 'lg:justify-end' : ''}`}>
            {PACKAGING_OPTIONS.slice(0, 4).map((opt) => (
              <li
                key={opt}
                className="border border-gold-500/30 px-3 py-1.5 font-body text-[11px] uppercase tracking-widest text-gold-400"
              >
                {opt}
              </li>
            ))}
          </ul>
        )}
        {scene.number === 'III' && (
          <div className="mt-6 flex gap-4">
            {['20ft', '40ft'].map((c) => (
              <div
                key={c}
                className="flex h-14 flex-1 items-center justify-center bg-bark-800 font-display text-lg text-gold-400"
              >
                {c}
              </div>
            ))}
          </div>
        )}
        {scene.number === 'IV' && (
          <ul className={`mt-6 grid grid-cols-2 gap-2 ${reversed ? 'lg:text-left' : ''}`}>
            {EXPORT_DOCUMENTS.map((doc) => (
              <li
                key={doc}
                className="border border-ivory-50/15 bg-bark-900/70 px-3 py-2.5 font-body text-xs text-ivory-100/80"
              >
                {doc}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export function Packaging() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });
  const reduced = useReducedMotion();

  return (
    <section
      aria-label="Packaging and export logistics"
      className="relative overflow-hidden bg-bark-900"
    >
      <div className="container-editorial py-24 sm:py-32">
        <div ref={ref} className="mx-auto max-w-2xl text-center">
          <p className="eyebrow" style={{ opacity: inView ? 1 : 0, transition: 'opacity 800ms ease' }}>
            The Journey of a Shipment
          </p>
          <h2
            className="mt-5 font-display text-4xl font-light leading-tight text-ivory-50 sm:text-5xl"
            style={{
              transition: 'opacity 800ms ease 120ms, transform 800ms ease 120ms',
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(24px)',
            }}
          >
            Prepared with Precision.
            <span className="block italic text-gold-400">
              Delivered with Confidence.
            </span>
          </h2>
        </div>

        {/* Scene rail */}
        <div className="mt-20 space-y-20 sm:space-y-28">
          {SCENES.map((scene, i) => (
            <SceneBlock
              key={scene.number}
              scene={scene}
              image={SCENE_IMAGES[i]}
              reversed={i % 2 === 1}
            />
          ))}
        </div>

        {/* Closing strip — full-bleed cinematic shot */}
        <div
          className="relative mt-24 overflow-hidden"
          style={{
            clipPath: inView ? 'inset(0% 0% 0% 0%)' : 'inset(12% 0% 12% 0%)',
            transition: 'clip-path 1400ms cubic-bezier(0.22,1,0.36,1)',
          }}
        >
          <img
            src={SCENE_IMAGES[4].src}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className={`aspect-[21/9] w-full object-cover ${reduced ? '' : 'opacity-80'}`}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-bark-950/55 p-6 text-center">
            <p className="font-display text-2xl font-light text-ivory-50 sm:text-4xl">
              Sealed. Documented. <span className="italic text-gold-400">Dispatched.</span>
            </p>
            <p className="mt-3 font-body text-xs uppercase tracking-widest2 text-ivory-100/70">
              10–15 working days · 20ft & 40ft containers · Worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
