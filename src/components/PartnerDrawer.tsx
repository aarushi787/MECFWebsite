import { useEffect, useRef } from 'react';
import { X, Check, ShieldCheck } from 'lucide-react';
import { DetailedPartner } from '../data/konkData';

interface PartnerDrawerProps {
  partner: DetailedPartner | null;
  onClose: () => void;
  onEnquire: (note: string) => void;
}

export function PartnerDrawer({ partner, onClose, onEnquire }: PartnerDrawerProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const open = partner !== null;

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-[400] ${open ? '' : 'pointer-events-none'}`}
    >
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[var(--mecf-obsidian)]/60 transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={partner ? `${partner.name} — full scope` : 'Partner detail'}
        className={`absolute right-0 top-0 h-full w-full max-w-lg bg-white shadow-2xl transition-transform duration-300 ease-out overflow-y-auto motion-reduce:transition-none ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {partner && (
          <div className="p-7 sm:p-9">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] text-[var(--mecf-muted)]">{partner.badge}</span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[var(--mecf-ink)] leading-snug">
                  {partner.name}
                </h3>
                <p className="mt-1 text-xs font-mono text-[var(--mecf-muted)]">{partner.role}</p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close partner detail"
                className="shrink-0 rounded-full border border-[var(--mecf-border)] p-2 text-[var(--mecf-ink)] hover:border-[var(--mecf-emerald)] hover:text-[var(--mecf-emerald)] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-6 text-sm text-[var(--mecf-chamber-muted)] leading-relaxed">
              {partner.description}
            </p>

            <div className="mt-8">
              <h4 className="text-xs font-mono text-[var(--mecf-ink)] font-semibold mb-3">
                Facilities &amp; testing scope operated at MECF
              </h4>
              <ul className="space-y-2.5">
                {partner.scope.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--mecf-ink)]">
                    <Check className="h-4 w-4 text-[var(--mecf-cyan)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <h4 className="text-xs font-mono text-[var(--mecf-ink)] font-semibold mb-3">
                Key accreditations &amp; capabilities
              </h4>
              <ul className="space-y-2.5">
                {partner.capabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--mecf-chamber-muted)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--mecf-muted)] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-9 pt-5 border-t border-[var(--mecf-border)]">
              <button
                type="button"
                onClick={() => onEnquire(`Enquiry regarding services by ${partner.name}`)}
                className="w-full rounded-lg border border-[var(--mecf-emerald)] bg-[var(--mecf-emerald)] px-6 py-3 text-xs font-semibold text-white hover:bg-[var(--mecf-emerald-dark)] transition-colors cursor-pointer"
              >
                Request consultation with {partner.name}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
