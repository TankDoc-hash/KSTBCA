import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { trackEvent } from '../utils/analytics';

export type ActivePage = 'home' | 'gallery';

interface HeaderProps {
  activePage: ActivePage;
  onNavigateSection: (sectionId: string) => void;
  onOpenGallery: () => void;
  onRegisterClick: () => void;
}

const SECTION_LINKS = [
  { label: 'HOME', id: 'home' },
  { label: 'DIVISIONS', id: 'divisions' },
  { label: 'FEDERATION CUP', id: 'tournament' },
  { label: 'HISTORY', id: 'history' },
  { label: 'FAQS', id: 'faqs' },
];

export function Header({
  activePage,
  onNavigateSection,
  onOpenGallery,
  onRegisterClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSection = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const handleGallery = () => {
    setMobileOpen(false);
    onOpenGallery();
  };

  const handleRegister = () => {
    setMobileOpen(false);
    trackEvent('cta_click', { location: 'header' });
    onRegisterClick();
  };

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-2xl border border-[#FFF8E8]/10 bg-[#1B1613]/92 px-4 py-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.45)] backdrop-blur-md sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleSection('home')}
            className="group flex cursor-pointer items-center gap-3 text-left focus:outline-none"
            aria-label="KSTBCA Home"
          >
            <img
              src="/images/kstbca-logo.png"
              alt="KSTBCA Emblem"
              className="h-9 w-9 rounded-full border border-[#EAB308]/40 object-cover shadow-sm transition-transform duration-200 group-hover:scale-105"
            />
            <div className="leading-none">
              <div className="font-display text-lg font-extrabold tracking-wider text-[#FFF8E8]">
                KSTBCA
              </div>
              <div className="mt-0.5 text-[9px] font-semibold tracking-[0.16em] text-[#EAB308] uppercase">
                TENNIS BALL CRICKET · KARNATAKA
              </div>
            </div>
          </button>

          <nav
            className="hidden items-center gap-5 md:flex"
            aria-label="Primary Navigation"
          >
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSection(link.id)}
                className="cursor-pointer text-[11px] font-semibold tracking-[0.12em] text-[#FFF8E8]/75 uppercase transition-colors hover:text-[#FFF8E8]"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleGallery}
              className={`cursor-pointer text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                activePage === 'gallery'
                  ? 'text-[#EAB308]'
                  : 'text-[#FFF8E8]/75 hover:text-[#FFF8E8]'
              }`}
            >
              GALLERY
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleRegister}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FFF8E8] py-1.5 pr-1.5 pl-4 font-display text-xs font-extrabold tracking-[0.1em] text-[#171311] uppercase shadow-sm transition-all hover:bg-white hover:shadow-md"
            >
              <span>REGISTER NOW</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#DD1110] text-white">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#FFF8E8]/15 bg-[#FFF8E8]/5 text-[#FFF8E8] transition-colors hover:bg-[#FFF8E8]/10 md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            className="mt-3 flex flex-col gap-1 border-t border-[#FFF8E8]/10 pt-3 md:hidden"
            aria-label="Mobile Navigation"
          >
            {SECTION_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleSection(link.id)}
                className="cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold tracking-[0.12em] text-[#FFF8E8]/85 uppercase transition-colors hover:bg-[#FFF8E8]/5 hover:text-[#FFF8E8]"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handleGallery}
              className={`cursor-pointer rounded-lg px-3 py-2 text-left text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:bg-[#FFF8E8]/5 ${
                activePage === 'gallery'
                  ? 'text-[#EAB308]'
                  : 'text-[#FFF8E8]/85 hover:text-[#FFF8E8]'
              }`}
            >
              GALLERY
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
