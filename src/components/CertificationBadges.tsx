import { CardBody, CardContainer, CardItem } from '@/components/ui/3d-card';

const BADGES = [
  {
    short: 'ISO',
    label: 'ISO Certified',
    imageSrc: '/iso-certified.png',
    imageAlt: 'ISO Certified seal',
    description: 'Quality Management System compliance',
  },
  {
    short: 'FSSAI',
    label: 'FSSAI Licensed',
    imageSrc: '/fssai-logo.png',
    imageAlt: 'FSSAI Licensed logo',
    description: 'Food Safety & Standards Authority of India',
  },
  {
    short: 'APEDA',
    label: 'APEDA Registered',
    imageSrc: '/apeda.png',
    imageAlt: 'APEDA Registered logo',
    description: 'Agricultural & Processed Food Export Development Authority',
  },
  {
    short: 'GMP',
    label: 'GMP Compliant',
    imageSrc: '/gmp-logo.png',
    imageAlt: 'GMP Compliant logo',
    description: 'Good Manufacturing Practice standards',
  },
] as const;

export function CertificationBadges({
  className = '',
  variant = 'dark',
}: {
  className?: string;
  variant?: 'light' | 'dark';
}) {
  const isLight = variant === 'light';

  return (
    <div className={className}>
      <div
        className="grid grid-cols-2 items-stretch gap-4 sm:grid-cols-4"
        aria-label="Certifications"
      >
        {BADGES.map((badge) => (
          <CardContainer
            key={badge.short}
            containerClassName="py-0 w-full h-full items-stretch"
            className="w-full h-full items-stretch"
          >
            <CardBody
              className={`w-full h-full rounded-2xl border p-4 shadow-sm hover:shadow-xl transition-shadow duration-200 flex flex-col items-center justify-start text-center ${
                isLight
                  ? 'border-bark-900/15 bg-white'
                  : 'border-gold-500/25 bg-bark-900/80'
              }`}
            >
              <CardItem
                translateZ={40}
                className="flex h-20 w-20 items-center justify-center rounded-xl bg-white p-2 shadow-sm border border-bark-900/5"
              >
                <img
                  src={badge.imageSrc}
                  alt={badge.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </CardItem>
              <CardItem
                as="h4"
                translateZ={30}
                className={`mt-3 font-body text-xs font-bold uppercase tracking-wider ${
                  isLight ? 'text-bark-900' : 'text-gold-400'
                }`}
              >
                {badge.label}
              </CardItem>
              <CardItem
                as="p"
                translateZ={20}
                className={`mt-1 font-body text-[10px] leading-snug ${
                  isLight ? 'text-bark-600' : 'text-ivory-100/60'
                }`}
              >
                {badge.description}
              </CardItem>
            </CardBody>
          </CardContainer>
        ))}
      </div>
      <p
        className={`mt-4 font-body text-[10px] ${
          isLight ? 'text-bark-500' : 'text-ivory-100/40'
        }`}
      >
        Certificate numbers and documents available on request.
      </p>
    </div>
  );
}
