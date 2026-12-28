import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Truck,
} from 'lucide-react';
import { COMPANY, GRAINS, NUTS, SPICES } from '@/data/site';
import { getSupabase } from '@/lib/supabase';
import { useInView } from '@/lib/hooks';
import { BackgroundCubesGrid } from '@/components/ui/background-cubes-grid';

interface FormState {
  company: string;
  contact_person: string;
  email: string;
  country: string;
  product_interest: string;
  quantity: string;
  message: string;
}

const EMPTY: FormState = {
  company: '',
  contact_person: '',
  email: '',
  country: '',
  product_interest: '',
  quantity: '',
  message: '',
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

const inputCls =
  'w-full border border-ivory-50/20 bg-bark-900/60 px-4 py-3 font-body text-sm text-ivory-50 placeholder:text-ivory-100/40 transition-colors focus:border-gold-500 focus:outline-none';

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const { ref, inView } = useInView<HTMLDivElement>({ rootMargin: '-80px' });

  useEffect(() => {
    const onInquire = (e: Event) => {
      const product = (e as CustomEvent<string>).detail;
      if (product) setForm((f) => ({ ...f, product_interest: product }));
    };
    window.addEventListener('hsa:inquire', onInquire);
    return () => window.removeEventListener('hsa:inquire', onInquire);
  }, []);

  const productOptions = [
    'General Inquiry',
    ...GRAINS.map((p) => p.name),
    ...SPICES.map((p) => p.name),
    ...NUTS.map((p) => p.name),
  ];

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.company.trim()) next.company = 'Company name is required';
    if (!form.contact_person.trim()) next.contact_person = 'Contact person is required';
    if (!form.email.trim()) next.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = 'Enter a valid email address';
    if (!form.country.trim()) next.country = 'Country is required';
    if (!form.product_interest) next.product_interest = 'Select a product';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('submitting');
    const db = getSupabase();
    if (!db) {
      // No backend configured in this environment — hand off to WhatsApp so
      // the inquiry still reaches the sales desk.
      window.open(whatsappLink(COMPANY.buyerWhatsApp), '_blank', 'noopener');
      setStatus('success');
      return;
    }
    const { error } = await db.from('inquiries').insert({
      company: form.company.trim(),
      contact_person: form.contact_person.trim(),
      email: form.email.trim(),
      country: form.country.trim(),
      product_interest: form.product_interest,
      quantity: form.quantity.trim() || null,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
  };

  const whatsappLink = (phone: string) =>
    `https://wa.me/${phone.replace('+', '')}?text=${encodeURIComponent(
      `Hello HSA Agrinova, I would like to discuss importing ${form.product_interest || 'your products'}.`
    )}`;

  const headReveal = (delay: number) => ({
    transition: 'opacity 800ms ease, transform 800ms cubic-bezier(0.22,1,0.36,1)',
    transitionDelay: `${delay}ms`,
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0)' : 'translateY(24px)',
  });

  const err = (key: keyof FormState) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 font-body text-xs text-chilli-500">
        {errors[key]}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      aria-label="Contact and inquiry"
      className="relative overflow-hidden bg-[#14110f]"
    >
      {/* Interactive 3D cubes background */}
      <BackgroundCubesGrid
        variant="isometric"
        topColor="#14110f"
        leftColor="#221c17"
        rightColor="#181512"
        glowColor="#e5a93c"
        glow={0.45}
        cellSize={140}
        amplitude={0.55}
        className="pointer-events-none z-0 opacity-90"
      />

      <div className="container-editorial relative z-10 pb-10 pt-24 sm:pt-32">
        <div ref={ref} className="grid gap-16 lg:grid-cols-12">
          {/* Left: pitch + routes */}
          <div className="lg:col-span-5">
            <p className="eyebrow" style={headReveal(0)}>
              Contact & Inquiry
            </p>
            <h2
              className="mt-5 font-display text-4xl font-light leading-[1.15] text-ivory-50 sm:text-5xl"
              style={headReveal(120)}
            >
              Let's Build a{' '}
              <span className="italic text-gold-400">Global Partnership.</span>
            </h2>
            <p className="mt-6 font-body text-base leading-relaxed text-ivory-100/70" style={headReveal(220)}>
              Tell us what you need — grade, quantity, destination — and our
              export desk will respond with pricing and commercial details.
            </p>

            <div className="mt-10 space-y-4" style={headReveal(300)}>
              <a
                href={whatsappLink(COMPANY.buyerWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex items-center gap-4 border border-ivory-50/15 bg-bark-900/60 p-5 transition-colors hover:border-gold-500/50"
              >
                <MessageCircle className="h-6 w-6 shrink-0 text-leaf-500" aria-hidden="true" />
                <span>
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-ivory-100/60">
                    Buyer WhatsApp
                  </span>
                  <span className="font-body text-sm font-semibold text-ivory-50">
                    {COMPANY.buyerWhatsAppDisplay}
                  </span>
                </span>
              </a>
              <a
                href={whatsappLink(COMPANY.supplierWhatsApp)}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring flex items-center gap-4 border border-ivory-50/15 bg-bark-900/60 p-5 transition-colors hover:border-gold-500/50"
              >
                <Truck className="h-6 w-6 shrink-0 text-gold-500" aria-hidden="true" />
                <span>
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-ivory-100/60">
                    Supplier WhatsApp
                  </span>
                  <span className="font-body text-sm font-semibold text-ivory-50">
                    {COMPANY.supplierWhatsAppDisplay}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="focus-ring flex items-center gap-4 border border-ivory-50/15 bg-bark-900/60 p-5 transition-colors hover:border-gold-500/50"
              >
                <Mail className="h-6 w-6 shrink-0 text-spice-400" aria-hidden="true" />
                <span>
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-ivory-100/60">
                    Email
                  </span>
                  <span className="font-body text-sm font-semibold text-ivory-50">
                    {COMPANY.email}
                  </span>
                </span>
              </a>
              <div className="flex items-start gap-4 border border-ivory-50/15 bg-bark-900/60 p-5">
                <MapPin className="h-6 w-6 shrink-0 text-gold-500" aria-hidden="true" />
                <span>
                  <span className="block font-body text-[10px] uppercase tracking-widest2 text-ivory-100/60">
                    Office
                  </span>
                  <span className="font-body text-sm text-ivory-50">{COMPANY.address}</span>
                  <span className="mt-2 flex items-center gap-1.5 font-body text-xs text-ivory-100/60">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {COMPANY.hours}
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={COMPANY.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HSA Agrinova on Facebook"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/25 bg-bark-900/70 text-ivory-50 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.3v2.3H8.4v3.2h2.8V22h2.3z" />
                  </svg>
                </a>
                <a
                  href={COMPANY.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="HSA Agrinova Exim on Instagram"
                  className="focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/25 bg-bark-900/70 text-ivory-50 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-gold-400 hover:text-gold-400"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-7" style={headReveal(200)}>
            {status === 'success' ? (
              <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-gold-500/40 bg-bark-900/60 p-12 text-center">
                <CheckCircle2 className="h-14 w-14 text-leaf-500" aria-hidden="true" />
                <h3 className="mt-6 font-display text-3xl font-light text-ivory-50">
                  Inquiry Received.
                </h3>
                <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-ivory-100/70">
                  Thank you — your inquiry has reached our export desk, which
                  will respond within one working day. If WhatsApp just opened,
                  send the pre-filled message to complete your inquiry instantly.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink(COMPANY.buyerWhatsApp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary !text-xs"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp Us Now
                  </a>
                  <button
                    onClick={() => {
                      setForm(EMPTY);
                      setStatus('idle');
                    }}
                    className="btn-secondary !text-xs"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={submit}
                noValidate
                className="border border-ivory-50/15 bg-bark-900/60 p-7 sm:p-10"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Company Name *
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={form.company}
                      onChange={(e) => set('company', e.target.value)}
                      className={inputCls}
                      placeholder="Your company"
                      aria-invalid={!!errors.company}
                    />
                    {err('company')}
                  </div>
                  <div>
                    <label htmlFor="contact_person" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Contact Person *
                    </label>
                    <input
                      id="contact_person"
                      type="text"
                      value={form.contact_person}
                      onChange={(e) => set('contact_person', e.target.value)}
                      className={inputCls}
                      placeholder="Full name"
                      aria-invalid={!!errors.contact_person}
                    />
                    {err('contact_person')}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Business Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => set('email', e.target.value)}
                      className={inputCls}
                      placeholder="name@company.com"
                      aria-invalid={!!errors.email}
                    />
                    {err('email')}
                  </div>
                  <div>
                    <label htmlFor="country" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Country *
                    </label>
                    <input
                      id="country"
                      type="text"
                      value={form.country}
                      onChange={(e) => set('country', e.target.value)}
                      className={inputCls}
                      placeholder="Destination country"
                      aria-invalid={!!errors.country}
                    />
                    {err('country')}
                  </div>
                  <div>
                    <label htmlFor="product_interest" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Product Interest *
                    </label>
                    <select
                      id="product_interest"
                      value={form.product_interest}
                      onChange={(e) => set('product_interest', e.target.value)}
                      className={`${inputCls} appearance-none ${form.product_interest ? '' : 'text-ivory-100/40'}`}
                      aria-invalid={!!errors.product_interest}
                    >
                      <option value="">Select a product…</option>
                      {productOptions.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                    {err('product_interest')}
                  </div>
                  <div>
                    <label htmlFor="quantity" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Estimated Quantity
                    </label>
                    <input
                      id="quantity"
                      type="text"
                      value={form.quantity}
                      onChange={(e) => set('quantity', e.target.value)}
                      className={inputCls}
                      placeholder="e.g. 1 x 20ft container / 25 MT"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block font-body text-xs font-semibold uppercase tracking-widest text-ivory-100/70">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => set('message', e.target.value)}
                      className={`${inputCls} resize-none`}
                      placeholder="Specifications, packaging preferences, destination port…"
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p role="alert" className="mt-5 border border-chilli-500/40 bg-chilli-500/10 p-4 font-body text-sm text-chilli-500">
                    Something went wrong while sending your inquiry. Please try
                    again, or reach us directly on WhatsApp or email.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="btn-primary mt-8 w-full disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Inquiry
                    </>
                  )}
                </button>
                <p className="mt-4 text-center font-body text-xs text-ivory-100/50">
                  Submissions are stored securely and used only to respond to
                  your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Tagline Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-gold-500/25 pt-6 font-body text-sm text-ivory-100/70 sm:flex-row sm:items-center">
          <span>
            &copy; {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </span>
          <span className="inline-flex items-center gap-2 italic text-ivory-100/70">
            <span>Bringing India&rsquo;s Best to the World</span>
            <svg width="18" height="14" viewBox="0 0 24 18" fill="none" aria-hidden="true">
              <path d="M2 10 C8 10, 12 13, 13 17 C8 17, 4 14, 2 10 Z" fill="#c9973e" />
              <path d="M11 14 C12 7, 16 2, 23 1 C22 8, 18 12, 12 14 Z" fill="#e5a93c" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
