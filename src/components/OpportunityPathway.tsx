import { ArrowRight, Info } from 'lucide-react';
import { PATHWAY_STAGES } from '../data/kstbcaData';

export function OpportunityPathway() {
  return (
    <section
      id="pathway"
      className="bg-[#171311] px-4 py-16 text-[#FFF8E8] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/25 bg-[#EAB308]/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" />
            <span>THE OPPORTUNITY</span>
          </div>

          <h2 className="mt-4 font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-5xl">
            ONE OPPORTUNITY.{' '}
            <span className="text-[#DD1110]">A BIGGER STAGE.</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#B8AEA0]">
            Every stage is earned on the ground. See the competitive pathway
            aspiring Tennis Ball Cricketers can work towards through KSTBCA
            selection trials.
          </p>
        </div>

        {/* 4 Stage Cards */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PATHWAY_STAGES.map((stage) => (
            <div
              key={stage.level}
              className="flex flex-col rounded-2xl border border-[#FFF8E8]/10 bg-[#201A17] p-6 transition-all hover:border-[#DD1110]/45"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#DD1110] px-2.5 py-0.5 font-display text-[11px] font-extrabold tracking-[0.12em] text-white uppercase">
                  {stage.level}
                </span>
                <span className="text-[9px] font-bold tracking-[0.14em] text-[#EAB308] uppercase">
                  {stage.tag}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl leading-tight font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                {stage.title}
              </h3>

              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[#B8AEA0]">
                {stage.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#FFF8E8]/10 pt-3.5 text-[10px] font-bold tracking-[0.14em] uppercase">
                <span className="text-[#EAB308]">{stage.stageLabel}</span>
                {stage.isFinal ? (
                  <span className="text-[#DD1110]">{stage.footerLabel}</span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[#FFF8E8]/60">
                    {stage.footerLabel}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Bar */}
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#FFF8E8]/10 bg-[#1D1815] px-5 py-3.5 text-xs leading-relaxed text-[#B8AEA0] sm:items-center">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#EAB308] sm:mt-0" />
          <p>
            Participation in trials provides an opportunity to compete and be
            evaluated; registration or selection at one stage does not
            automatically guarantee progression to the next level.
          </p>
        </div>
      </div>
    </section>
  );
}
