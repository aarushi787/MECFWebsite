import type { ReactNode } from 'react';
import { Mail, Phone } from 'lucide-react';
import { EXECUTIVE_BOARD, EXECUTIVE_COMMITTEE, OPERATIONS_TEAM } from '../../data/konkData';

const EYEBROW = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-muted)]';
const GROUP_LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]';

/** First letter of a name, ignoring honorifics ("Shri D. G. Karandikar" -> "D"). */
function monogramOf(name: string): string {
  return name.replace(/^(Shri|Ms\.|Mr\.|Dr\.)\s+/, '').charAt(0).toUpperCase();
}

function Monogram({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--canvas)] text-base font-semibold text-[var(--ink-primary)]"
    >
      {monogramOf(name)}
    </span>
  );
}

interface LedgerRowProps {
  index: number;
  name: string;
  role: string;
  detail: string;
  contact?: { email: string; phone: string };
}

function LedgerRow({ index, name, role, detail, contact }: LedgerRowProps) {
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b border-[var(--border-hairline)] py-5">
      <span className="w-6 flex-none font-mono text-xs text-[var(--ink-muted)] tabular-nums">{String(index).padStart(2, '0')}</span>
      <Monogram name={name} />
      <div className="min-w-0 flex-1 md:flex md:items-baseline md:gap-8">
        <h4 className="text-base font-semibold leading-snug text-[var(--ink-primary)] md:w-5/12">{name}</h4>
        <p className="mt-0.5 text-sm text-[var(--accent-copper-ink)] md:mt-0 md:w-3/12">{role}</p>
        <p className="mt-0.5 text-sm leading-snug text-[var(--ink-muted)] md:mt-0 md:flex-1">{detail}</p>
      </div>
      {contact && (
        <div className="flex flex-none items-center gap-4 text-sm">
          <a href={`mailto:${contact.email}`} aria-label={`Email ${name}`} className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)] hover:underline">
            <Mail className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span className="hidden lg:inline">{contact.email}</span>
          </a>
          <a href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`} aria-label={`Call ${name}`} className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-[var(--ink-primary)] hover:underline">
            <Phone className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
            <span className="hidden lg:inline">{contact.phone}</span>
          </a>
        </div>
      )}
    </li>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-14 first:mt-12">
      <h3 className={GROUP_LABEL}>{label}</h3>
      <ul className="m-0 mt-4 list-none border-t border-[var(--border-hairline)] p-0">{children}</ul>
    </div>
  );
}

/** Governance & leadership as one hairline ledger: board, executive committee and operations team. */
export function GovernanceLedger() {
  return (
    <section id="governance" aria-labelledby="governance-heading" className="scroll-mt-24 bg-[var(--canvas)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className={EYEBROW}>Governance &amp; leadership</p>
        <h2 id="governance-heading" className="mt-3 max-w-3xl font-sans text-3xl font-semibold tracking-[-0.025em] text-[var(--ink-primary)] text-balance md:text-4xl">
          The people who govern and run MECF.
        </h2>

        <Group label="Executive Board">
          {EXECUTIVE_BOARD.map((m, i) => (
            <LedgerRow key={m.name} index={i + 1} name={m.name} role={m.role} detail={m.organization} />
          ))}
        </Group>
        <Group label="Executive Committee">
          {EXECUTIVE_COMMITTEE.map((m) => (
            <LedgerRow key={m.sr} index={m.sr} name={m.name} role={m.role} detail={m.organization} />
          ))}
        </Group>
        <Group label="Operations & technical team">
          {OPERATIONS_TEAM.map((m, i) => (
            <LedgerRow
              key={m.name}
              index={i + 1}
              name={m.name}
              role={m.role}
              detail={m.department}
              contact={{ email: m.email, phone: m.phone }}
            />
          ))}
        </Group>
      </div>
    </section>
  );
}
