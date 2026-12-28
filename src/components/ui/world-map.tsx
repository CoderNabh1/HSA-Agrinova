import { useMemo } from 'react';
import { motion } from 'motion/react';
import DottedMap from 'dotted-map';

export interface ShippingDestination {
  name: string;
  short: string;
  lat: number;
  lng: number;
}

export interface WorldMapProps {
  destinations: ShippingDestination[];
  origin?: { name: string; lat: number; lng: number };
  activeDestination?: string | null;
  onHoverDestination?: (name: string | null) => void;
  lineColor?: string;
  dotColor?: string;
}

const DEFAULT_ORIGIN = {
  name: 'Agra, India',
  lat: 27.1767,
  lng: 78.0081,
};

const projectPoint = (lat: number, lng: number) => ({
  x: (lng + 180) * (800 / 360),
  y: (90 - lat) * (400 / 180),
});

const createCurvedPath = (
  start: { x: number; y: number },
  end: { x: number; y: number }
) => {
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const dist = Math.hypot(dx, dy);
  const lift = Math.min(72, Math.max(24, dist * 0.24));
  const midX = (start.x + end.x) / 2;
  const midY = Math.min(start.y, end.y) - lift;
  return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
};

export function WorldMap({
  destinations,
  origin = DEFAULT_ORIGIN,
  activeDestination = null,
  onHoverDestination,
  lineColor = '#c9a45c',
  dotColor = '#c9a45c38',
}: WorldMapProps) {
  const svgMap = useMemo(() => {
    const map = new DottedMap({
      height: 100,
      grid: 'diagonal',
    });

    return map.getSVG({
      radius: 0.22,
      color: dotColor,
      shape: 'circle',
      backgroundColor: 'transparent',
    });
  }, [dotColor]);

  const originPt = useMemo(
    () => projectPoint(origin.lat, origin.lng),
    [origin.lat, origin.lng]
  );

  const projectedDestinations = useMemo(
    () =>
      destinations.map((dest) => ({
        ...dest,
        point: projectPoint(dest.lat, dest.lng),
      })),
    [destinations]
  );

  const isAnyActive = activeDestination !== null;
  const activeEntry = projectedDestinations.find(
    (d) => d.name === activeDestination
  );

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-sm bg-transparent font-sans">
      <img
        src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
        className="pointer-events-none h-full w-full select-none object-contain [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)]"
        alt="Dotted world map showing international shipping destinations from Agra, India"
        draggable={false}
      />

      <svg
        viewBox="0 0 800 400"
        className="absolute inset-0 h-full w-full select-none"
        role="img"
        aria-label="Interactive shipping routes map originating from Agra, India"
      >
        <defs>
          <radialGradient id="agraOriginGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e5c88a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#c9a45c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Shipping routes from Agra */}
        {projectedDestinations.map((dest, i) => {
          const isActive = activeDestination === dest.name;
          const routeOpacity = isAnyActive ? (isActive ? 0.95 : 0.18) : 0.55;

          return (
            <g key={`route-${dest.name}`}>
              <motion.path
                d={createCurvedPath(originPt, dest.point)}
                fill="none"
                stroke={isActive ? '#e5c88a' : lineColor}
                strokeWidth={isActive ? 1.8 : 1.05}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: routeOpacity }}
                viewport={{ once: true, amount: 0.2 }}
                animate={{ opacity: routeOpacity }}
                transition={{
                  pathLength: {
                    duration: 1.35,
                    delay: i * 0.1,
                    ease: 'easeOut',
                  },
                  opacity: { duration: 0.25 },
                }}
              />
            </g>
          );
        })}

        {/* Agra origin marker (visually distinct) */}
        <g aria-label={`Export origin: ${origin.name}`}>
          <circle
            cx={originPt.x}
            cy={originPt.y}
            r="22"
            fill="url(#agraOriginGlow)"
            pointerEvents="none"
          />
          <circle
            cx={originPt.x}
            cy={originPt.y}
            r="5"
            fill="#e5c88a"
            stroke="#14110f"
            strokeWidth="1.2"
          />
          <circle
            cx={originPt.x}
            cy={originPt.y}
            r="8.5"
            fill="none"
            stroke="#e5c88a"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          >
            <animate
              attributeName="r"
              from="6"
              to="18"
              dur="2.4s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="opacity"
              from="0.65"
              to="0"
              dur="2.4s"
              repeatCount="indefinite"
            />
          </circle>
          <text
            x={originPt.x}
            y={originPt.y + 18}
            textAnchor="middle"
            fill="#e5c88a"
            fontSize="9"
            fontFamily="Manrope, sans-serif"
            fontWeight="700"
            letterSpacing="1.2"
          >
            AGRA
          </text>
        </g>

        {/* Destination markers */}
        {projectedDestinations.map((dest) => {
          const isActive = activeDestination === dest.name;
          const markerOpacity = isAnyActive ? (isActive ? 1 : 0.4) : 1;

          return (
            <g
              key={`marker-${dest.name}`}
              role="button"
              tabIndex={0}
              aria-label={`Export market: ${dest.name}`}
              className="cursor-pointer focus:outline-none"
              style={{ opacity: markerOpacity, transition: 'opacity 250ms ease' }}
              onMouseEnter={() => onHoverDestination?.(dest.name)}
              onMouseLeave={() => onHoverDestination?.(null)}
              onFocus={() => onHoverDestination?.(dest.name)}
              onBlur={() => onHoverDestination?.(null)}
              onClick={() =>
                onHoverDestination?.(isActive ? null : dest.name)
              }
            >
              {/* Generous hit target for mouse/touch */}
              <circle cx={dest.point.x} cy={dest.point.y} r="14" fill="transparent" />

              {/* Subtle pulsing ring */}
              <circle
                cx={dest.point.x}
                cy={dest.point.y}
                r="3.2"
                fill="none"
                stroke={isActive ? '#e5c88a' : lineColor}
                strokeWidth="0.9"
                opacity="0.55"
              >
                <animate
                  attributeName="r"
                  from="3.2"
                  to={isActive ? '14' : '10'}
                  dur="2.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  from="0.6"
                  to="0"
                  dur="2.2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Core dot */}
              <circle
                cx={dest.point.x}
                cy={dest.point.y}
                r={isActive ? 4.4 : 3.2}
                fill={isActive ? '#f0d8a2' : lineColor}
                stroke="#14110f"
                strokeWidth="1"
              />
            </g>
          );
        })}

        {/* Hover tooltip label */}
        {activeEntry && (
          <g
            transform={`translate(${activeEntry.point.x}, ${
              activeEntry.point.y < 36
                ? activeEntry.point.y + 18
                : activeEntry.point.y - 16
            })`}
            pointerEvents="none"
          >
            <rect
              x={-Math.max(46, activeEntry.name.length * 3.8)}
              y="-11"
              width={Math.max(92, activeEntry.name.length * 7.6)}
              height="20"
              rx="3"
              fill="#1a1510"
              fillOpacity="0.94"
              stroke="#c9a45c"
              strokeOpacity="0.6"
              strokeWidth="0.8"
            />
            <text
              x="0"
              y="2.5"
              textAnchor="middle"
              fill="#f4efe6"
              fontSize="9"
              fontFamily="Manrope, sans-serif"
              fontWeight="600"
              letterSpacing="0.5"
            >
              {activeEntry.name}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
