import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { OFFICIAL_CONTACT, type SelectionCategory } from './data/kstbcaData';
import { AssociationHistorySection } from './components/AssociationHistorySection';
import { DivisionsAndHeritageSection } from './components/DivisionsAndHeritageSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { Header, type ActivePage } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { OpportunityPathway } from './components/OpportunityPathway';
import { RegistrationForm } from './components/RegistrationForm';
import { TournamentSection } from './components/TournamentSection';
import { TrialFormatSection } from './components/TrialFormatSection';

function getPageFromHash(): ActivePage {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#gallery' ? 'gallery' : 'home';
}

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>(getPageFromHash);
  const [selectedCategory, setSelectedCategory] = useState<
    SelectionCategory | ''
  >('');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openGallery = () => {
    setActivePage('gallery');
    if (window.location.hash !== '#gallery') {
      window.history.pushState(
        null,
        '',
        `${window.location.pathname}${window.location.search}#gallery`,
      );
    }
  };

  const navigateToSection = (sectionId: string) => {
    const scrollNow = () => {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const nextUrl = `${window.location.pathname}${window.location.search}#${sectionId}`;
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', nextUrl);
      requestAnimationFrame(() => {
        setTimeout(scrollNow, 40);
      });
    } else {
      window.history.replaceState(null, '', nextUrl);
      scrollNow();
    }
  };

  const scrollToRegister = () => navigateToSection('register');

  return (
    <div className="min-h-screen bg-[#171311] text-[#FFF8E8]">
      <Header
        activePage={activePage}
        onNavigateSection={navigateToSection}
        onOpenGallery={openGallery}
        onRegisterClick={scrollToRegister}
      />

      {activePage === 'gallery' ? (
        <main>
          <GalleryPage
            onBackHome={() => navigateToSection('home')}
            onRegisterClick={scrollToRegister}
          />
        </main>
      ) : (
        <main>
          <HeroSection onRegisterClick={scrollToRegister} />

          <RegistrationForm
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onOpenLegalModal={setLegalModal}
          />

          <TrialFormatSection />

          <DivisionsAndHeritageSection />

          <TournamentSection onRegisterClick={scrollToRegister} />

          <LeadershipSection />

          <AssociationHistorySection onOpenGallery={openGallery} />

          <OpportunityPathway />

          <FaqSection />

          <FinalCtaSection onRegisterClick={scrollToRegister} />
        </main>
      )}

      <Footer
        onNavigateSection={navigateToSection}
        onOpenGallery={openGallery}
        onOpenLegalModal={setLegalModal}
      />

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#FFF8E8]/15 bg-[#1D1815] p-6 text-[#FFF8E8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#FFF8E8]/10 pb-4">
              <h3 className="font-display text-2xl font-extrabold tracking-wide uppercase">
                {legalModal === 'privacy'
                  ? 'PRIVACY POLICY'
                  : 'TERMS & CONDITIONS'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-[#FFF8E8]/10 text-[#FFF8E8] hover:bg-[#FFF8E8]/20"
                aria-label="Close dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B8AEA0]">
                <p>
                  Karnataka State Tennis Ball Cricket Association (KSTBCA)
                  collects player registration details solely for conducting
                  official Tennis Ball Cricket (T10) selection trials, verifying
                  age/division eligibility, and communicating trial schedules
                  and venues.
                </p>
                <p>
                  Your contact information (mobile number, email, district, and
                  guardian details for U-17 applicants) is never sold to third
                  parties and is used exclusively by authorised KSTBCA trial
                  coordinators.
                </p>
                <p>
                  For data update or deletion requests, email{' '}
                  <strong className="text-[#FFF8E8]">
                    {OFFICIAL_CONTACT.email}
                  </strong>
                  .
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#B8AEA0]">
                <p>
                  These selection trials are conducted exclusively by the
                  Karnataka State Tennis Ball Cricket Association (KSTBCA) for
                  Tennis Ball Cricket (T10) formats and are not affiliated with
                  leather-ball KSCA selections.
                </p>
                <p>
                  Submitting a registration confirms your eligibility to report
                  for trials; selection into city, state, or national squads is
                  strictly merit-based and determined by official KSTBCA
                  selectors.
                </p>
                <p>
                  Players under 17 years of age must submit parent or legal
                  guardian consent and carry valid government-issued photo and
                  age proof on the trial day.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
