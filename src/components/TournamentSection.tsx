import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Radio,
  Trophy,
  Tv,
} from 'lucide-react';
import { TOURNAMENT_INFO } from '../data/kstbcaData';
import { trackEvent } from '../utils/analytics';

interface TournamentSectionProps {
  onRegisterClick: () => void;
}

export function TournamentSection({ onRegisterClick }: TournamentSectionProps) {
  return (
    <section
      id="tournament"
      className="relative overflow-hidden bg-[#171311] px-4 py-16 text-[#FFF8E8] sm:px-6 lg:py-24"
    >
      {/* Subtle Crimson Accent Glow */}
      <div className="pointer-events-none absolute top-0 right-0 h-96 w-96 rounded-full bg-[#DD1110]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
              <Trophy className="h-3.5 w-3.5" />
              <span>{TOURNAMENT_INFO.eyebrow}</span>
            </div>

            <h2 className="mt-4 font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-5xl lg:text-[54px]">
              {TOURNAMENT_INFO.title}
              <span className="mt-1 block text-[#DD1110]">
                T10 FEDERATION CUP 2026
              </span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#B8AEA0] sm:text-base">
              {TOURNAMENT_INFO.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 rounded-2xl border border-[#FFF8E8]/12 bg-[#201A17] px-5 py-4 lg:items-end lg:text-right">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.14em] text-[#EAB308] uppercase">
              <CalendarDays className="h-4 w-4" />
              <span>{TOURNAMENT_INFO.dates}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 text-xs text-[#FFF8E8]/80">
              <MapPin className="h-3.5 w-3.5 text-[#DD1110]" />
              <span>{TOURNAMENT_INFO.city}</span>
            </div>
            <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-[#FF5722]/15 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-[#FF7A45] uppercase">
              <Radio className="h-3 w-3 animate-pulse" />
              <span>OFFICIAL STREAMING PARTNER: FANCODE</span>
            </div>
          </div>
        </div>

        {/* 4 Tournament Scale Stat Cards */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TOURNAMENT_INFO.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#FFF8E8]/10 bg-[#201A17] p-5 sm:p-6"
            >
              <div className="h-[3px] w-8 rounded-full bg-[#DD1110]" />
              <div className="mt-3 font-display text-4xl leading-none font-extrabold text-[#FFF8E8] sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Official Venues + FanCode Broadcast Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Venues */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {TOURNAMENT_INFO.venues.map((venue) => (
              <div
                key={venue.venueName}
                className="flex flex-col justify-between rounded-2xl border border-[#FFF8E8]/10 bg-[#1E1916] p-6"
              >
                <div>
                  <span className="inline-block rounded-md bg-[#DD1110] px-2.5 py-0.5 font-display text-[11px] font-extrabold tracking-[0.12em] text-white uppercase">
                    {venue.division}
                  </span>
                  <h3 className="mt-3.5 font-display text-2xl leading-tight font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                    {venue.venueName}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#EAB308]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    <span>{venue.location}</span>
                  </p>
                </div>

                <p className="mt-4 border-t border-[#FFF8E8]/10 pt-3.5 text-xs leading-relaxed text-[#B8AEA0]">
                  {venue.highlight}
                </p>
              </div>
            ))}
          </div>

          {/* FanCode Live Streaming Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#FF5722]/30 bg-gradient-to-br from-[#231A17] via-[#1C1614] to-[#2B1711] p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-extrabold tracking-[0.16em] text-[#FF7A45] uppercase">
                  <Tv className="h-4 w-4" />
                  <span>CONFIRMED BROADCAST PARTNER</span>
                </span>
                <span className="rounded-full bg-[#FF5722] px-3 py-0.5 font-display text-xs font-extrabold tracking-wider text-white uppercase">
                  FANCODE
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                NATIONAL DIGITAL COVERAGE
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#B8AEA0]">
                Selected Karnataka players compete on a nationwide digital stage
                with full match broadcasts, live scorecards, and tournament
                highlights on FanCode.
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2">
                {TOURNAMENT_INFO.broadcastFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="rounded-lg border border-[#FFF8E8]/10 bg-[#171311]/70 px-3 py-2 text-[11px] font-semibold text-[#FFF8E8]/90"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-[#FFF8E8]/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  trackEvent('cta_click', { location: 'tournament_section' });
                  onRegisterClick();
                }}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FFF8E8] py-2 pr-2 pl-5 font-display text-xs font-extrabold tracking-[0.12em] text-[#171311] uppercase transition-all hover:bg-white"
              >
                <span>PLAY FOR KARNATAKA AT FEDERATION CUP</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DD1110] text-white">
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Expected Participating States */}
        <div className="mt-8 rounded-2xl border border-[#FFF8E8]/10 bg-[#1C1714] p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div className="font-display text-base font-extrabold tracking-wider text-[#FFF8E8] uppercase">
              STATES &amp; TEAMS COMPETING IN BENGALURU
            </div>
            <div className="text-[11px] font-semibold text-[#EAB308]">
              Participation expected from ~20 states across India
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {TOURNAMENT_INFO.participatingStates.map((state) => (
              <span
                key={state}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                  state === 'Karnataka'
                    ? 'border-[#DD1110] bg-[#DD1110]/20 text-[#FFF8E8]'
                    : 'border-[#FFF8E8]/12 bg-[#171311]/80 text-[#B8AEA0]'
                }`}
              >
                {state}
              </span>
            ))}
            <span className="rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-3 py-1 text-[11px] font-semibold text-[#EAB308]">
              + More State Teams
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
