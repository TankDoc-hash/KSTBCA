import { ChevronRight, MapPin } from 'lucide-react';
import { DIVISIONS, type SelectionCategory } from '../data/kstbcaData';
import { trackEvent } from '../utils/analytics';

interface DivisionsAndHeritageSectionProps {
  onApplyDivision: (category: SelectionCategory) => void;
}

export function DivisionsAndHeritageSection({
  onApplyDivision,
}: DivisionsAndHeritageSectionProps) {
  return (
    <section
      id="divisions"
      className="bg-[#FAF4E6] px-4 py-16 text-[#171311] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Divisions Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center rounded-full border border-[#171311]/15 bg-white/80 px-4 py-1 text-[10px] font-bold tracking-[0.16em] text-[#5A5147] uppercase shadow-xs">
            WHO CAN REGISTER · 3 OFFICIAL DIVISIONS
          </div>

          <h2 className="mt-4 font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-[#171311] uppercase sm:text-5xl lg:text-6xl">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <span>BUILT FOR</span>
              <span className="inline-block h-8 w-14 overflow-hidden rounded-full border-2 border-[#171311]/15 align-middle shadow-sm sm:h-10 sm:w-20">
                <img
                  src="/images/mens-senior.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
              <span>TENNIS BALL CRICKETERS</span>
              <span className="inline-block h-8 w-14 overflow-hidden rounded-full border-2 border-[#171311]/15 align-middle shadow-sm sm:h-10 sm:w-20">
                <img
                  src="/images/u17-girls.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
            </span>
            <span className="mt-1 block">
              ACROSS <span className="text-[#DD1110]">KARNATAKA.</span>
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#5A5147] sm:text-base">
            Three official competition categories giving Men&apos;s Senior, U-17
            Boys, and U-17 Girls Tennis Ball Cricketers from every district of
            Karnataka a structured stage to prove their game.
          </p>
        </div>

        {/* 3 Division Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {DIVISIONS.map((division) => (
            <article
              key={division.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1D1815]">
                <img
                  src={division.image}
                  alt={`${division.title} Tennis Ball Cricket`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
                <span className="absolute top-3 left-3 rounded-full bg-[#171311]/85 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-[#EAB308] uppercase backdrop-blur-sm">
                  {division.badge}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-extrabold tracking-wide text-[#171311] uppercase">
                  {division.title}
                </h3>

                <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#5A5147]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#DD1110]" />
                  <span>{division.venue}</span>
                </div>

                <p className="mt-3 flex-1 text-xs leading-relaxed text-[#5A5147] sm:text-sm">
                  {division.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent('division_apply_click', {
                      division: division.id,
                    });
                    onApplyDivision(division.id);
                  }}
                  className="mt-5 inline-flex cursor-pointer items-center gap-1 font-display text-xs font-extrabold tracking-[0.12em] text-[#DD1110] uppercase transition-colors hover:text-[#171311]"
                >
                  <span>{division.ctaLabel}</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
