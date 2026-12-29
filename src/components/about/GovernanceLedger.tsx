import type { ReactNode } from 'react';
import { EXECUTIVE_BOARD, EXECUTIVE_COMMITTEE, OPERATIONS_TEAM, type BoardMember } from '../../data/konkData';
import { ResilientImage } from '../ResilientImage';
import { SectionHeading } from '../SectionHeading';
import { TeamCard } from './TeamCard';
import { Monogram } from './Monogram';

const GROUP_LABEL = 'font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-copper-ink)]';
/** President, Director General and Chairman lead the board, in data order. */
const LEAD_COUNT = 3;

const ON_COMMITTEE: ReadonlySet<string> = new Set(EXECUTIVE_COMMITTEE.map((m) => m.name));

/** Square portrait, or an initial tile of the same size when there is no photo. */
function Portrait({ member, isLead }: { member: BoardMember; isLead?: boolean }) {
  return (
    <li className="min-w-0">
      <div className="aspect-square w-full overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-white">
        {member.image ? (
          <ResilientImage src={member.image} alt="" className="h-full w-full object-cover object-top contrast-[1.05] grayscale" />
        ) : (
          <Monogram name={member.name} className="h-full w-full text-2xl" />
        )}
      </div>
      <h4 className={`m-0 mt-3 font-semibold leading-snug text-[var(--ink-primary)] ${isLead ? 'text-lg' : 'text-sm'}`}>{member.name}</h4>
      <p className="mt-1 text-sm text-[var(--accent-copper-ink)]">{member.role}</p>
      <p className="mt-0.5 text-sm leading-snug text-[var(--ink-muted)]">{member.organization}</p>
      {ON_COMMITTEE.has(member.name) && (
        <p className="m-0 mt-2 inline-block rounded-sm border border-[var(--brand-green)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent-copper-ink)]">
          Exec. Committee
        </p>
      )}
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

/** Governance & leadership: the contactable team first, then the board as portraits, with committee members tagged. */
export function GovernanceLedger() {
  return (
    <section id="governance" aria-labelledby="governance-heading" className="scroll-mt-24 bg-[var(--canvas)] section-y">
      <div className="page-container">
        <SectionHeading id="governance-heading" title="The people who govern and run MECF." />

        <Group label="Talk to our team">
          <ul className="m-0 mt-4 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {OPERATIONS_TEAM.map((m) => (
              <TeamCard key={m.name} member={m} />
            ))}
          </ul>
        </Group>

        <Group label="Executive board">
          <ul className="mx-auto mb-0 mt-4 grid max-w-4xl list-none grid-cols-3 gap-x-3 gap-y-8 p-0 sm:gap-x-6">
            {EXECUTIVE_BOARD.slice(0, LEAD_COUNT).map((m) => (
              <Portrait key={m.name} member={m} isLead />
            ))}
          </ul>
          <ul className="mx-auto mb-0 mt-10 grid max-w-4xl list-none grid-cols-3 gap-x-3 gap-y-8 border-t border-[var(--border-hairline)] p-0 pt-10 sm:gap-x-6">
            {EXECUTIVE_BOARD.slice(LEAD_COUNT).map((m) => (
              <Portrait key={m.name} member={m} />
            ))}
          </ul>
        </Group>

      </div>
    </section>
  );
}
