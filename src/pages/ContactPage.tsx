import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface ContactPageProps {
  onNavigate?: (pageId: string) => void;
  preselectedNote?: string;
}

export function ContactPage({ preselectedNote }: ContactPageProps) {
  const formColRef = useReveal<HTMLDivElement>({ y: 20 });
  const sideColRef = useReveal<HTMLDivElement>({ y: 20, delay: 0.1 });
  const teamListRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 14, stagger: 0.06 });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [chamberType, setChamberType] = useState('10m Semi-Anechoic Chamber (EMC/EMI)');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedNote) {
      setMessage((prev) => (prev.trim() ? prev : `Testing quote request: ${preselectedNote}`));
    }
  }, [preselectedNote]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter your full name and a valid official email address.');
      return;
    }
    setErrorMsg('');

    const subject = `Testing Enquiry: ${chamberType}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Organization: ${organization || 'Not provided'}`,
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
      {/* Light architectural header */}
      <section className="blueprint-grid bg-[var(--mecf-blueprint-bg)] border-b border-[var(--mecf-blueprint-line)] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Book a facility / Contact</span>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-[var(--mecf-ink)] text-balance max-w-3xl"
            style={{ fontSize: 'clamp(2.25rem, 4.8vw, 3.75rem)', lineHeight: 1.05 }}
          >
            Discuss your test requirements with us.
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-[var(--mecf-muted)] leading-relaxed">
            Book a chamber slot on a pay-per-use basis, open to every industry, MSME, startup and
            institution. Submit a technical or slot enquiry below, or reach the team directly.
          </p>
        </div>
      </section>

      {/* Structured booking workspace: form + direct channels */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form column */}
            <div ref={formColRef} className="lg:col-span-7">
              <span className="font-mono text-xs text-[var(--mecf-blueprint-active)]">Enquire us</span>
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
                    For urgent bookings, call Pratik Pardeshi directly at{' '}
                    <a href="tel:+919975606686" className="font-mono text-[var(--mecf-blueprint-active)] font-bold">
                      +91 99756 06686
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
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
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">Full name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">Official email *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rsharma@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">Phone / mobile</label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm font-mono text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Organization / company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Tech Pvt Ltd"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full border border-[var(--mecf-blueprint-border)] px-4 py-3 text-sm text-[var(--mecf-ink)] outline-none focus-visible:border-[var(--mecf-blueprint-active)] focus-visible:ring-2 focus-visible:ring-[var(--mecf-blueprint-active)]/20"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Target laboratory / chamber
                    </label>
                    <select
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
                    <label className="block text-xs font-mono text-[var(--mecf-muted)] mb-1">
                      Testing standards, sample dimensions &amp; remarks
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify your standards (e.g. CISPR 25, IEC 60601, MIL-STD), expected test duration, or special requirements..."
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
                      className="group w-full rounded-lg border border-[var(--mecf-blueprint-active)] bg-[var(--mecf-blueprint-active)] py-3.5 text-sm font-semibold text-white hover:brightness-110 transition-[filter] cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Submit testing request</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                    </button>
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
                        +91-20-29970416
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-[var(--mecf-muted)]">
                      Email:{' '}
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
                    src="https://www.google.com/maps?q=MIDC+Bhosari+Telco+Road+Pune+411026&output=embed"
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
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

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">01</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">Submit your enquiry</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Submitting the form opens a pre-filled email to our team from your own mail app — send
                it to complete your request.
              </p>
            </div>
            <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">02</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">We check availability</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                Our Pune coordination team reviews your request and confirms chamber or lab availability
                within 24 business hours.
              </p>
            </div>
            <div className="border border-[var(--mecf-blueprint-border)] bg-white p-6">
              <span className="font-mono text-xs font-bold text-[var(--mecf-blueprint-active)]">03</span>
              <h3 className="mt-2 font-display text-sm font-bold text-[var(--mecf-ink)]">You receive a quotation</h3>
              <p className="mt-2 text-xs text-[var(--mecf-muted)] leading-relaxed">
                A pay-per-use rate quote follows by email or phone; your slot is confirmed once you
                accept it — submitting an enquiry does not itself book a slot.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
