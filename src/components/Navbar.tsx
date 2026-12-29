import { useEffect, useState } from 'react';
import { Menu, X, Quote } from 'lucide-react';
import { NAV_LINKS, COMPANY } from '@/data/site';

export function Navbar({ gateDone }: { gateDone: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      // Lowered from 200 to 80 so it hides right after passing the 72px header height
      setHidden(y > 80 && y > lastY && !open);
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [open]);

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [gateDone]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const solid = scrolled;

  const linkCls = (href: string) =>
    `relative font-body text-[13px] uppercase tracking-widest transition-colors duration-300 focus-ring ${
      active === href
        ? solid
          ? 'text-gold-600'
          : 'text-gold-400'
        : solid
          ? 'text-[#2C221E] hover:text-gold-600'
          : 'text-ivory-100/90 hover:text-ivory-50'
    }`;

  // Determine vertical transform cleanly so classes never conflict
  const getTransformCls = () => {
    if (!gateDone) return '-translate-y-4 opacity-0';
    if (hidden) return '-translate-y-full opacity-100';
    return 'translate-y-0 opacity-100';
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color,box-shadow,opacity] duration-300 ${getTransformCls()} ${
          solid
            ? 'border-b border-[#2C221E]/10 bg-[#FAF8F5] shadow-sm'
            : 'border-b border-transparent bg-bark-950/35'
        }`}
      >
        <nav
          aria-label="Main navigation"
          className="container-editorial flex h-[72px] items-center justify-between"
        >
          <a
            href="#home"
            aria-label={COMPANY.brand}
            className="focus-ring flex items-center"
          >
            <img
              src="/logo.png"
              alt={COMPANY.brand}
              className={`h-10 w-auto object-contain transition-all duration-300 ${
                solid ? 'drop-shadow-[0_1px_2px_rgba(44,34,30,0.2)]' : ''
              }`}
            />
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkCls(link.href)}>
                  {link.label}
                  {active === link.href && (
                    <span
                      className={`absolute -bottom-2 left-0 h-px w-full ${
                        solid ? 'bg-gold-600' : 'bg-gold-400'
                      }`}
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="btn-primary hidden !px-5 !py-2.5 !text-xs sm:inline-flex"
            >
              <Quote className="h-3.5 w-3.5" aria-hidden="true" />
              Get a Quote
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              className={`focus-ring flex h-11 w-11 items-center justify-center border backdrop-blur-sm transition-colors hover:border-gold-500 lg:hidden ${
                solid
                  ? 'border-[#2C221E]/25 bg-white/60 text-[#2C221E]'
                  : 'border-ivory-50/25 bg-bark-950/40 text-ivory-50'
              }`}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-bark-950/95 transition-all duration-500 lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="flex h-full flex-col justify-center px-8">
          <ul className="space-y-6">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                style={{
                  transition: 'opacity 400ms ease, transform 400ms ease',
                  transitionDelay: `${i * 60}ms`,
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateY(0)' : 'translateY(16px)',
                }}
              >
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="focus-ring font-display text-3xl font-light text-ivory-50 transition-colors hover:text-gold-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-12 w-fit"
          >
            <Quote className="h-4 w-4" aria-hidden="true" />
            Get a Quote
          </a>
        </div>
      </div>
    </>
  );
}
