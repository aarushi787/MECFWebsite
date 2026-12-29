import { useEffect, useState } from 'react';
import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CopyButton } from '../dossier/CopyButton';

const ADDRESS = 'MCCIA Electronic Cluster Foundation, J/P-8, MIDC Bhosari, Telco Road, Ganesh Nagar, Pune 411026';
const LAB_DESK = '+91 99756 06686';
const OPEN_HOUR = 9;
const CLOSE_HOUR = 17;
const TILE =
  'w-full flex-col rounded-md border border-[var(--border-hairline)] bg-white px-4 py-4 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-green)]';

/** Whether it is Monday to Friday, 09:00 to 17:00 in India. Public holidays are not known. */
function isWithinHours(now: Date): boolean {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const value = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  const hour = Number(value('hour'));
  return !['Sat', 'Sun'].includes(value('weekday')) && hour >= OPEN_HOUR && hour < CLOSE_HOUR;
}

/** Office-hours status and one-tap copy and directions tiles, for teams arranging a sample drop-off. */
export function ContactUtilities({ directionsUrl }: { directionsUrl: string }) {
  const [isOpen, setIsOpen] = useState(() => isWithinHours(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => setIsOpen(isWithinHours(new Date())), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="mb-10">
      <p className="m-0 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[var(--border-hairline)] py-3 font-mono text-xs uppercase tracking-[0.12em] text-[var(--ink-muted)]">
        <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${isOpen ? 'bg-[var(--brand-green)]' : 'border border-[var(--ink-muted)]'}`} />
          {isOpen ? 'Within office hours' : 'Outside office hours'}
        </span>
        <span className="tabular-nums">Mon–Fri · 09:00–17:00 IST</span>
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 [&>span]:w-full">
        <CopyButton getText={() => ADDRESS} label="Copy address" doneMessage="Address copied" className={TILE}>
          <MapPin aria-hidden="true" className="h-4 w-4 text-[var(--accent-copper-ink)]" /> Copy address
        </CopyButton>
        <CopyButton getText={() => LAB_DESK} label={`Copy lab desk number ${LAB_DESK}`} doneMessage="Number copied" className={TILE}>
          <Phone aria-hidden="true" className="h-4 w-4 text-[var(--accent-copper-ink)]" /> Copy lab desk no.
        </CopyButton>
        <a href={directionsUrl} target="_blank" rel="noreferrer" className={`flex min-h-[44px] items-center justify-center gap-2 ${TILE}`}>
          <ExternalLink aria-hidden="true" className="h-4 w-4 text-[var(--accent-copper-ink)]" /> Directions ↗
        </a>
      </div>
    </div>
  );
}
