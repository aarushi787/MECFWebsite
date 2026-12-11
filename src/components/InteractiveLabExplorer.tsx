import { useState } from 'react';
import { LAB_ROOMS, LabRoom } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function InteractiveLabExplorer() {
  const [activeId, setActiveId] = useState<string>(LAB_ROOMS[0].id);
  const active: LabRoom = LAB_ROOMS.find((r) => r.id === activeId) ?? LAB_ROOMS[0];

  return (
    <section aria-label="Interactive floor plan of the Pimpri CFC" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <ul className="flex flex-wrap items-center gap-y-1 font-mono text-xs text-[#475569]">
          {['10m SAC', '40 GHz', '3.5T Shaker'].map((spec, idx) => (
            <li
              key={spec}
              className={idx > 0 ? 'ml-2.5 border-l border-[#E2E8F0] pl-2.5' : ''}
            >
              {spec}
            </li>
          ))}
        </ul>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] md:text-4xl">
          Explore the MIDC Bhosari CFC
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Stylized floor plan */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full border border-[#E2E8F0] bg-[#F8FAFC] p-3">
              {LAB_ROOMS.map((room) => {
                const isActive = room.id === activeId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onMouseEnter={() => setActiveId(room.id)}
                    onFocus={() => setActiveId(room.id)}
                    onClick={() => setActiveId(room.id)}
                    aria-pressed={isActive}
                    aria-label={`${room.title} — ${room.metric}`}
                    className={`absolute flex flex-col justify-between border p-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'border-[#B45309] bg-[#B45309]/10'
                        : 'border-[#E2E8F0] bg-white hover:border-[#B45309]/60'
                    }`}
                    style={{
                      left: `${room.xPct}%`,
                      top: `${room.yPct}%`,
                      width: `${room.wPct}%`,
                      height: `${room.hPct}%`,
                    }}
                  >
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider ${
                        isActive ? 'text-[#B45309]' : 'text-[#475569]'
                      }`}
                    >
                      {room.metric}
                    </span>
                    <span className="font-display text-xs font-semibold leading-tight text-[#0F172A] md:text-sm">
                      {room.title}
                    </span>

                    {/* Circuit trace glow on hover/active */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 transition-opacity"
                      style={{
                        opacity: isActive ? 1 : 0,
                        boxShadow: isActive ? 'inset 0 0 0 1px #B45309, 0 0 18px rgba(47,156,120,0.25)' : 'none',
                      }}
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs text-[#475569]">
              Hover or tap a room to inspect its testing capability.
            </p>
          </div>

          {/* Active room detail */}
          <div className="lg:col-span-5">
            <div className="aspect-[16/10] overflow-hidden border border-[#E2E8F0]">
              <ResilientImage
                src={active.image}
                alt={active.title}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-widest text-[#475569]">
              {active.metric}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">{active.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{active.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
