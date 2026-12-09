import { Mail, MapPin, Phone } from 'lucide-react';
import { OFFICIAL_CONTACT } from '../data/kstbcaData';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenGallery: () => void;
  onOpenLegalModal: (type: 'privacy' | 'terms') => void;
}

const FOOTER_SECTION_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'Trial Registration', id: 'register' },
  { label: 'How Trials Work', id: 'how-it-works' },
  { label: '3 Official Divisions', id: 'divisions' },
  { label: 'Federation Cup 2026', id: 'tournament' },
  { label: 'Association History', id: 'history' },
  { label: 'Opportunity Pathway', id: 'pathway' },
  { label: 'FAQs', id: 'faqs' },
];

export function Footer({
  onNavigateSection,
  onOpenGallery,
  onOpenLegalModal,
}: FooterProps) {
  return (
    <footer className="border-t border-[#FFF8E8]/10 bg-[#120E0D] px-4 pt-14 pb-8 text-[#FFF8E8] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/kstbca-logo.png"
                alt="KSTBCA Crest"
                className="h-11 w-11 shrink-0 rounded-full border border-[#EAB308]/40 object-cover"
              />
              <div>
                <div className="font-display text-xl leading-tight font-extrabold tracking-wide text-[#FFF8E8]">
                  Karnataka State Tennis Ball Cricket Association
                </div>
                <div className="mt-0.5 text-[10px] font-bold tracking-[0.18em] text-[#EAB308] uppercase">
                  ESTABLISHED 2013
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-[#9E9488]">
              Promoting and developing Tennis Ball Cricket across Karnataka
              through grassroots talent identification, district trials, state
              teams, and national tournaments.
            </p>
            <p className="mt-3 text-[11px] font-medium text-[#B8AEA0]">
              President: Aabid Husen Hakeem · General Secretary: Shaheeda Begum
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-extrabold tracking-[0.16em] text-[#EAB308] uppercase">
              NAVIGATION
            </h3>
            <ul className="mt-3.5 space-y-2 text-xs text-[#B8AEA0]">
              {FOOTER_SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigateSection(link.id)}
                    className="cursor-pointer transition-colors hover:text-[#FFF8E8]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onOpenGallery}
                  className="cursor-pointer font-semibold text-[#EAB308] transition-colors hover:text-[#FFF8E8]"
                >
                  Photo Gallery
                </button>
              </li>
            </ul>
          </div>

          {/* Official Contact */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-extrabold tracking-[0.16em] text-[#EAB308] uppercase">
              OFFICIAL CONTACT
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#B8AEA0]">
              <li>
                <a
                  href={OFFICIAL_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFF8E8]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#EAB308]" />
                  <span>{OFFICIAL_CONTACT.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#FFF8E8]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#EAB308]" />
                  <span>{OFFICIAL_CONTACT.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#EAB308]" />
                <span>{OFFICIAL_CONTACT.location}</span>
              </li>
            </ul>
            <p className="mt-3 text-[11px] leading-relaxed text-[#7F756A]">
              Official trial venues and schedules are communicated directly to
              registered players.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#FFF8E8]/10 pt-6 text-[11px] text-[#7F756A] sm:flex-row">
          <p>
            © 2026 Karnataka State Tennis Ball Cricket Association. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegalModal('privacy')}
              className="cursor-pointer transition-colors hover:text-[#FFF8E8]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegalModal('terms')}
              className="cursor-pointer transition-colors hover:text-[#FFF8E8]"
            >
              Terms and Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
