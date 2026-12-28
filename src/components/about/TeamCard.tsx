import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import type { TeamContact } from '../../data/konkData';
import { HOVER_LIFT } from '../../motion/tokens';
import { ResilientImage } from '../ResilientImage';

const ACTION =
  'inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--brand-green)] hover:text-[var(--brand-green)]';

/** Member card for someone who can be contacted directly: photo (or initial), role and connect actions. */
export function TeamCard({ member }: { member: TeamContact }) {
  return (
    <motion.li whileHover={HOVER_LIFT} className="flex flex-col rounded-md border border-[var(--border-hairline)] bg-white p-6">
      {member.image ? (
        <ResilientImage src={member.image} alt="" className="h-20 w-20 rounded-full object-cover" />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-20 w-20 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--canvas)] text-2xl font-semibold text-[var(--ink-primary)]"
        >
          {member.name.charAt(0)}
        </span>
      )}
      <h4 className="m-0 mt-5 text-lg font-semibold leading-snug text-[var(--ink-primary)]">{member.name}</h4>
      <p className="mt-1 text-sm text-[var(--accent-copper-ink)]">{member.role}</p>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-muted)]">{member.department}</p>
      <div className="mt-5 flex gap-3">
        <a href={`mailto:${member.email}`} aria-label={`Email ${member.name} at ${member.email}`} className={ACTION}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email
        </a>
        <a href={`tel:${member.phone.replace(/[^0-9+]/g, '')}`} aria-label={`Call ${member.name} on ${member.phone}`} className={ACTION}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
      </div>
    </motion.li>
  );
}
