import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { useInView } from '@/lib/hooks';
import {
  WorldMap,
  type ShippingDestination,
} from '@/components/ui/world-map';

const DESTINATIONS: ShippingDestination[] = [
  { name: 'United Kingdom', short: 'UK', lat: 51.5072, lng: -0.1276 },
  { name: 'UAE', short: 'UAE', lat: 25.2048, lng: 55.2708 },
  { name: 'Saudi Arabia', short: 'KSA', lat: 24.7136, lng: 46.6753 },
  { name: 'Oman', short: 'OMN', lat: 23.588, lng: 58.3829 },
  { name: 'Qatar', short: 'QAT', lat: 25.2854, lng: 51.531 },
  { name: 'Singapore', short: 'SGP', lat: 1.3521, lng: 103.8198 },
  { name: 'USA', short: 'USA', lat: 40.7128, lng: -74.006 },
];

export function GlobalReach() {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });
  const [hovered, setHovered] = useState<string | null>(null);
  const activeMarket = DESTINATIONS.find((m) => m.name === hovered);

  const reveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  return (
    <section aria-label="Global reach" className="relative overflow-hidden bg-bark-950">
      <div className="container-editorial py-24 sm:py-32">
        <div ref={ref} className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left column */}
          <div className="lg:col-span-4">
            <p className="eyebrow" style={reveal(0)}>
              Global Reach
            </p>
            <h2
              className="mt-5 font-display text-4xl font-light leading-[1.15] text-ivory-50 sm:text-5xl"
              style={reveal(120)}
            >
              Shipping to{' '}
              <span className="italic text-gold-400">25+ Countries.</span>
            </h2>
            <p
              className="mt-6 font-body text-base leading-relaxed text-ivory-100/70"
              style={reveal(220)}
            >
              From Agra to the world — established trade lanes across the
              Gulf, Europe, North America and Asia, backed by export
              documentation buyers can rely on.
            </p>

            {/* Interactive country tags connected to map markers */}
            <ul
              className="mt-9 flex flex-wrap gap-2.5"
              aria-label="Key export markets"
              style={reveal(300)}
            >
              {DESTINATIONS.map((m) => {
                const isActive = hovered === m.name;
                return (
                  <li key={m.name}>
                    <button
                      type="button"
                      onMouseEnter={() => setHovered(m.name)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(m.name)}
                      onBlur={() => setHovered(null)}
                      onClick={() => setHovered(isActive ? null : m.name)}
                      className={`focus-ring border px-3.5 py-2 font-body text-xs uppercase tracking-widest transition-colors duration-300 ${
                        isActive
                          ? 'border-gold-400 bg-gold-500/15 text-gold-300'
                          : 'border-ivory-50/15 text-ivory-100/80 hover:border-gold-500 hover:text-gold-400'
                      }`}
                    >
                      {m.name}
                    </button>
                  </li>
                );
              })}
              <li className="border border-gold-500/40 px-3.5 py-2 font-body text-xs uppercase tracking-widest text-gold-400">
                Wider Europe &amp; Asia
              </li>
            </ul>
          </div>

          {/* Right column: interactive WorldMap */}
          <div className="lg:col-span-8" style={reveal(200)}>
            <div className="relative border border-ivory-50/10 bg-bark-900/50 p-4 sm:p-6">
              <WorldMap
                destinations={DESTINATIONS}
                activeDestination={hovered}
                onHoverDestination={setHovered}
                lineColor="#c9a45c"
                dotColor="#c9a45c38"
              />

              {/* Informational footer bar */}
              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ivory-50/10 pt-4"
                aria-live="polite"
              >
                <p className="flex items-center gap-2 font-body text-[11px] uppercase tracking-widest text-ivory-100/70">
                  <MapPin className="h-3.5 w-3.5 text-gold-400" aria-hidden="true" />
                  Origin — Agra, India
                </p>
                <p className="font-body text-[11px] uppercase tracking-widest text-gold-400">
                  {activeMarket
                    ? `${activeMarket.name} — Export market`
                    : 'Hover a marker to highlight it'}
                </p>
              </div>
            </div>
            <p className="mt-3 font-body text-[11px] text-ivory-100/40">
              Map is illustrative. Connections represent export reach, not
              verified shipping routes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
