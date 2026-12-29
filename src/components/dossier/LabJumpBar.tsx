import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LAB_DOSSIERS } from '../../data/labDossiers';
import { jumpWhenReady } from '../../engine/scroll';
import { LAYOUT } from '../../motion/tokens';

/** A lab counts as current while its section crosses the band just above the middle of the screen. */
const SPY_MARGIN = '-40% 0px -55% 0px';

function useActiveSection(): string {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: SPY_MARGIN },
    );
    LAB_DOSSIERS.forEach((dossier) => {
      const section = document.getElementById(dossier.sectionId);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return activeId;
}

/** Sticky in-page navigation for the four labs; the underline slides to the lab on screen. */
export function LabJumpBar() {
  const activeId = useActiveSection();

  return (
    <nav
      aria-label="Jump to a laboratory"
      className="sticky top-[64px] z-40 -mt-8 sm:top-[82px]"
    >
      <div className="page-container">
        <ul className="m-0 flex list-none gap-x-8 overflow-x-auto rounded-lg border border-[var(--border-hairline)] bg-white px-4 py-0 [box-shadow:var(--shadow-layered)] [scrollbar-width:none] sm:px-6 lg:justify-between [&::-webkit-scrollbar]:hidden">
          {LAB_DOSSIERS.map((dossier) => {
            const isActive = activeId === dossier.sectionId;
            return (
              <li key={dossier.slug} className="flex-none">
                <button
                  type="button"
                  onClick={() => jumpWhenReady(dossier.sectionId)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative cursor-pointer whitespace-nowrap py-5 font-mono text-xs uppercase tracking-[0.12em] transition-colors hover:text-[var(--ink-primary)] ${
                    isActive ? 'text-[var(--ink-primary)]' : 'text-[var(--ink-muted)]'
                  }`}
                >
                  <span className="text-[var(--accent-copper-ink)]">{dossier.n}</span> {dossier.lab}
                  {isActive && (
                    <motion.span
                      layoutId="lab-jump-underline"
                      aria-hidden="true"
                      transition={LAYOUT}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--accent-copper)]"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
