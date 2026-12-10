import { Award, Users } from 'lucide-react';
import { LEADERSHIP_TEAM, PATRON_MEMBER } from '../data/kstbcaData';

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative overflow-hidden bg-[#171311] px-4 py-16 text-[#FFF8E8] sm:px-6 lg:py-24"
    >
      {/* Subtle Crimson & Gold Ambient Accents */}
      <div className="pointer-events-none absolute top-0 left-0 h-full w-1.5 bg-[#DD1110]" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#EAB308]/6 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Core Team Header (Matches Brochure Page 4) */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-extrabold tracking-[0.18em] text-[#EAB308] uppercase">
              <span className="h-[2px] w-7 bg-[#EAB308]" />
              <span>KSTBCA CORE TEAM &amp; LEADERSHIP</span>
            </div>

            <h2 className="mt-3 font-display text-4xl leading-[0.94] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-5xl lg:text-6xl">
              LEADERSHIP FOR{' '}
              <span className="text-[#DD1110]">THE GAME</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="mb-4 h-[1px] w-full bg-gradient-to-r from-[#EAB308]/60 via-[#EAB308]/25 to-transparent" />
            <p className="text-sm leading-relaxed text-[#CFC6B8] sm:text-base">
              KSTBCA works to create disciplined, accessible opportunities for
              players to participate and progress through organised Tennis Ball
              Cricket across Karnataka.
            </p>
          </div>
        </div>

        {/* Section 1: 5 Core Leadership Members */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={`${member.name}-${member.role}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAB308]/25 bg-[#1E1916] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#EAB308]/60"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#26201C]">
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1E1916] via-[#1E1916]/30 to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 text-center">
                <h3 className="font-display text-lg leading-tight font-extrabold tracking-wide text-[#FFF8E8] uppercase sm:text-xl">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-[10px] font-bold tracking-[0.14em] text-[#EAB308] uppercase">
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Section 2: Distinguished Patron / Cricket Leadership — Brijesh Patel */}
        <div className="mt-12 border-t border-[#EAB308]/20 pt-10">
          <div className="mb-6 flex items-center gap-2.5 text-[11px] font-extrabold tracking-[0.18em] text-[#EAB308] uppercase">
            <Award className="h-4 w-4 text-[#EAB308]" />
            <span>SPECIAL GUIDANCE &amp; CRICKET LEADERSHIP</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#EAB308]/30 bg-gradient-to-br from-[#211B18] via-[#1B1613] to-[#261614] p-6 shadow-xl sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
              <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-2xl border-2 border-[#EAB308]/45 bg-[#171311] shadow-lg sm:h-60 sm:w-60">
                <img
                  src={PATRON_MEMBER.image}
                  alt={PATRON_MEMBER.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="text-center sm:text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308]/35 bg-[#EAB308]/10 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
                  <Users className="h-3.5 w-3.5" />
                  <span>{PATRON_MEMBER.badge}</span>
                </div>

                <h3 className="mt-3 font-display text-3xl leading-none font-extrabold tracking-wide text-[#FFF8E8] uppercase sm:text-4xl">
                  {PATRON_MEMBER.name}
                </h3>

                <p className="mt-1.5 text-xs font-bold tracking-[0.14em] text-[#EAB308] uppercase sm:text-sm">
                  {PATRON_MEMBER.role}
                </p>

                <p className="mt-3 max-w-2xl text-xs leading-relaxed text-[#CFC6B8] sm:text-sm">
                  {PATRON_MEMBER.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
