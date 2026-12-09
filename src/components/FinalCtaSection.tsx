import { ArrowUpRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface FinalCtaSectionProps {
  onRegisterClick: () => void;
}

export function FinalCtaSection({ onRegisterClick }: FinalCtaSectionProps) {
  return (
    <section className="bg-[#171311] px-4 py-16 text-[#FFF8E8] sm:px-6 lg:py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#FFF8E8]/10 bg-gradient-to-br from-[#231B18] via-[#1B1513] to-[#2F1110] px-6 py-14 text-center shadow-2xl sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#DD1110]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#EAB308]/10 blur-3xl" />

        <div className="relative z-10">
          <div className="inline-flex items-center rounded-full border border-[#EAB308]/30 bg-[#171311]/70 px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
            STEP ONTO THE FIELD
          </div>

          <h2 className="mx-auto mt-5 max-w-2xl font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-6xl">
            THE NEXT BIG NAME{' '}
            <span className="text-[#DD1110]">COULD BE YOU.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#FFF8E8]/75 sm:text-base">
            Your Tennis Ball Cricket talent deserves a real stage. Take the
            first step towards representing your city and Karnataka.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={() => {
                trackEvent('cta_click', { location: 'final_cta' });
                onRegisterClick();
              }}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#FFF8E8] py-2 pr-2 pl-6 font-display text-sm font-extrabold tracking-[0.12em] text-[#171311] uppercase shadow-xl transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <span>REGISTER FOR TRIALS</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DD1110] text-white">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
