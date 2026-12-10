import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from 'lucide-react';
import { GALLERY_IMAGES } from '../data/kstbcaData';

interface GalleryPageProps {
  onBackHome: () => void;
  onRegisterClick: () => void;
}

export function GalleryPage({ onBackHome, onRegisterClick }: GalleryPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_IMAGES.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex]);

  const activePhoto =
    lightboxIndex !== null ? GALLERY_IMAGES[lightboxIndex] ?? null : null;

  const row1 = GALLERY_IMAGES.slice(0, 2);
  const row2 = GALLERY_IMAGES.slice(2, 5);
  const row3 = GALLERY_IMAGES.slice(5, 7);
  const row4 = GALLERY_IMAGES.slice(7, 11);

  return (
    <div className="min-h-screen bg-[#171311] text-[#FFF8E8]">
      {/* Header Banner */}
      <section className="px-4 pt-8 pb-12 sm:px-6 lg:pt-12 lg:pb-16">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#FFF8E8]/15 bg-[#201A17] px-4 py-1.5 text-xs font-semibold text-[#FFF8E8]/85 transition-colors hover:border-[#FFF8E8]/35 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#EAB308]" />
            <span>Back to KSTBCA Trials</span>
          </button>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EAB308]/30 bg-[#EAB308]/10 px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#EAB308] uppercase">
                <Images className="h-3.5 w-3.5" />
                <span>KSTBCA PHOTO GALLERY</span>
              </div>

              <h1 className="mt-4 font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-6xl">
                MOMENTS ON THE{' '}
                <span className="text-[#DD1110]">FIELD.</span>
              </h1>
            </div>

            <button
              type="button"
              onClick={onRegisterClick}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 self-start rounded-full bg-[#FFF8E8] py-2 pr-2 pl-5 font-display text-xs font-extrabold tracking-[0.12em] text-[#171311] uppercase shadow-lg transition-all hover:bg-white lg:self-end"
            >
              <span>REGISTER FOR TRIALS</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#DD1110] text-white">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Clean Gap-Free Image-Only Gallery Grid */}
      <section className="bg-[#FAF4E6] px-4 py-14 text-[#171311] sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {row1.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(i)}
                className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                aria-label={`View photo ${i + 1}`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {row2.map((photo, i) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(2 + i)}
                className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                aria-label={`View photo ${3 + i}`}
              >
                <img
                  src={photo.image}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {row3.map((photo, i) => {
              const isPressClipping = photo.id === 'kstbca-07';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(5 + i)}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${6 + i}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      isPressClipping
                        ? 'object-contain bg-white p-1.5'
                        : 'object-cover'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {row4.map((photo, i) => {
              const isPressClipping =
                photo.id === 'kstbca-08' || photo.id === 'kstbca-09';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(7 + i)}
                  className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${8 + i}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                      isPressClipping
                        ? 'object-contain bg-white p-1'
                        : 'object-cover object-top'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Image-Only Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[90vh] max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute -top-3 -right-3 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/80 text-white shadow-lg transition-colors hover:bg-[#DD1110]"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
            />

            {GALLERY_IMAGES.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + GALLERY_IMAGES.length) %
                        GALLERY_IMAGES.length,
                    )
                  }
                  className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#DD1110]"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % GALLERY_IMAGES.length)
                  }
                  className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-[#DD1110]"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
