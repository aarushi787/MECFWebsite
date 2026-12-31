import type { MouseEvent, ReactNode } from 'react';
import { hrefFor, navigate } from '../router';

interface SpaLinkProps {
  /** A router target: page id, optional query/anchor, or an absolute path ('/standards/cispr-25'). */
  to: string;
  className?: string;
  tabIndex?: number;
  'aria-current'?: 'step';
  children: ReactNode;
}

/** A real anchor that navigates in-app, so middle-click, copy-link and new-tab still work. */
export function SpaLink({ to, className, tabIndex, children, 'aria-current': ariaCurrent }: SpaLinkProps) {
  const href = hrefFor(to);
  if (!href) return <span className={className}>{children}</span>;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const isPlainClick = event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
    if (event.defaultPrevented || !isPlainClick) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={href} onClick={onClick} className={className} tabIndex={tabIndex} aria-current={ariaCurrent}>
      {children}
    </a>
  );
}
