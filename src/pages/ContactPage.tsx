import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, AlertCircle, Phone, Mail, MapPin } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';
import { motion } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { DURATION, EASE, VIEWPORT } from '../motion/tokens';

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'mx-auto max-w-7xl px-5 sm:px-10';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[#52525B]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] text-balance md:text-4xl';
const LABEL = 'mb-1.5 block text-sm font-medium text-[#0B162C]';
const FIELD =
  'w-full rounded-md border bg-white px-4 py-3 text-sm text-[#0B162C] outline-none transition-colors placeholder:text-[#71717A] focus-visible:border-[#0B162C] focus-visible:ring-2 focus-visible:ring-[#D88A45]/40';
const FIELD_OK = 'border-[#E5E5E0]';
const FIELD_BAD = 'border-red-500';
const BTN_PRIMARY =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#D88A45] px-6 py-3 text-sm font-semibold text-[#0B162C] transition-[filter] hover:brightness-110';
const BTN_QUIET =
  'inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E5E0] bg-white px-6 py-3 text-sm font-semibold text-[#0B162C] transition-colors hover:bg-[#FAFAF9]';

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
    <div>
      <PageHero
        eyebrow="Contact MECF"
        title="Discuss your test requirements with us."
        subtext="Book a chamber slot pay-per-use, open to every industry, MSME, startup and institution. Send an enquiry below or reach the team directly."
        actions={
          <>
            <button type="button" onClick={scrollToForm} className={BTN_PRIMARY}>
              <span>Go to the enquiry form</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a href={LAB_DESK_TEL} className={BTN_QUIET}>
              Contact the lab desk
            </a>
          </>
        }
        image={{
          src: '/assets/images/facility/espec-environmental-chambers-row.jpg',
          alt: 'MECF testing laboratory at MIDC Bhosari, Pune',
          caption: 'MECF Common Facility Centre, MIDC Bhosari, Pune',
        }}
      />

      {/* Booking workspace: form and direct channels */}
      <section id="enquiry-form" className={`scroll-mt-20 border-b border-[#E5E5E0] bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <motion.div {...REVEAL} className="min-w-0 lg:col-span-7">
              <p className={EYEBROW}>Technical enquiry</p>
              <h2 className={H2}>Chamber slot &amp; testing enquiry</h2>
              <p className="mt-3 text-base text-[#52525B]">
                Our Pune test coordination team responds within 24&nbsp;business hours with chamber
                availability and a pay-per-use rate quote.
              </p>

              {submitted ? (
                <div className="mt-8 rounded-lg border border-[#E5E5E0] bg-white p-8">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 text-[#2F6F52]" aria-hidden="true" />
                    <h3 className="text-xl font-semibold text-[#0B162C]">Your email app should now be open</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                    Thank you, <strong className="text-[#0B162C]">{name}</strong>. We&rsquo;ve pre-filled an
                    email to our team with your request for{' '}
                    <strong className="text-[#0B162C]">{chamberType}</strong> &mdash; please hit send from
                    your mail app to complete it. Our Pune laboratory engineering team will then reply to{' '}
                    <span className="font-mono text-[#0B162C]">{email}</span> or call{' '}
                    <span className="font-mono text-[#0B162C]">{phone || 'your phone'}</span>{' '}
                    with chamber availability and official quotation.
                  </p>
                  <p className="mt-3 text-sm text-[#52525B]">
                    For urgent bookings, call Vardhaman Jain directly at{' '}
                    <a href={LAB_DESK_TEL} className="font-mono font-semibold text-[#8A4F16] underline-offset-2 hover:underline">
                      {LAB_DESK_PHONE}
                    </a>
                    .
                  </p>
                  <p className="mt-3 text-sm text-[#52525B]">
                    If your mail application didn&rsquo;t open, email us directly at{' '}
                    <a href="mailto:gm@mecf.in" className="font-mono font-semibold text-[#8A4F16] underline-offset-2 hover:underline">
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
                    className={`${BTN_QUIET} mt-6`}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={LABEL}>
                      Full name <span className="text-[#8A4F16]">*</span>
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
                      className={`${FIELD} ${nameInvalid ? FIELD_BAD : FIELD_OK}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className={LABEL}>
                      Official email <span className="text-[#8A4F16]">*</span>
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
                      className={`${FIELD} ${emailInvalid ? FIELD_BAD : FIELD_OK}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={LABEL}>
                      Phone / mobile <span className="font-normal text-[#52525B]">(optional)</span>
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={`${FIELD} ${FIELD_OK}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className={LABEL}>
                      Organisation / company <span className="font-normal text-[#52525B]">(optional)</span>
                    </label>
                    <input
                      id="contact-org"
                      name="organization"
                      type="text"
                      placeholder="Company or institution name"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className={`${FIELD} ${FIELD_OK}`}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-chamber" className={LABEL}>
                      Target laboratory / chamber
                    </label>
                    <div className="relative">
                      <select
                        id="contact-chamber"
                        name="chamber"
                        value={chamberType}
                        onChange={(e) => setChamberType(e.target.value)}
                        className={`${FIELD} ${FIELD_OK} cursor-pointer appearance-none truncate py-3 pl-4 pr-12`}
                      >
                        <option value="10m Semi-Anechoic Chamber (EMC/EMI)">10 m Semi-Anechoic Chamber (9 kHz to 40 GHz)</option>
                        <option value="Climatic Environmental Chambers (-70°C to +180°C)">Climatic Environmental Chambers (-70°C to +180°C, 10%–98% RH)</option>
                        <option value="3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz)">3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz) &amp; Mechanical Shock</option>
                        <option value="Ingress Protection IPX1–IPX8 & IP5X/IP6X">Ingress Protection IPX1–IPX8 &amp; IP5X/IP6X Dust Chamber</option>
                        <option value="Product Safety Lab (IEC 60950, 61010, 62368, 60335)">Product Safety Lab (IEC 60950, 61010, 62368, 60335)</option>
                        <option value="Test & Measurement Rental (Cyronics)">Test &amp; Measurement Rental &amp; Pre-Compliance Probing (Cyronics)</option>
                        <option value="Ansys 3D EM Simulation & EDA (Design Centre)">Ansys 3D EM Simulation &amp; EDA Toolchains (Design Centre)</option>
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52525B]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-remarks" className={LABEL}>
                      Testing standards, sample dimensions &amp; remarks{' '}
                      <span className="font-normal text-[#52525B]">(optional)</span>
                    </label>
                    <textarea
                      id="contact-remarks"
                      name="message"
                      rows={4}
                      placeholder="Share applicable standards, product details, sample dimensions, testing objectives or any special requirements."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className={`${FIELD} ${FIELD_OK}`}
                    />
                  </div>

                  {errorMsg && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-center gap-2 rounded-md border border-red-500 bg-white px-4 py-3 text-sm text-[#0B162C] sm:col-span-2"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`${BTN_PRIMARY} w-full py-3.5 disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      <span>Submit testing request</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B]">
                      Submitting this form opens a pre-filled email in your own mail application. Your
                      enquiry is sent only when you send that email. If it doesn&rsquo;t open, email us
                      directly at{' '}
                      <a href="mailto:gm@mecf.in" className="font-mono font-semibold text-[#8A4F16] underline-offset-2 hover:underline">
                        gm@mecf.in
                      </a>
                      .
                    </p>
                  </div>
                </form>
              )}
            </motion.div>

            {/* Direct contacts and location */}
            <motion.div {...REVEAL} className="min-w-0 lg:col-span-5">
              <h3 className="text-lg font-semibold text-[#0B162C]">Our Operations &amp; Technical Team</h3>
              <p className="mt-1 text-sm text-[#52525B]">
                Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
              </p>

              <ul className="mt-5 divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
                {OPERATIONS_TEAM.map((contact) => (
                  <li key={contact.name} className="py-5">
                    <h4 className="text-base font-semibold text-[#0B162C]">{contact.name}</h4>
                    <p className="mt-0.5 text-xs font-medium text-[#8A4F16]">{contact.role}</p>
                    <p className="mt-0.5 text-xs text-[#52525B]">{contact.department}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                      <a
                        href={`mailto:${contact.email}`}
                        className="flex items-center gap-1.5 font-mono text-[#0B162C] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                        <span>{contact.email}</span>
                      </a>
                      <a
                        href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                        className="flex items-center gap-1.5 font-mono text-[#0B162C] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                        <span>{contact.phone}</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#52525B]" aria-hidden="true" />
                  <div>
                    <h4 className="text-base font-semibold text-[#0B162C]">MECF Common Facility Centre</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B]">
                      MECF, J/P-8, MIDC Bhosari, Telco Road,
                      <br />
                      Ganesh Nagar, Pune 411026, Maharashtra, India
                    </p>
                    <p className="mt-2 text-sm text-[#52525B]">
                      Phone:{' '}
                      <a href="tel:+912029970416" className="font-mono text-[#0B162C] hover:underline">
                        +91 20 2997 0416
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[#52525B]">
                      Lab desk &amp; testing:{' '}
                      <a href="mailto:gm@mecf.in" className="text-[#0B162C] hover:underline">
                        gm@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[#52525B]">
                      Leadership:{' '}
                      <a href="mailto:ceo@mecf.in" className="text-[#0B162C] hover:underline">
                        ceo@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#52525B]">
                      Monday &ndash; Friday: 09:00&nbsp;AM &ndash; 05:00&nbsp;PM IST
                    </p>
                  </div>
                </div>

                {/* Embedded map, pin centred on MIDC Bhosari */}
                <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[#E5E5E0] bg-white">
                  <iframe
                    title="MECF MIDC Bhosari, Pune Location Map"
                    src={MAP_EMBED_URL}
                    className="block h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#8A4F16] underline-offset-2 hover:underline"
                >
                  <span>Get directions</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What happens after you submit */}
      <section className={`border-b border-[#E5E5E0] bg-white ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL}>
            <p className={EYEBROW}>What happens after you submit</p>
            <h2 className={H2}>From enquiry to a confirmed slot</h2>
          </motion.div>

          <ol className="mt-12 grid grid-cols-1 gap-x-10 sm:grid-cols-3">
            {[
              {
                title: 'Submit your enquiry',
                text: 'Submitting the form opens a pre-filled email to our team from your own mail app — send it to complete your request.',
              },
              {
                title: 'We check availability',
                text: 'Our Pune coordination team reviews your request and confirms chamber or lab availability within 24 business hours.',
              },
              {
                title: 'You receive a quotation',
                text: 'A pay-per-use rate quote follows by email or phone; your slot is confirmed once you accept it — submitting an enquiry does not itself book a slot.',
              },
            ].map((step, idx) => (
              <motion.li key={step.title} {...REVEAL} className="border-t border-[#E5E5E0] py-6">
                <span className="font-mono text-xs text-[#71717A] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-2 text-base font-semibold text-[#0B162C]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{step.text}</p>
              </motion.li>
            ))}
          </ol>

          <p className="mt-6 border-t border-[#E5E5E0] pt-6 text-sm leading-relaxed text-[#0B162C]">
            <strong>An enquiry is not a confirmed booking.</strong> Slot confirmation follows
            availability review and quotation acceptance.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className={`bg-[#FAFAF9] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL} className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-sans text-3xl font-semibold tracking-[-0.025em] text-[#0B162C] md:text-4xl">
                Have a testing requirement?
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#52525B]">
                Talk to the MECF team about your product, applicable testing standards and facility
                requirements.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <button type="button" onClick={scrollToForm} className={BTN_PRIMARY}>
                <span>Enquire Us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a href={LAB_DESK_TEL} className={BTN_QUIET}>
                Call the lab desk
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
