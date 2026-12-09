import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  MapPin,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  type GalleryPhoto,
} from '../data/kstbcaData';

interface GalleryPageProps {
  onBackHome: () => void;
  onRegisterClick: () => void;
}

export function GalleryPage({ onBackHome, onRegisterClick }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All' | GalleryPhoto['category']
  >('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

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
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <div className="min-h-screen bg-[#171311] text-[#FFF8E8]">
      {/* Hero Banner */}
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
                <span>KSTBCA ARCHIVE · SINCE 2013</span>
              </div>

              <h1 className="mt-4 font-display text-5xl leading-[0.94] font-extrabold tracking-tight text-[#FFF8E8] uppercase sm:text-6xl">
                MOMENTS ON THE{' '}
                <span className="text-[#DD1110]">FIELD.</span>
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#B8AEA0] sm:text-base">
                Explore photos from Karnataka State Tennis Ball Cricket
                Association tournaments, selection trials, district matches, and
                national championship podiums.
              </p>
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

          {/* Filter Tabs */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#FFF8E8]/10 pt-6">
            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? GALLERY_PHOTOS.length
                  : GALLERY_PHOTOS.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-bold tracking-wider uppercase transition-all ${
                    isActive
                      ? 'bg-[#DD1110] text-white shadow-md'
                      : 'border border-[#FFF8E8]/12 bg-[#201A17] text-[#B8AEA0] hover:border-[#FFF8E8]/30 hover:text-[#FFF8E8]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      isActive
                        ? 'bg-black/20 text-white'
                        : 'bg-[#FFF8E8]/10 text-[#EAB308]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="bg-[#FAF4E6] px-4 py-14 text-[#171311] sm:px-6 lg:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, index) => (
              <article
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#171311]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative aspect-[16/11] w-full cursor-pointer overflow-hidden bg-[#1D1815] text-left focus:outline-none"
                  aria-label={`View full image: ${photo.title}`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20 opacity-80 transition-opacity group-hover:opacity-95" />

                  <span className="absolute top-3 left-3 rounded-full bg-[#171311]/85 px-2.5 py-1 text-[9px] font-bold tracking-[0.14em] text-[#EAB308] uppercase backdrop-blur-sm">
                    {photo.category}
                  </span>

                  <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#171311] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#6B6156]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#DD1110]" />
                      {photo.year}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#DD1110]" />
                      {photo.location}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl leading-tight font-extrabold tracking-wide text-[#171311] uppercase">
                    {photo.title}
                  </h2>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5A5147]">
                    {photo.caption}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Note on adding previous archive photos */}
          <div className="mt-12 rounded-2xl border border-[#171311]/12 bg-white p-6 text-center shadow-xs sm:p-8">
            <div className="font-display text-2xl font-extrabold tracking-wide text-[#171311] uppercase">
              HAVE MORE KSTBCA MATCH OR TOURNAMENT PHOTOS?
            </div>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#5A5147] sm:text-sm">
              Drop your previous tournament, Bijapur Memorial Cup, Goa National
              T10, or district trial photos into{' '}
              <code className="rounded bg-[#FAF4E6] px-1.5 py-0.5 font-mono text-xs text-[#DD1110]">
                public/images/
              </code>{' '}
              and add them to the gallery list to expand this archive anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[#FFF8E8]/15 bg-[#1B1613] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-[#DD1110]"
              aria-label="Close lightbox"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative bg-black">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="max-h-[68vh] w-full object-contain"
              />

              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length,
                      )
                    }
                    className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-[#DD1110]"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % visiblePhotos.length,
                      )
                    }
                    className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-[#DD1110]"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center sm:p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#EAB308] uppercase">
                  <span>{activePhoto.category}</span>
                  <span>·</span>
                  <span>{activePhoto.year}</span>
                  <span>·</span>
                  <span>{activePhoto.location}</span>
                </div>
                <h3 className="mt-1 font-display text-2xl font-extrabold tracking-wide text-[#FFF8E8] uppercase">
                  {activePhoto.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B8AEA0]">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="shrink-0 text-xs font-bold text-[#9E9488]">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
