import {
  CheckSquare,
  Clock,
  Droplets,
  IdCard,
  Shirt,
} from 'lucide-react';
import {
  EVALUATION_PILLARS,
  READINESS_CHECKLIST,
} from '../data/kstbcaData';

const READINESS_ICONS = {
  attire: Shirt,
  'id-proof': IdCard,
  hydration: Droplets,
  discipline: Clock,
} as const;

export function TrialFormatSection() {
  return (
    <section
      id="how-it-works"
      className="bg-[#171311] px-4 py-16 text-[#FFF8E8] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/25 bg-[#EAB308]/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
              <span>WHAT TO EXPECT</span>
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-5xl">
              HOW <span className="text-[#DD1110]">TENNIS BALL</span> TRIALS
              <br />
              EVALUATE PLAYERS.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#B8AEA0]">
            T10 Tennis Ball Cricket demands quick impact, tactical awareness,
            and athletic sharpness. Here is what selectors look for on the
            ground.
          </p>
        </div>

        {/* 4 Evaluation Pillars */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EVALUATION_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="group rounded-2xl border border-[#FFF8E8]/10 bg-[#201A17] p-6 transition-all hover:border-[#DD1110]/45 hover:bg-[#251E1B]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-extrabold text-[#DD1110]">
                  {pillar.number}
                </span>
                <span className="text-right text-[9px] font-bold tracking-[0.14em] text-[#EAB308] uppercase">
                  {pillar.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl leading-tight font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                {pillar.title}
              </h3>

              <p className="mt-2.5 text-xs leading-relaxed text-[#B8AEA0]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Player Readiness Checklist */}
        <div className="mt-8 rounded-2xl border border-[#FFF8E8]/10 bg-[#1D1815] p-5 sm:p-6">
          <div className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-wider text-[#FFF8E8] uppercase">
            <CheckSquare className="h-4 w-4 text-[#EAB308]" />
            <span>PLAYER READINESS CHECKLIST</span>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {READINESS_CHECKLIST.map((item) => {
              const Icon =
                READINESS_ICONS[item.id as keyof typeof READINESS_ICONS] ??
                CheckSquare;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#FFF8E8]/8 bg-[#161210] p-4"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 shrink-0 text-[#EAB308]" />
                    <h4 className="font-display text-sm font-extrabold tracking-wider text-[#FFF8E8] uppercase">
                      {item.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9E9488]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
