import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { LAB_DOSSIERS } from '../../data/labDossiers';

/**
 * Where enquiries are POSTed as JSON. Set VITE_ENQUIRY_ENDPOINT_URL at build time.
 * Left unset, the form says so plainly and offers the direct email address instead of pretending to send.
 */
const ENQUIRY_ENDPOINT_URL: string = import.meta.env.VITE_ENQUIRY_ENDPOINT_URL ?? '';

const NOT_SURE = 'not-sure';
const LAB_DESK_EMAIL = 'gm@mecf.in';
const LAB_DESK_PHONE = '+91 99756 06686';
const MAX_MESSAGE = 2000;
const MAX_FIELD = 200;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STEPS = ['Lab', 'Product', 'Contact'] as const;

const LABEL = 'mb-1.5 block text-sm font-medium text-[var(--ink-primary)]';
const FIELD =
  'w-full rounded-md border bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink-primary)] outline-none transition-colors placeholder:text-[var(--ink-faint)] focus-visible:border-[var(--ink-primary)] focus-visible:ring-2 focus-visible:ring-[var(--accent-copper)]/40';
const QUIET_BUTTON =
  'inline-flex min-h-[48px] cursor-pointer items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:bg-[var(--canvas-inset)]';

export interface EnquiryPrefill {
  /** Lab slug from LAB_DOSSIERS, or empty. */
  readonly lab: string;
  /** Free-text starting point for the product step. */
  readonly note: string;
}

type SendState = 'idle' | 'sending' | 'sent' | 'drafted' | 'failed';

interface EnquiryFormProps {
  prefill: EnquiryPrefill;
}

function labTitles(slugs: readonly string[]): string {
  const titles = LAB_DOSSIERS.filter((d) => slugs.includes(d.slug)).map((d) => d.lab);
  return titles.length ? titles.join(', ') : 'Not sure yet';
}

