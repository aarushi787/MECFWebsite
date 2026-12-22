import { useMemo } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';
import { motion } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { SectionEyebrow } from '../components/SectionEyebrow';
import { EnquiryForm, type EnquiryPrefill } from '../components/contact/EnquiryForm';
import { useAppLocation } from '../router';
import { DURATION, EASE, VIEWPORT } from '../motion/tokens';

const REVEAL = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT,
  transition: { duration: DURATION.base, ease: EASE },
} as const;

const SECTION = 'py-20 lg:py-28';
const CONTAINER = 'page-container';
const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const H2 = 'mt-3 font-sans text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] text-balance md:text-4xl';
const MAP_QUERY = 'MCCIA Electronic Cluster Foundation, J/P-8, MIDC Bhosari, Pune 411026';
const MAP_DIRECTIONS_URL = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}`;
const MAP_EMBED_URL = `${MAP_DIRECTIONS_URL}&output=embed`;

interface ContactPageProps {
  onNavigate?: (pageId: string) => void;
  preselectedNote?: string;
}

/** Starting point for the form: the note passed from another page, else the query string (?lab=&standard=&note=&w=&d=&kg=&fit=). */
function usePrefill(preselectedNote: string): EnquiryPrefill {
  const { search } = useAppLocation();
  const key = search.toString();
  return useMemo(() => {
    const params = new URLSearchParams(key);
    const size = [params.get('w'), params.get('d'), params.get('h')].filter(Boolean).join(' × ');
    const fromQuery = [
      params.get('standard') ? `Standard: ${params.get('standard')}` : '',
      size ? `Specimen: ${size} mm` : '',
      params.get('kg') ? `Weight: ${params.get('kg')} kg` : '',
      params.get('fit') ? `Fit check: ${params.get('fit')}` : '',
      params.get('note') ?? '',
    ]
      .filter(Boolean)
      .join('. ');
    return { lab: params.get('lab') ?? '', note: preselectedNote || fromQuery };
  }, [key, preselectedNote]);
}

export function ContactPage({ preselectedNote = '' }: ContactPageProps) {
  const prefill = usePrefill(preselectedNote);

  return (
    <div>
      <PageHero
        eyebrow="Contact MECF"
        title="Discuss your test requirements with us."
        subtext="Pay-per-use access, open to every industry, MSME, startup and institution. Visit us in Pune, write to the lab desk, or send an enquiry in three short steps."
        image={{
          src: '/assets/images/facility/espec-environmental-chambers-row.jpg',
          alt: 'MECF testing laboratory at MIDC Bhosari, Pune',
          caption: 'MECF Common Facility Centre, MIDC Bhosari, Pune',
        }}
      />

      <section aria-label="Visit and lab desk" className="border-b border-[var(--border-hairline)] bg-white py-14 lg:py-16">
        <div className="page-container grid grid-cols-1 divide-y divide-[var(--border-hairline)] md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="pb-8 md:pb-0 md:pr-10">
            <SectionEyebrow>Visit</SectionEyebrow>
            <address className="mt-5 text-base not-italic leading-relaxed text-[var(--ink-primary)]">
              J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026
            </address>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">Industrial plot of 2,500&nbsp;sq.&nbsp;m.</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">Monday &ndash; Friday, 09:00&nbsp;AM &ndash; 05:00&nbsp;PM IST</p>
          </div>
          <div className="pt-8 md:pl-10 md:pt-0">
            <SectionEyebrow>Lab desk</SectionEyebrow>
            <ul className="m-0 mt-5 flex list-none flex-col gap-2 p-0 font-mono text-sm text-[var(--ink-primary)]">
              <li><a href="tel:+919975606686" className="hover:underline">+91 99756 06686</a></li>
              <li><a href="tel:+912029970416" className="hover:underline">+91 20 2997 0416</a></li>
              <li><a href="mailto:gm@mecf.in" className="hover:underline">gm@mecf.in</a></li>
              <li><a href="mailto:ceo@mecf.in" className="hover:underline">ceo@mecf.in</a></li>
            </ul>
          </div>
        </div>
      </section>

      <section id="enquiry-form" className={`scroll-mt-20 border-b border-[var(--border-hairline)] bg-[var(--canvas-inset)] ${SECTION}`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 lg:gap-x-8">
            <motion.div {...REVEAL} className="col-span-12 min-w-0 lg:col-span-7">
              <p className={EYEBROW}>Technical enquiry</p>
              <h2 className={H2}>Chamber slot &amp; testing enquiry</h2>
              <p className="mt-3 mb-8 text-base text-[var(--ink-muted)]">
                Our Pune test coordination team responds within 24&nbsp;business hours with chamber
                availability and a pay-per-use rate quote.
              </p>
              <EnquiryForm key={`${prefill.lab}|${prefill.note}`} prefill={prefill} />
            </motion.div>

            {/* Direct contacts and location */}
            <motion.div {...REVEAL} className="col-span-12 min-w-0 lg:col-span-5">
              <h3 className="text-lg font-semibold text-[var(--ink-primary)]">Our Operations &amp; Technical Team</h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
              </p>

              <ul className="mt-5 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                {OPERATIONS_TEAM.map((contact) => (
                  <li key={contact.name} className="py-5">
                    <h4 className="text-base font-semibold text-[var(--ink-primary)]">{contact.name}</h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--accent-copper-ink)]">{contact.role}</p>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{contact.department}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-xs">
                      <a
                        href={`mailto:${contact.email}`}
                        className="flex items-center gap-1.5 font-mono text-[var(--ink-primary)] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                        <span>{contact.email}</span>
                      </a>
                      <a
                        href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                        className="flex items-center gap-1.5 font-mono text-[var(--ink-primary)] hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                        <span>{contact.phone}</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                  <div>
                    <h4 className="text-base font-semibold text-[var(--ink-primary)]">MECF Common Facility Centre</h4>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                      MECF, J/P-8, MIDC Bhosari, Telco Road,
                      <br />
                      Ganesh Nagar, Pune 411026, Maharashtra, India
                    </p>
                    <p className="mt-2 text-sm text-[var(--ink-muted)]">
                      Phone:{' '}
                      <a href="tel:+912029970416" className="font-mono text-[var(--ink-primary)] hover:underline">
                        +91 20 2997 0416
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      Lab desk &amp; testing:{' '}
                      <a href="mailto:gm@mecf.in" className="text-[var(--ink-primary)] hover:underline">
                        gm@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      Leadership:{' '}
                      <a href="mailto:ceo@mecf.in" className="text-[var(--ink-primary)] hover:underline">
                        ceo@mecf.in
                      </a>
                    </p>
                    <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                      Monday &ndash; Friday: 09:00&nbsp;AM &ndash; 05:00&nbsp;PM IST
                    </p>
                  </div>
                </div>

                {/* Embedded map, pin centred on MIDC Bhosari */}
                <div className="mt-5 aspect-[4/3] w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-white">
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
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-copper-ink)] underline-offset-2 hover:underline"
                >
                  <span>Get directions</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`bg-[var(--canvas)] ${SECTION}`}>
        <div className={CONTAINER}>
          <motion.div {...REVEAL}>
            <p className={EYEBROW}>What happens after you submit</p>
            <h2 className={H2}>From enquiry to a confirmed slot</h2>
          </motion.div>

          <ol className="m-0 mt-12 flex list-none flex-col gap-x-10 p-0 sm:flex-row">
            {[
              { title: 'Send your enquiry', text: 'Choose the lab, describe your product and leave your contact details.' },
              { title: 'We check availability', text: 'Our Pune coordination team reviews your request and confirms chamber or lab availability within 24 business hours.' },
              { title: 'You receive a quotation', text: 'A pay-per-use rate quote follows by email or phone; your slot is confirmed once you accept it. Submitting an enquiry does not itself book a slot.' },
            ].map((step, idx) => (
              <motion.li key={step.title} {...REVEAL} className="border-t border-[var(--border-hairline)] py-6 sm:flex-1">
                <span className="font-mono text-xs text-[var(--ink-muted)] tabular-nums">0{idx + 1}</span>
                <h3 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{step.text}</p>
              </motion.li>
            ))}
          </ol>

          <p className="mt-6 border-t border-[var(--border-hairline)] pt-6 text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong>An enquiry is not a confirmed booking.</strong> Slot confirmation follows
            availability review and quotation acceptance.
          </p>
        </div>
      </section>
    </div>
  );
}
