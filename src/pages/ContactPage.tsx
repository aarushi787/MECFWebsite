import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';
import { ResilientImage } from '../components/ResilientImage';
import { useReveal, useStaggerReveal } from '../engine/reveal';

const LAB_DESK_PHONE = '+91 99756 06686';
const LAB_DESK_TEL = 'tel:+919975606686';
const MAP_QUERY = 'MCCIA Electronic Cluster Foundation, J/P-8, MIDC Bhosari, Pune 411026';
const MAP_DIRECTIONS_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}`;
const MAP_EMBED_URL = `${MAP_DIRECTIONS_URL}&output=embed`;

interface ContactPageProps {
  onNavigate?: (pageId: string) => void;
  preselectedNote?: string;
}

export function ContactPage({ preselectedNote }: ContactPageProps) {
  const heroTextRef = useReveal<HTMLDivElement>({ y: 18 });
  const heroImageRef = useReveal<HTMLDivElement>({ y: 14, delay: 0.1 });
  const formColRef = useReveal<HTMLDivElement>({ y: 20 });
  const sideColRef = useReveal<HTMLDivElement>({ y: 20, delay: 0.1 });
  const teamListRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 14, stagger: 0.06 });
  const processRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 18, stagger: 0.08 });
  const finalCtaRef = useReveal<HTMLDivElement>({ y: 18 });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [chamberType, setChamberType] = useState('10m Semi-Anechoic Chamber (EMC/EMI)');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [nameInvalid, setNameInvalid] = useState(false);
  const [emailInvalid, setEmailInvalid] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedNote) {
      setMessage((prev) => (prev.trim() ? prev : `Testing quote request: ${preselectedNote}`));
    }
  }, [preselectedNote]);

  const scrollToForm = () => {
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nameOk = name.trim().length > 0;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setNameInvalid(!nameOk);
    setEmailInvalid(!emailOk);
    if (!nameOk || !emailOk) {
      setErrorMsg('Please enter your full name and a valid official email address.');
      return;
    }
    setErrorMsg('');
    setIsSubmitting(true);

    const subject = `Testing Enquiry: ${chamberType}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Organisation: ${organization || 'Not provided'}`,
      `Target Laboratory / Chamber: ${chamberType}`,
      '',
      'Testing Standards, Sample Dimensions & Remarks:',
      message.trim() || 'Not provided',
    ].join('\n');

    window.location.href = `mailto:gm@mecf.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="pb-16">
      {/* Compact editorial hero — warm ivory bg, deep navy type, split layout */}
      <section className="relative overflow-hidden bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-14 md:py-16">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 200"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 10 }).map((_, col) => (
            <line key={col} x1={col * 64} y1="0" x2={col * 64} y2="200" stroke="var(--mecf-ink)" strokeWidth="1" />
          ))}
        </svg>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div ref={heroTextRef} className="lg:col-span-7">
              <h1
                className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-2xl"
                style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', lineHeight: 1.05 }}
              >
                Discuss your test requirements with us.
              </h1>
              <p className="mt-4 max-w-xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
                Book a chamber slot on a pay-per-use basis, open to every industry, MSME, startup and
                institution. Submit a technical or slot enquiry below, or reach the team directly.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="group inline-flex items-center gap-2 rounded-lg bg-[var(--mecf-cyan)] px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
                >
                  <span>Go to the enquiry form</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                </button>
                <a
                  href={LAB_DESK_TEL}
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--mecf-blueprint-active)] bg-white px-6 py-3 text-sm font-semibold text-[var(--mecf-ink)] hover:bg-[var(--mecf-blueprint-hover)] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Contact the Lab Desk</span>
                </a>
              </div>
            </div>
            <div ref={heroImageRef} className="lg:col-span-5">
              <div className="corner-cut border border-[var(--mecf-blueprint-border)] overflow-hidden">
                <ResilientImage
                  src="/assets/images/facility/espec-environmental-chambers-row.jpg"
                  alt="MECF testing laboratory at MIDC Bhosari, Pune"
                  className="h-[220px] md:h-[260px] w-full object-cover"
                  fallbackTitle="MECF Testing Laboratory"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <p className="mt-2 font-mono text-[11px] text-[var(--mecf-muted)]">
                MECF Common Facility Centre — MIDC Bhosari, Pune
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Structured booking workspace: form + direct channels */}
      <section id="enquiry-form" className="py-16 md:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form column */}
            <div ref={formColRef} className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Technical enquiry</span>
              <h2 className="mt-2 font-display text-2xl md:text-3xl font-bold text-[var(--mecf-ink)]">
                Chamber slot &amp; testing enquiry
              </h2>
              <p className="mt-2 text-sm text-[var(--mecf-muted)]">
                Our Pune test coordination team responds within 24 business hours with chamber
                availability and a pay-per-use rate quote.
              </p>

              {submitted ? (
                <div className="mt-8 border border-[var(--mecf-blueprint-active)] bg-white p-8">
                  <div className="flex items-center gap-3 text-[var(--mecf-blueprint-active)]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-xl font-bold text-[var(--mecf-ink)]">
                      Your email app should now be open
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-[var(--mecf-muted)] leading-relaxed">
                    Thank you, <strong className="text-[var(--mecf-ink)]">{name}</strong>. We&rsquo;ve pre-filled an
                    email to our team with your request for{' '}
                    <strong className="text-[var(--mecf-ink)]">{chamberType}</strong> &mdash; please hit send from
                    your mail app to complete it. Our Pune laboratory engineering team will then reply to{' '}
                    <span className="font-mono text-[var(--mecf-blueprint-active)]">{email}</span> or call{' '}
                    <span className="font-mono text-[var(--mecf-blueprint-active)]">{phone || 'your phone'}</span>{' '}
                    with chamber availability and official quotation.
                  </p>
                  <p className="mt-3 text-xs text-[var(--mecf-muted)]">
                    For urgent bookings, call Vardhaman Jain directly at{' '}
                    <a href={LAB_DESK_TEL} className="font-mono text-[var(--mecf-blueprint-active)] font-bold">
                      {LAB_DESK_PHONE}
                    </a>
                    .
                  </p>
                  <p className="mt-3 text-xs text-[var(--mecf-muted)]">
                    If your mail application didn&rsquo;t open, email us directly at{' '}
                    <a href="mailto:gm@mecf.in" className="font-mono text-[var(--mecf-blueprint-active)] font-bold">
                      gm@mecf.in
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setIsSubmitting(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setOrganization('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-lg border border-[var(--mecf-blueprint-active)] bg-white px-5 py-2.5 text-xs font-semibold text-[var(--mecf-ink)] hover:bg-[var(--mecf-blueprint-hover)] transition-colors cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Full name <span className="text-[var(--mecf-amber)]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      aria-invalid={nameInvalid}
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (nameInvalid) setNameInvalid(false);
                      }}
                      className={`w-full border px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20 ${nameInvalid ? 'border-red-400 focus-visible:border-red-500' : 'border-[var(--mecf-blueprint-border)] focus-visible:border-[var(--mecf-blueprint-active)]'}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Official email <span className="text-[var(--mecf-amber)]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      aria-invalid={emailInvalid}
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailInvalid) setEmailInvalid(false);
                      }}
                      className={`w-full border px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20 ${emailInvalid ? 'border-red-400 focus-visible:border-red-500' : 'border-[var(--mecf-blueprint-border)] focus-visible:border-[var(--mecf-blueprint-active)]'}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Phone / mobile <span className="text-[var(--mecf-muted)]">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm font-mono text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Organisation / company <span className="text-[var(--mecf-muted)]">(optional)</span>
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      placeholder="Company or institution name"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-chamber" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Target laboratory / chamber
                    </label>
                    <select
                      id="contact-chamber"
                      name="chamber"
                      value={chamberType}
                      onChange={(e) => setChamberType(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] bg-white px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    >
                      <option value="10m Semi-Anechoic Chamber (EMC/EMI)">10m Semi-Anechoic Chamber (9 kHz to 40 GHz)</option>
                      <option value="Climatic Environmental Chambers (-70°C to +180°C)">Climatic Environmental Chambers (-70°C to +180°C, 10%–98% RH)</option>
                      <option value="3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz)">3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz) &amp; Mechanical Shock</option>
                      <option value="Ingress Protection IPX1–IPX8 & IP5X/IP6X">Ingress Protection IPX1–IPX8 &amp; IP5X/IP6X Dust Chamber</option>
                      <option value="Product Safety Lab (IEC 60950, 61010, 62368, 60335)">Product Safety Lab (IEC 60950, 61010, 62368, 60335)</option>
                      <option value="Test & Measurement Rental (Cyronics)">Test &amp; Measurement Rental &amp; Pre-Compliance Probing (Cyronics)</option>
                      <option value="Ansys 3D EM Simulation & EDA (Design Centre)">Ansys 3D EM Simulation &amp; EDA Toolchains (Design Centre)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-remarks" className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Testing standards, sample dimensions &amp; remarks{' '}
                      <span className="text-[var(--mecf-muted)]">(optional)</span>
                    </label>
                    <textarea
                      id="contact-remarks"
                      name="message"
                      rows={4}
                      placeholder="Share applicable standards, product details, sample dimensions, testing objectives or any special requirements."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] p-4 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="sm:col-span-2 flex items-center gap-2 border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-hover)] px-4 py-3 text-sm text-[var(--mecf-ink)]"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group w-full rounded-lg border border-[var(--mecf-cyan)] bg-[var(--mecf-cyan)] py-3.5 text-sm font-semibold text-white hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed transition-[filter] cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Submit testing request</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
                    <p className="mt-3 text-xs text-[var(--mecf-muted)] leading-relaxed">
                      Submitting this form opens a pre-filled email in your own mail application. Your
                      enquiry is sent only when you send that email. If it doesn&rsquo;t open, email us
                      directly at{' '}
                      <a href="mailto:gm@mecf.in" className="font-mono text-[var(--mecf-blueprint-active)] font-semibold">
                        gm@mecf.in
                      </a>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Direct operations & technical team contacts */}
            <div ref={sideColRef} className="lg:col-span-5 space-y-6">
              <div className="border border-[var(--mecf-blueprint-border)] p-7 bg-white">
                <h3 className="font-display text-lg font-bold text-[var(--mecf-ink)] mb-2">
                  Our Operations &amp; Technical Team
                </h3>
                <p className="text-xs text-[var(--mecf-muted)] mb-6">
                  Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
                </p>

                <div ref={teamListRef} className="space-y-6">
                  {OPERATIONS_TEAM.map((contact) => (
                    <div
                      key={contact.name}
                      data-reveal-item
                      className="border-b border-[var(--mecf-blueprint-border)] pb-5 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-[var(--mecf-ink)]">{contact.name}</h4>
                        <span className="font-mono text-[10px] text-[var(--mecf-muted)] bg-[var(--mecf-blueprint-warm)] px-2 py-0.5">
                          {contact.role}
                        </span>
                      </div>
                      <p className="text-xs text-[var(--mecf-muted)] mt-0.5">{contact.department}</p>

                      <div className="mt-2.5 flex flex-wrap gap-4 text-xs font-mono">
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] hover:underline flex items-center gap-1.5"
                        >
                          <Mail className="h-3.5 w-3.5 text-[var(--mecf-muted)]" />
                          <span>{contact.email}</span>
                        </a>
                        <a
                          href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                          className="text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)] hover:underline flex items-center gap-1.5 font-bold"
                        >
                          <Phone className="h-3.5 w-3.5 text-[var(--mecf-muted)]" />
                          <span>{contact.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Physical facility location card */}
              <div className="border border-[var(--mecf-blueprint-border)] bg-white p-7">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[var(--mecf-blueprint-active)] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-base font-bold text-[var(--mecf-ink)]">
                      MECF Common Facility Centre
                    </h4>
                    <p className="mt-1 text-xs text-[var(--mecf-muted)] leading-relaxed">
                      MECF, J/P-8, MIDC Bhosari, Telco Road,
                      <br />
                      Ganesh Nagar, Pune 411026, Maharashtra, India
                    </p>
                    <p className="mt-2 text-xs text-[var(--mecf-muted)]">
                      Phone:{' '}
                      <a href="tel:+912029970416" className="font-mono text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)]">
                        +91 20 2997 0416
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                      Lab desk &amp; testing:{' '}
                      <a href="mailto:gm@mecf.in" className="text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)]">
                        gm@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                      Leadership:{' '}
                      <a href="mailto:ceo@mecf.in" className="text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)]">
                        ceo@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-[var(--mecf-muted)]">
                      Monday &ndash; Friday: 09:00 AM &ndash; 05:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Embedded map centred on MIDC Bhosari, Pune */}
                <div className="mt-5 overflow-hidden border border-[var(--mecf-blueprint-border)]">
                  <iframe
                    title="MECF MIDC Bhosari, Pune Location Map"
                    src={MAP_EMBED_URL}
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--mecf-ink)] hover:text-[var(--mecf-blueprint-active)]"
                >
                  <span>Get directions</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking guidance: what happens after you submit */}
      <section className="py-16 md:py-20 bg-[var(--mecf-blueprint-warm)] border-t border-[var(--mecf-blueprint-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="text-xs text-[var(--mecf-muted)]">What happens after you submit</span>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--mecf-ink)]">
            From enquiry to a confirmed slot
          </h2>

          <div ref={processRef} className="mt-8 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-3">
            <div data-reveal-item className="relative border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">01</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">Submit your enquiry</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Submitting the form opens a pre-filled email to our team from your own mail app — send
                it to complete your request.
              </p>
            </div>
            <div data-reveal-item className="relative border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">02</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">We check availability</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Our Pune coordination team reviews your request and confirms chamber or lab availability
                within 24 business hours.
              </p>
            </div>
            <div data-reveal-item className="relative border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">03</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">You receive a quotation</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                A pay-per-use rate quote follows by email or phone; your slot is confirmed once you
                accept it — submitting an enquiry does not itself book a slot.
              </p>
            </div>
          </div>

          <div className="mt-6 border border-[var(--mecf-amber)]/40 bg-[var(--mecf-amber)]/10 px-5 py-4">
            <p className="text-sm text-[var(--mecf-ink)] leading-relaxed">
              <strong>An enquiry is not a confirmed booking.</strong> Slot confirmation follows
              availability review and quotation acceptance.
            </p>
          </div>
        </div>
      </section>

      {/* Final compact CTA before footer */}
      <section className="relative overflow-hidden py-14 md:py-16 bg-[var(--mecf-ink)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 640 160"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.08]"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 10 }).map((_, col) => (
            <line key={col} x1={col * 64} y1="0" x2={col * 64} y2="160" stroke="#ffffff" strokeWidth="1" />
          ))}
        </svg>
        <div ref={finalCtaRef} className="relative max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
              Have a testing requirement?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70 leading-relaxed">
              Talk to the MECF team about your product, applicable testing standards and facility
              requirements.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToForm}
              className="group inline-flex items-center gap-2 rounded-lg bg-[var(--mecf-cyan)] px-6 py-3 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer"
            >
              <span>Enquire Us</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </button>
            <a
              href={LAB_DESK_TEL}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>Call the Lab Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
