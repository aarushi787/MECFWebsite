import { useEffect, useState } from 'react';

interface Waypoint {
  id: string;
  index: string;
  label: string;
}

const WAYPOINTS: Waypoint[] = [
  { id: 'top', index: '01', label: 'ENTRANCE' },
  { id: 'home-intro', index: '02', label: 'FACILITY' },
  { id: 'section-chambers', index: '03', label: 'CHAMBERS' },
  { id: 'section-sectors', index: '04', label: 'SECTORS' },
  { id: 'section-specs', index: '05', label: 'SPECS' },
];

export function ScrollInstrumentRail() {
  const [activeId, setActiveId] = useState<string>('top');

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 320) {
        setActiveId('top');
        return;
      }

      const midpoint = window.innerHeight * 0.45;
      let current = 'top';
      for (const wp of WAYPOINTS) {
        if (wp.id === 'top') continue;
        const el = document.getElementById(wp.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midpoint) {
          current = wp.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Page section indicator"
      className="hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5 rounded-full border border-[#D9DFDA] bg-white/90 px-2.5 py-3 shadow-xs backdrop-blur-sm select-none"
    >
      {WAYPOINTS.map((wp) => {
        const isActive = activeId === wp.id;
        return (
          <button
            key={wp.id}
            type="button"
            onClick={() => scrollTo(wp.id)}
            className="group flex items-center gap-2.5 cursor-pointer focus-visible:outline-none"
          >
            <span
              className={`font-mono text-[10px] tracking-wider transition-all duration-200 ${
                isActive
                  ? 'text-[#263241] font-semibold opacity-100'
                  : 'text-[#667085] opacity-0 group-hover:opacity-100'
              }`}
            >
              {wp.index} {wp.label}
            </span>
            <span
              className={`block h-2 w-2 rounded-full border transition-all duration-200 ${
                isActive
                  ? 'border-[#9B5539] bg-[#9B5539] scale-125'
                  : 'border-[#667085]/50 bg-white group-hover:border-[#9B5539]'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