export function EnquiryForm({ prefill }: EnquiryFormProps) {
  const [step, setStep] = useState(0);
  const [labs, setLabs] = useState<readonly string[]>(() =>
    prefill.lab.split(',').filter((slug) => LAB_DOSSIERS.some((d) => d.slug === slug)),
  );
  const [message, setMessage] = useState(prefill.note);
  const [specs, setSpecs] = useState({ standard: '', size: '', weight: '', date: '' });
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [trap, setTrap] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [send, setSend] = useState<SendState>('idle');
  const [failure, setFailure] = useState('');

  /** "Not sure yet" clears the list; picking a lab adds or removes it. */
  const toggleLab = (value: string) => {
    if (value === NOT_SURE) {
      setLabs([]);
      return;
    }
    setLabs((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  };

  /** The structured product fields plus the free text, as one readable block. */
  const productText = [
    specs.standard.trim() && `Target standard: ${specs.standard.trim()}`,
    specs.size.trim() && `Dimensions: ${specs.size.trim()}`,
    specs.weight.trim() && `Weight: ${specs.weight.trim()}`,
    specs.date && `Preferred test date: ${specs.date}`,
    message.trim(),
  ]
    .filter(Boolean)
    .join('\n');

  const mailtoHref = `mailto:${LAB_DESK_EMAIL}?subject=${encodeURIComponent(`Test slot enquiry: ${labTitles(labs)}`)}&body=${encodeURIComponent(
    [`Name: ${name}`, `Organisation: ${organisation}`, `Phone: ${phone}`, `Labs: ${labTitles(labs)}`, '', productText].join('\n'),
  )}`;

  const validateContact = (): boolean => {
    const next: { name?: string; email?: string } = {};
    if (!name.trim()) next.name = 'Enter your full name.';
    if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Enter a valid official email address.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validateContact()) return;
    if (trap) {
      setSend('sent');
      return;
    }
    if (!ENQUIRY_ENDPOINT_URL) {
      // No server endpoint: hand the filled-in enquiry to the visitor's email app instead of dead-ending.
      window.location.href = mailtoHref;
      setSend('drafted');
      return;
    }
    setSend('sending');
    try {
      const response = await fetch(ENQUIRY_ENDPOINT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          organisation: organisation.trim(),
          lab: labTitles(labs),
          message: productText,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setSend('sent');
    } catch {
      setFailure(`We could not send your enquiry. Please try again, or email ${LAB_DESK_EMAIL} or call ${LAB_DESK_PHONE}.`);
      setSend('failed');
    }
  };

  if (send === 'sent') {
    return (
      <div role="status" className="border-y border-[var(--border-hairline)] py-8">
        <div className="flex items-center gap-3">
          <CheckCircle2 className="h-6 w-6 flex-none text-[var(--ink-primary)]" aria-hidden="true" />
          <h3 className="text-xl font-semibold text-[var(--ink-primary)]">Enquiry received</h3>
        </div>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">
          Thank you, {name}. The Pune team will reply to <span className="font-mono text-[var(--ink-primary)]">{email}</span>.
          An enquiry is not a confirmed booking: your slot is confirmed after availability review and quotation acceptance.
        </p>
      </div>
    );
  }

  if (send === 'drafted') {
    return (
      <div role="status" className="border-y border-[var(--border-hairline)] py-8">
        <h3 className="text-xl font-semibold text-[var(--ink-primary)]">Your enquiry is ready to send</h3>
        <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-muted)]">
          We opened an email draft with your details. Press send in your email app to reach the Pune team. If nothing
          opened, <a href={mailtoHref} className="font-semibold text-[var(--accent-copper-ink)] underline underline-offset-2">open the draft again</a>,
          email <span className="font-mono text-[var(--ink-primary)]">{LAB_DESK_EMAIL}</span> or call {LAB_DESK_PHONE}.
          An enquiry is not a confirmed booking.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate>
      <div
        className="mb-3 flex items-center gap-3"
        role="progressbar"
        aria-label="Enquiry progress"
        aria-valuemin={1}
        aria-valuemax={STEPS.length}
        aria-valuenow={step + 1}
        aria-valuetext={`Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`}
      >
        {STEPS.map((label, i) => (
          <span
            key={label}
            aria-hidden="true"
            className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-[var(--brand-green)]' : 'bg-[var(--border-hairline)]'}`}
          />
        ))}
      </div>
      <ol className="m-0 flex list-none justify-between border-b border-[var(--border-hairline)] p-0 sm:justify-start sm:gap-6" aria-label="Enquiry steps">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? 'step' : undefined} className="relative flex-1 pb-3 sm:flex-none">
            <span className={`font-mono text-[11px] ${i === step ? 'font-semibold text-[var(--ink-primary)]' : i < step ? 'text-[var(--accent-copper-ink)]' : 'text-[var(--ink-muted)]'}`}>
              0{i + 1} · {label}
            </span>
            {i === step && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--brand-green)]" />}
          </li>
        ))}
      </ol>

      {(labs.length > 0 || message.trim()) && (
        <dl className="mt-5 grid grid-cols-12 gap-3 border-y border-[var(--border-hairline)] py-3">
          {labs.length > 0 && (
            <div className="col-span-12 sm:col-span-5">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">Selected labs</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">{labTitles(labs)}</dd>
            </div>
          )}
          {message.trim() && (
            <div className="col-span-12 sm:col-span-7">
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">Standard, product or objective</dt>
              <dd className="mt-1 line-clamp-2 text-sm text-[var(--ink-primary)]">{message.trim()}</dd>
            </div>
          )}
        </dl>
      )}

      {step === 0 && (
        <fieldset className="m-0 mt-8 border-0 p-0">
          <legend className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">Which labs do you need?</legend>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">Select all that apply.</p>
          <div className="mt-5 border-t border-[var(--border-hairline)]">
            {[...LAB_DOSSIERS.map((d) => ({ value: d.slug as string, title: d.lab, meta: d.floor })), { value: NOT_SURE, title: 'Not sure yet', meta: 'We will advise' }].map((option) => (
              <label key={option.value} className="flex min-h-[56px] cursor-pointer items-center gap-4 border-b border-[var(--border-hairline)] py-3 hover:bg-[var(--canvas-inset)] md:px-2">
                <input
                  type="checkbox"
                  name="lab"
                  value={option.value}
                  checked={option.value === NOT_SURE ? labs.length === 0 : labs.includes(option.value)}
                  onChange={() => toggleLab(option.value)}
                  className="h-4 w-4 accent-[var(--accent-copper-ink)]"
                />
                <span className="flex-1 text-base font-medium text-[var(--ink-primary)]">{option.title}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">{option.meta}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 1 && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">
            What are you testing?
          </h3>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">All optional. The more you tell us, the fewer follow-up questions before your quote.</p>
          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {([
              { key: 'standard', label: 'Target standard', type: 'text', placeholder: 'e.g. CISPR 25' },
              { key: 'size', label: 'Dimensions (mm)', type: 'text', placeholder: '300 × 200 × 80' },
              { key: 'weight', label: 'Weight (kg)', type: 'text', placeholder: 'e.g. 2' },
              { key: 'date', label: 'Preferred test date', type: 'date', placeholder: '' },
            ] as const).map((field) => (
              <div key={field.key}>
                <label htmlFor={`enquiry-${field.key}`} className={LABEL}>{field.label}</label>
                <input
                  id={`enquiry-${field.key}`}
                  name={field.key}
                  type={field.type}
                  maxLength={MAX_FIELD}
                  placeholder={field.placeholder}
                  value={specs[field.key]}
                  onChange={(e) => setSpecs((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className={`${FIELD} border-[var(--border-hairline)]`}
                />
              </div>
            ))}
          </div>
          <label htmlFor="enquiry-message" className={`${LABEL} mt-5`}>Anything else about the product or objective</label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={6}
            maxLength={MAX_MESSAGE}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="e.g. CISPR 25 radiated emissions on an ECU, 300 × 200 × 80 mm, 2 kg"
            className={`${FIELD} mt-4 border-[var(--border-hairline)]`}
          />
        </div>
      )}

      {step === 2 && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]">How do we reach you?</h3>
          <div className="mt-5 flex flex-wrap gap-5">
            <div className="w-full sm:w-[calc(50%-0.625rem)]">
              <label htmlFor="enquiry-name" className={LABEL}>Full name <span className="text-[var(--accent-copper-ink)]">*</span></label>
              <input id="enquiry-name" name="name" type="text" autoComplete="name" maxLength={MAX_FIELD} required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'enquiry-name-error' : undefined} value={name} onChange={(e) => setName(e.target.value)} className={`${FIELD} ${errors.name ? 'border-red-600' : 'border-[var(--border-hairline)]'}`} />
              {errors.name && <p id="enquiry-name-error" className="mt-1.5 text-sm text-red-700">{errors.name}</p>}
            </div>
            <div className="w-full sm:w-[calc(50%-0.625rem)]">
              <label htmlFor="enquiry-email" className={LABEL}>Official email <span className="text-[var(--accent-copper-ink)]">*</span></label>
              <input id="enquiry-email" name="email" type="email" autoComplete="email" maxLength={MAX_FIELD} required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'enquiry-email-error' : undefined} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className={`${FIELD} ${errors.email ? 'border-red-600' : 'border-[var(--border-hairline)]'}`} />
              {errors.email && <p id="enquiry-email-error" className="mt-1.5 text-sm text-red-700">{errors.email}</p>}
            </div>
            <div className="w-full sm:w-[calc(50%-0.625rem)]">
              <label htmlFor="enquiry-phone" className={LABEL}>Phone <span className="font-normal text-[var(--ink-muted)]">(optional)</span></label>
              <input id="enquiry-phone" name="tel" type="tel" autoComplete="tel" maxLength={MAX_FIELD} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 XXXXX XXXXX" className={`${FIELD} border-[var(--border-hairline)]`} />
            </div>
            <div className="w-full sm:w-[calc(50%-0.625rem)]">
              <label htmlFor="enquiry-org" className={LABEL}>Organisation <span className="font-normal text-[var(--ink-muted)]">(optional)</span></label>
              <input id="enquiry-org" name="organization" type="text" autoComplete="organization" maxLength={MAX_FIELD} value={organisation} onChange={(e) => setOrganisation(e.target.value)} className={`${FIELD} border-[var(--border-hairline)]`} />
            </div>
            {/* Honeypot: hidden from people, filled by bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>Website<input name="website" type="text" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label>
            </div>
          </div>

          <dl className="m-0 mt-8 border-t border-[var(--border-hairline)]">
            <div className="flex gap-6 border-b border-[var(--border-hairline)] py-3 text-sm">
              <dt className="w-24 flex-none font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">Labs</dt>
              <dd className="m-0 text-[var(--ink-primary)]">{labTitles(labs)}</dd>
            </div>
            <div className="flex gap-6 border-b border-[var(--border-hairline)] py-3 text-sm">
              <dt className="w-24 flex-none font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]">Product</dt>
              <dd className="m-0 min-w-0 break-words text-[var(--ink-primary)]">{productText || 'Not provided'}</dd>
            </div>
          </dl>
        </div>
      )}

      {send === 'failed' && (
        <div role="alert" className="mt-6 flex items-start gap-2 border border-red-600 bg-[var(--canvas)] px-4 py-3 text-sm text-[var(--ink-primary)]">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-none text-red-700" aria-hidden="true" />
          <span>
            {failure}{' '}
            <a href={mailtoHref} className="font-semibold text-[var(--accent-copper-ink)] underline underline-offset-2">Open an email draft</a>
          </span>
        </div>
      )}

      <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {step > 0 && (
          <button type="button" onClick={() => setStep(step - 1)} className={`${QUIET_BUTTON} w-full sm:w-auto`}>Back</button>
        )}
        {step < STEPS.length - 1 ? (
          <button key="continue" type="button" onClick={() => setStep(step + 1)} className="btn-primary w-full sm:w-auto">
            {step === 0 ? 'Continue to product details' : 'Continue to contact details'}
          </button>
        ) : (
          <button key="submit" type="submit" disabled={send === 'sending'} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {send === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
        )}
      </div>
    </form>
  );
}
