import { INSTITUTIONAL_PROMOTERS } from '../data/konkData';
import { ResilientImage } from './ResilientImage';

export function PromotedSupportedBy() {
  return (
    <section aria-label="Promoted and supported by" className="w-full border-b border-[#DCE3EC] bg-white py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-7 flex items-center gap-4">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E3A63] whitespace-nowrap">
            Promoted &amp; Supported By
          </span>
          <div className="h-px flex-1 bg-[#DCE3EC]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {INSTITUTIONAL_PROMOTERS.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE3EC] bg-white px-6 py-6 text-center transition-all hover:bg-[#F7F9FC] hover:shadow-sm"
            >
              <span
                className="absolute inset-x-0 top-0 h-0.5 scale-x-0 bg-[#1E3A63] transition-transform duration-200 group-hover:scale-x-100"
                aria-hidden="true"
              />
              <div className="mx-auto flex h-14 w-36 items-center justify-center">
                <ResilientImage
                  src={item.logo}
                  alt={item.name}
                  className="h-12 w-auto max-w-[9rem] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackTitle={item.name}
                />
              </div>

              <div className="my-4 h-px w-full bg-[#DCE3EC]/80" aria-hidden="true" />

              <div>
                <h3 className="flex min-h-[2.75rem] items-center justify-center text-sm font-semibold leading-snug text-[#132642]">
                  {item.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PromotedSupportedBy;
