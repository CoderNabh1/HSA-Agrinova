import { useEffect, useState } from 'react';
import { ArrowUpRight, PackageCheck, ShieldCheck, Truck } from 'lucide-react';
import {
  BASMATI_HERO,
  GRAINS,
  NUTS,
  SECTION_IMAGES,
  SPICES,
  type Product,
} from '@/data/site';
import { useInView } from '@/lib/hooks';

function ProductCard({ product, index }: { product: Product; index: number }) {
  const { ref, inView } = useInView<HTMLLIElement>({ rootMargin: '-40px' });

  return (
    <li
      ref={ref}
      style={{
        transition: 'opacity 700ms ease, transform 700ms cubic-bezier(0.22,1,0.36,1)',
        transitionDelay: `${(index % 4) * 80}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
      }}
      className="group relative"
    >
      <a
        href="#contact"
        onClick={() => window.dispatchEvent(
          new CustomEvent('hsa:inquire', { detail: product.name })
        )}
        className="focus-ring block overflow-hidden bg-bark-900"
        aria-label={`Inquire about ${product.name}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bark-950/90 via-bark-950/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
          <div className="absolute inset-x-0 bottom-0 p-5">
            <h4 className="font-display text-xl font-normal text-ivory-50">
              {product.name}
            </h4>
            <p className="mt-1.5 font-body text-xs leading-relaxed text-ivory-100/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {product.note}
            </p>
          </div>
          <div className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center bg-gold-500 text-bark-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </a>
    </li>
  );
}

const CATEGORY_TABS = [
  { label: 'Grains', anchor: 'category-grains' },
  { label: 'Spices', anchor: 'category-spices' },
  { label: 'Nuts', anchor: 'category-nuts' },
] as const;

function CategorySwitcher({ active }: { active: string }) {
  return (
    <nav
      aria-label="Product categories"
      className="sticky top-[72px] z-30 border-b border-ivory-50/10 bg-bark-950/97 backdrop-blur-md"
    >
      <div className="container-editorial flex items-center justify-between gap-4 py-4">
        <ul className="flex gap-2 overflow-x-auto sm:gap-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_TABS.map((c) => (
            <li key={c.anchor} className="shrink-0">
              <a
                href={`#${c.anchor}`}
                aria-current={active === c.anchor ? 'true' : undefined}
                className={`focus-ring block px-4 py-2 font-body text-xs font-semibold uppercase tracking-widest transition-all duration-300 sm:px-6 sm:text-sm ${
                  active === c.anchor
                    ? 'bg-gold-500 text-bark-950'
                    : 'border border-ivory-50/20 text-ivory-100/70 hover:border-gold-500 hover:text-gold-400'
                }`}
              >
                {c.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="hidden shrink-0 items-center gap-2 font-body text-xs uppercase tracking-widest text-ivory-100/50 md:flex">
          <PackageCheck className="h-4 w-4 text-gold-500" aria-hidden="true" />
          18 Products · 3 Categories
        </p>
      </div>
    </nav>
  );
}

interface CategoryHeaderProps {
  eyebrow: string;
  title: string;
  accent: string;
  banner: string;
  bannerAlt: string;
  dark?: boolean;
}

function CategoryHeader({
  eyebrow,
  title,
  accent,
  banner,
  bannerAlt,
  dark = false,
}: CategoryHeaderProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });

  return (
    <div
      ref={ref}
      className="relative flex min-h-[34vh] items-end overflow-hidden sm:min-h-[42vh]"
    >
      <img
        src={banner}
        alt={bannerAlt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className={`absolute inset-0 ${
          dark
            ? 'bg-gradient-to-t from-ivory-50 via-ivory-50/40 to-transparent'
            : 'bg-gradient-to-t from-bark-950 via-bark-950/40 to-bark-950/30'
        }`}
      />
      <div className="container-editorial relative z-10 pb-10">
        <p
          className={`eyebrow ${dark ? '!text-leaf-700' : ''}`}
          style={{
            transition: 'opacity 700ms ease',
            opacity: inView ? 1 : 0,
          }}
        >
          {eyebrow}
        </p>
        <h3
          className="mt-3 max-w-2xl font-display text-3xl font-light leading-tight sm:text-5xl"
          style={{
            transition: 'opacity 800ms ease 100ms, transform 800ms ease 100ms',
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(20px)',
            ...(dark ? { color: '#1d1712' } : { color: '#faf7f0' }),
          }}
        >
          {title}{' '}
          <span className={`italic ${dark ? 'text-spice-600' : 'text-gold-400'}`}>
            {accent}
          </span>
        </h3>
      </div>
    </div>
  );
}

export function Products() {
  const [activeCategory, setActiveCategory] = useState('category-grains');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveCategory(entry.target.id);
        }
      },
      { rootMargin: '-35% 0px -60% 0px' }
    );
    CATEGORY_TABS.forEach(({ anchor }) => {
      const el = document.getElementById(anchor);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="products"
      aria-label="Our products"
      className="scroll-mt-[72px] bg-bark-950"
    >
      <CategorySwitcher active={activeCategory} />

      {/* GRAINS — hero category */}
      <div id="category-grains" className="scroll-mt-[136px]">
        <CategoryHeader
          eyebrow="Grains — Hero Category"
          title="The Grain That Carries"
          accent="India's Heritage."
          banner={BASMATI_HERO.fieldImage}
          bannerAlt="Farmers harvesting golden Basmati rice in a sunlit Indian field"
        />
        <div className="container-editorial grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <figure className="relative">
            <img
              src={BASMATI_HERO.image}
              alt={BASMATI_HERO.alt}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="absolute -bottom-5 left-6 bg-gold-500 px-6 py-3 font-body text-[11px] font-semibold uppercase tracking-widest2 text-bark-950">
              Aged · Aromatic · Long-Grain
            </figcaption>
          </figure>
          <div>
            <h4 className="font-display text-3xl font-light text-ivory-50 sm:text-4xl">
              Basmati Rice
            </h4>
            <p className="mt-5 font-body text-base leading-relaxed text-ivory-100/80">
              The crown of Indian agriculture. Our Basmati is sourced from
              the traditional growing belt, aged to deepen its aroma, and
              milled to export specification. Each lot is quality-checked
              for grain length, purity and moisture before it leaves our
              facility.
            </p>
            <ul className="mt-7 space-y-3">
              {[
                'Premium varieties including 1121, 1509, 1718 and traditional Basmati',
                'Steam, Sella, Golden Sella and raw finishes',
                'Quality verification against buyer specification before dispatch',
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 font-body text-sm text-ivory-100/75">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-primary mt-9">
              Inquire About Basmati
            </a>
          </div>
        </div>
        <ul className="container-editorial grid gap-6 pb-20 sm:grid-cols-2 lg:grid-cols-3">
          {GRAINS.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </ul>
      </div>

      {/* SPICES */}
      <div id="category-spices" className="scroll-mt-[136px]">
        <CategoryHeader
          eyebrow="Spices — 12 Products"
          title="India's Finest Flavours,"
          accent="Beyond Borders."
          banner={SECTION_IMAGES.spicesBanner}
          bannerAlt={SECTION_IMAGES.spicesBannerAlt}
        />
        <ul className="container-editorial grid grid-cols-2 gap-4 py-16 sm:gap-6 lg:grid-cols-4">
          {SPICES.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </ul>
      </div>

      {/* NUTS */}
      <div id="category-nuts" className="scroll-mt-[136px]">
        <CategoryHeader
          eyebrow="Nuts — 5 Products"
          title="Nature's Finest"
          accent="Harvest."
          banner={SECTION_IMAGES.nutsBanner}
          bannerAlt={SECTION_IMAGES.nutsBannerAlt}
        />
        <ul className="container-editorial grid grid-cols-2 gap-4 py-16 sm:gap-6 lg:grid-cols-5">
          {NUTS.map((p, i) => (
            <ProductCard key={p.name} product={p} index={i} />
          ))}
        </ul>
      </div>

      {/* Inquiry strip */}
      <div className="border-t border-ivory-50/10 bg-bark-900/60">
        <div className="container-editorial flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
          <p className="text-center font-display text-xl font-light text-ivory-50 sm:text-left sm:text-2xl">
            Need a specific grade, specification or packaging?{' '}
            <span className="italic text-gold-400">We quote to your requirement.</span>
          </p>
          <a href="#contact" className="btn-secondary shrink-0">
            <Truck className="h-4 w-4" aria-hidden="true" />
            Request a Quote
          </a>
        </div>
      </div>
    </section>
  );
}
