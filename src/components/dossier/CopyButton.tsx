import { useEffect, useState, type ReactNode } from 'react';

const FEEDBACK_MS = 2000;

interface CopyButtonProps {
  /** Built on click, so it can read the current address. */
  getText: () => string;
  label: string;
  doneMessage: string;
  className?: string;
  children: ReactNode;
}

/** Copies a line of text and says so for a moment. */
export function CopyButton({ getText, label, doneMessage, className = '', children }: CopyButtonProps) {
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(() => setMessage(''), FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [message]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setMessage(doneMessage);
    } catch {
      setMessage('Copy failed');
    }
  };

  return (
    <span className="relative inline-flex">
      <button type="button" onClick={copy} aria-label={label} className={`inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 ${className}`}>
        {children}
      </button>
      <span role="status" className="pointer-events-none absolute left-1/2 top-full z-10 -translate-x-1/2">
        {message && (
          <span className="block whitespace-nowrap rounded-[var(--mecf-blueprint-radius)] bg-[var(--mecf-blueprint-surface)] px-2 py-1 font-mono text-[11px] text-[var(--mecf-blueprint-ink)]">
            {message}
          </span>
        )}
      </span>
    </span>
  );
}

/** Full address of a lab on the Services page. */
export const labUrl = (slug: string): string => `${window.location.origin}/services#${slug}`;
