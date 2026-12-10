import { ArrowUpRight, Award, Images } from 'lucide-react';
import {
  ASSOCIATION_MILESTONES,
  HERITAGE_HIGHLIGHTS,
  MISSION_PILLARS,
} from '../data/kstbcaData';

interface AssociationHistorySectionProps {
  onOpenGallery: () => void;
}

export function AssociationHistorySection({
  onOpenGallery,
}: AssociationHistorySectionProps) {
  return (
    <section
      id="history"
      className="bg-[#FAF4E6] px-4 py-16 text-[#171311] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Header + Mission */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-[11px] font-extrabold tracking-[0.18em] text-[#DD1110] uppercase">
              <span className="h-[2px] w-6 bg-[#DD1110]" />
              <span>ASSOCIATION HISTORY · EST. 2013</span>
            </div>

            <h2 className="mt-3 font-display text-4xl leading-[0.95] font-extrabold tracking-tight text-[#171311] uppercase sm:text-5xl">
              OVER A DECADE OF{' '}
              <span className="text-[#DD1110]">TENNIS BALL CRICKET</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4F473E] sm:text-base">
              Established in 2013, the Karnataka State Tennis Ball Cricket
              Association (KSTBCA) promotes and develops Tennis Ball Cricket
              across Karnataka—identifying, encouraging, training, and
              supporting players from rural and urban communities through
              district trials, state squads, and national competition.
            </p>

            {/* Founding Tribute Box with Portrait from Brochure */}
            <div className="mt-6 rounded-2xl border-l-4 border-l-[#DD1110] bg-white p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <img
                  src="/images/leadership/dr-abdul-hakeem.jpg"
                  alt="Dr. Abdul Hakeem — Founding Member of KSTBCA"
                  className="h-24 w-20 shrink-0 rounded-xl border border-[#171311]/12 object-cover object-top shadow-xs"
                />
                <div>
                  <div className="text-[10px] font-extrabold tracking-[0.16em] text-[#DD1110] uppercase">
                    IN MEMORY OF FOUNDING MEMBER
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold tracking-wide text-[#171311] uppercase">
                    DR. ABDUL HAKEEM
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5A5147]">
                    Dr. Abdul Hakeem was a founding member of KSTBCA whose work
                    helped grow Tennis Ball Cricket and create opportunities for
                    grassroots talent across Karnataka.
                  </p>
                </div>
              </div>
              <p className="mt-3 border-t border-[#171311]/8 pt-2.5 text-xs font-medium italic text-[#DD1110]">
                Honouring his contribution. Creating opportunities for the next
                generation.
              </p>
            </div>
          </div>

          {/* Right Column: Mission Pillars + Leadership */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {MISSION_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-[#171311]/10 bg-white p-5 shadow-xs"
                >
                  <div className="font-display text-2xl font-extrabold text-[#DD1110]">
                    {pillar.number}
                  </div>
                  <h3 className="mt-2 font-display text-lg leading-tight font-extrabold tracking-wide text-[#171311] uppercase">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5A5147]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Milestones Timeline (2013–2026) */}
            <div className="rounded-2xl border border-[#171311]/10 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-2 border-b border-[#171311]/8 pb-4">
                <div className="flex items-center gap-2 font-display text-xl font-extrabold tracking-wide text-[#171311] uppercase">
                  <Award className="h-5 w-5 text-[#DD1110]" />
                  <span>MILESTONES IN MOTION (2013–2026)</span>
                </div>
                <span className="text-[10px] font-bold tracking-[0.14em] text-[#5A5147] uppercase">
                  OFFICIAL RECORD
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {ASSOCIATION_MILESTONES.map((item) => (
                  <div
                    key={`${item.year}-${item.title}`}
                    className={`rounded-xl border p-4 ${
                      item.highlight
                        ? 'border-[#DD1110]/25 bg-[#DD1110]/[0.03]'
                        : 'border-[#171311]/10 bg-[#FAF4E6]/50'
                    }`}
                  >
                    <div
                      className={`font-display text-2xl leading-none font-extrabold ${
                        item.highlight ? 'text-[#DD1110]' : 'text-[#B58105]'
                      }`}
                    >
                      {item.year}
                    </div>
                    <h4 className="mt-1.5 font-display text-base leading-snug font-extrabold tracking-wide text-[#171311] uppercase">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#5A5147]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Visual Heritage Photo Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {HERITAGE_HIGHLIGHTS.map((item) => (
            <article
              key={item.title}
              className="group relative flex min-h-[240px] flex-col justify-end overflow-hidden rounded-2xl border border-[#171311]/12 bg-[#171311] p-6 text-[#FFF8E8] shadow-md"
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120E0D] via-[#171311]/70 to-transparent" />

              <div className="relative z-10">
                <span className="inline-block rounded-full bg-[#DD1110] px-2.5 py-0.5 text-[9px] font-extrabold tracking-[0.14em] text-white uppercase">
                  {item.badge}
                </span>
                <h4 className="mt-3 font-display text-2xl leading-tight font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#FFF8E8]/80">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Photo Gallery Archive CTA Banner */}
        <div className="mt-10 flex flex-col justify-between gap-5 rounded-2xl bg-[#171311] p-6 text-[#FFF8E8] sm:flex-row sm:items-center">
          <div>
            <div className="text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
              KSTBCA PHOTO ARCHIVE · SINCE 2013
            </div>
            <div className="mt-1 font-display text-2xl font-extrabold tracking-wide text-[#FFF8E8] uppercase">
              EXPLORE TOURNAMENTS, TROPHIES &amp; PRESS HIGHLIGHTS
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenGallery}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 self-start rounded-full bg-[#FFF8E8] py-2.5 pr-2.5 pl-5 font-display text-xs font-extrabold tracking-[0.12em] text-[#171311] uppercase shadow-md transition-all hover:bg-white sm:self-center"
          >
            <Images className="h-4 w-4 text-[#DD1110]" />
            <span>VIEW PHOTO GALLERY</span>
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DD1110] text-white">
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
