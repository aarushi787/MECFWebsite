import type { ReactNode } from 'react';
import { EXECUTIVE_BOARD, EXECUTIVE_COMMITTEE, OPERATIONS_TEAM, type BoardMember } from '../../data/konkData';
import { ResilientImage } from '../ResilientImage';
import { SectionHeading } from '../SectionHeading';
import { TeamCard } from './TeamCard';

const GROUP_LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]';
/** President, Director General and Chairman lead the board, in data order. */
const LEAD_COUNT = 3;

/** First letter of a name, ignoring honorifics ("Shri D. G. Karandikar" -> "D"). */
function monogramOf(name: string): string {
  return name.replace(/^(Shri|Ms\.|Mr\.|Dr\.)\s+/, '').charAt(0).toUpperCase();
}

/** Square portrait, or an initial tile of the same size when there is no photo. */
function Portrait({ member, isLead }: { member: BoardMember; isLead?: boolean }) {
  return (
    <li className="min-w-0">
      <div className="aspect-square w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-white">
        {member.image ? (
          <ResilientImage src={member.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <span aria-hidden="true" className="flex h-full w-full items-center justify-center text-4xl font-semibold text-[var(--ink-faint)]">
            {monogramOf(member.name)}
          </span>
        )}
      </div>
      <h4 className={`m-0 mt-3 font-semibold leading-snug text-[var(--ink-primary)] ${isLead ? 'text-lg' : 'text-sm'}`}>{member.name}</h4>
      <p className="mt-1 text-sm text-[var(--accent-copper-ink)]">{member.role}</p>
      <p className="mt-0.5 text-sm leading-snug text-[var(--ink-muted)]">{member.organization}</p>
    </li>
  );
}

function Group({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="mt-14 first-of-type:mt-12">
      <h3 className={GROUP_LABEL}>{label}</h3>
      {children}
    </div>
  );
}

/** Governance & leadership: the contactable team first, then the board as portraits, then the committee. */
export function GovernanceLedger() {
  return (
    <section id="governance" aria-labelledby="governance-heading" className="scroll-mt-24 bg-[var(--canvas)] section-y">
      <div className="page-container">
        <SectionHeading id="governance-heading" eyebrow="Governance & leadership" title="The people who govern and run MECF." />

        <Group label="Talk to our team">
          <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATIONS_TEAM.map((m) => (
              <TeamCard key={m.name} member={m} />
            ))}
          </ul>
        </Group>

        <Group label="Executive Board">
          <ul className="m-0 mt-4 grid max-w-4xl list-none grid-cols-2 gap-x-6 gap-y-8 p-0 sm:grid-cols-3">
            {EXECUTIVE_BOARD.slice(0, LEAD_COUNT).map((m) => (
              <Portrait key={m.name} member={m} isLead />
            ))}
          </ul>
          <ul className="m-0 mt-10 grid list-none grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--border-hairline)] p-0 pt-10 sm:grid-cols-3 lg:grid-cols-6">
            {EXECUTIVE_BOARD.slice(LEAD_COUNT).map((m) => (
              <Portrait key={m.name} member={m} />
            ))}
          </ul>
        </Group>

        <Group label="Executive Committee">
          <ul className="m-0 mt-4 list-none border-t border-[var(--border-hairline)] p-0">
            {EXECUTIVE_COMMITTEE.map((m) => (
              <li key={m.sr} className="border-b border-[var(--border-hairline)] py-4 md:flex md:items-baseline md:gap-8">
                <h4 className="m-0 text-base font-semibold leading-snug text-[var(--ink-primary)] md:w-5/12">{m.name}</h4>
                <p className="mt-0.5 text-sm text-[var(--accent-copper-ink)] md:mt-0 md:w-3/12">{m.role}</p>
                <p className="mt-0.5 text-sm leading-snug text-[var(--ink-muted)] md:mt-0 md:flex-1">{m.organization}</p>
              </li>
            ))}
          </ul>
        </Group>
      </div>
    </section>
  );
}
