import { ArrowDown, ArrowUpRight, Award, MapPin, ShieldCheck } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

interface HeroSectionProps {
  onRegisterClick: () => void;
}

export function HeroSection({ onRegisterClick }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#171311] px-3 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-16"
    >
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-[#FFF8E8]/10 bg-[#1B1613] shadow-[0_24px_80px_rgba(0,0,0,0.6)]">
        {/* Background Team Photo + Atmospheric Overlay */}
        <div className="pointer-events-none absolute inset-0">
          <img
            src="/images/karnataka-trophy-team.jpg"
            alt="Karnataka State Tennis Ball Cricket Team"
            className="h-full w-full object-cover object-center opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14100E] via-[#171311]/85 to-[#171311]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#14100E] via-transparent to-[#14100E]/40" />
        </div>

        <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14">
          {/* Top Badges Row */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FFF8E8]/15 bg-[#171311]/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#DD1110]" />
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#FFF8E8]/90 uppercase">
                KARNATAKA STATE TENNIS BALL CRICKET ASSOCIATION
              </span>
            </div>

            <div className="inline-flex items-center rounded-full border border-[#EAB308]/25 bg-[#171311]/75 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#EAB308] uppercase">
                FEDERATION CUP · 26–29 DEC 2026 · BENGALURU
              </span>
            </div>
          </div>

          {/* Headline & Primary Copy */}
          <div className="mt-8 max-w-2xl sm:mt-10">
            <h1 className="font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-6xl lg:text-[74px]">
              REPRESENT{' '}
              <span className="text-[#DD1110] italic">KARNATAKA</span> IN
              <br />
              TENNIS BALL CRICKET.
            </h1>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#FFF8E8]/80 sm:text-base">
              Showcase your skills in the official KSTBCA selection trials. Earn
              your place in city and state Tennis Ball Cricket squads.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { location: 'hero_primary' });
                  onRegisterClick();
                }}
                className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#FFF8E8] py-2 pr-2 pl-6 font-display text-sm font-extrabold tracking-[0.1em] text-[#171311] uppercase shadow-lg transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                <span>REGISTER FOR TRIALS</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DD1110] text-white">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </button>

              <a
                href="#how-it-works"
                onClick={() =>
                  trackEvent('cta_click', { location: 'hero_how_it_works' })
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#FFF8E8]/20 bg-[#171311]/60 px-5 py-3 font-display text-xs font-bold tracking-[0.12em] text-[#FFF8E8] uppercase backdrop-blur-sm transition-colors hover:border-[#FFF8E8]/40 hover:bg-[#FFF8E8]/10"
              >
                <span>HOW TRIALS WORK</span>
                <ArrowDown className="h-3.5 w-3.5 text-[#EAB308]" />
              </a>
            </div>
          </div>

          {/* Bottom Strip: Eligibility + Stat Cards */}
          <div className="mt-10 flex flex-col justify-between gap-6 border-t border-[#FFF8E8]/12 pt-6 lg:mt-14 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-xs leading-relaxed text-[#FFF8E8]/75 sm:text-sm">
                Open to Men&apos;s Senior, U-17 Boys, and U-17 Girls Tennis Ball
                Cricketers across all districts of Karnataka.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF8E8]/15 bg-[#171311]/70 px-3 py-1.5 text-[11px] font-medium text-[#FFF8E8]/85">
                  <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                  Bengaluru &amp; District Trials
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF8E8]/15 bg-[#171311]/70 px-3 py-1.5 text-[11px] font-medium text-[#FFF8E8]/85">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#EAB308]" />
                  Karnataka State Tennis Ball Squads
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFF8E8]/15 bg-[#171311]/70 px-3 py-1.5 text-[11px] font-medium text-[#FFF8E8]/85">
                  <Award className="h-3.5 w-3.5 text-[#EAB308]" />
                  National T10 Pathway
                </span>
              </div>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-3 sm:w-auto">
              <div className="min-w-[148px] rounded-2xl border border-[#FFF8E8]/15 bg-[#181311]/90 p-4 backdrop-blur-md">
                <div className="text-[10px] font-bold tracking-[0.14em] text-[#FFF8E8]/60 uppercase">
                  MATCH FORMAT
                </div>
                <div className="mt-1 font-display text-3xl leading-none font-extrabold text-[#EAB308]">
                  T10
                </div>
                <div className="mt-1.5 text-[11px] text-[#FFF8E8]/70">
                  Official Tennis Ball Cricket
                </div>
              </div>

              <div className="min-w-[148px] rounded-2xl bg-[#FFF8E8] p-4 text-[#171311] shadow-lg">
                <div className="text-[10px] font-bold tracking-[0.14em] text-[#DD1110] uppercase">
                  TRIAL CATEGORIES
                </div>
                <div className="mt-1 font-display text-3xl leading-none font-extrabold text-[#171311]">
                  03
                </div>
                <div className="mt-1.5 text-[11px] font-medium text-[#5A5147]">
                  Men&apos;s Senior · U-17 Boys &amp; Girls
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
