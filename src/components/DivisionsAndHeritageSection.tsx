import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/kstbcaData';

export function DivisionsAndHeritageSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  // Balanced 2 + 3 + 2 + 4 rows (11 photos total) matching natural orientations with zero gaps
  const row1 = GALLERY_IMAGES.slice(0, 2); // Landscape featured (16:10)
  const row2 = GALLERY_IMAGES.slice(2, 5); // Landscape trio (4:3)
  const row3 = GALLERY_IMAGES.slice(5, 7); // Landscape duo (4:3)
  const row4 = GALLERY_IMAGES.slice(7, 11); // Portrait quartet (3:4)

  return (
    <section
      id="divisions"
      className="bg-[#FAF4E6] px-4 py-16 text-[#171311] sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-4xl leading-[0.98] font-extrabold tracking-tight text-[#171311] uppercase sm:text-5xl lg:text-6xl">
            <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
              <span>BUILT FOR</span>
              <span className="inline-block h-8 w-14 overflow-hidden rounded-full border-2 border-[#171311]/15 align-middle shadow-sm sm:h-10 sm:w-20">
                <img
                  src="/images/gallery/kstbca-01.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
              <span>TENNIS BALL CRICKETERS</span>
              <span className="inline-block h-8 w-14 overflow-hidden rounded-full border-2 border-[#171311]/15 align-middle shadow-sm sm:h-10 sm:w-20">
                <img
                  src="/images/gallery/kstbca-02.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </span>
            </span>
            <span className="mt-1 block">
              ACROSS <span className="text-[#DD1110]">KARNATAKA.</span>
            </span>
          </h2>
        </div>

        {/* Clean Gap-Free Image-Only Gallery */}
        <div className="mt-10 space-y-4">
          {/* Row 1: 2 wide landscape photos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {row1.map((photo, i) => {
              const globalIndex = i;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${globalIndex + 1}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>

          {/* Row 2: 3 landscape photos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {row2.map((photo, i) => {
              const globalIndex = 2 + i;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${globalIndex + 1}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>

          {/* Row 3: 2 landscape photos */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {row3.map((photo, i) => {
              const globalIndex = 5 + i;
              const isPressClipping = photo.id === 'kstbca-07';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  className="group relative aspect-[4/3] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${globalIndex + 1}`}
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

          {/* Row 4: 4 portrait photos */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {row4.map((photo, i) => {
              const globalIndex = 7 + i;
              const isPressClipping =
                photo.id === 'kstbca-08' || photo.id === 'kstbca-09';
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(globalIndex)}
                  className="group relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#DD1110]/40"
                  aria-label={`View photo ${globalIndex + 1}`}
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
      </div>

      {/* Image-Only Lightbox */}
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
              aria-label="Close image preview"
            >
              <X className="h-5 w-5" />
            </button>

            <img
              src={activePhoto.image}
              alt={activePhoto.alt}
              className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
            />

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
          </div>
        </div>
      )}
    </section>
  );
}
