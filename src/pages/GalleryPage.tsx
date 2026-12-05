import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Play, X } from 'lucide-react';
import { PageBanner } from '../components/PageBanner';
import { SeoHead } from '../components/SeoHead';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, type GalleryCategory } from '../data/gallery';

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    setActiveIndex(null);
  }, [selectedCategory]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <>
      <SeoHead
        title="Field Gallery | Powerline Engineering Pvt. Ltd."
        description="Authentic field photographs and videos of Powerline Engineering's EV charger installations, LT panels, chemical earthing, solar, UPS/battery, and transformer projects."
        path="/gallery"
      />

      <PageBanner
        eyebrow="Verified Field Media"
        title="Gallery"
        description="Actual company photographs and field clips documenting EV charger commissioning, LT switchgear, chemical earthing pits, solar servicing, and backup power installations."
        currentPage="Gallery"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Category Filters */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter gallery">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition ${
                  selectedCategory === category
                    ? 'bg-[#102A43] text-white'
                    : 'border border-[#D9E2EC] bg-white text-[#263445] hover:border-[#1677D2]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-[#52606D]">
            Showing {visibleItems.length} authentic field{' '}
            {visibleItems.length === 1 ? 'item' : 'items'}
          </p>
        </div>

        {/* Responsive Media Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#D9E2EC] bg-white text-left transition hover:border-[#1677D2] hover:shadow-md"
            >
              <div className="relative h-60 w-full overflow-hidden bg-[#102A43]">
                <img
                  src={item.type === 'video' ? item.poster : item.src}
                  alt={item.title}
                  decoding="async"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded bg-[#102A43]/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-white uppercase">
                  {item.sourceLabel}
                </span>

                {item.type === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-[#0B1F33]/35">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1677D2] text-white shadow-lg transition group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>
                )}

                {item.locationNote && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded bg-white/95 px-2 py-0.5 text-[11px] font-semibold text-[#102A43]">
                    <MapPin className="h-3 w-3 text-[#1677D2]" aria-hidden="true" />
                    {item.locationNote}
                  </span>
                )}
              </div>

              <div className="flex-1 p-4">
                <p className="font-mono text-[11px] font-semibold text-[#1677D2] uppercase">
                  {item.category}
                </p>
                <h2 className="mt-1 text-base font-bold text-[#102A43]">{item.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#52606D]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/90 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-white/15 bg-[#102A43] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-mono text-[11px] text-[#63B3ED] uppercase">
                  {activeItem.sourceLabel} &bull; {activeItem.category}
                </p>
                <h3 className="text-base font-bold text-white">{activeItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="rounded-md p-2 text-[#BCCCDC] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Media Viewer */}
            <div className="relative flex min-h-[300px] flex-1 items-center justify-center bg-[#0B1F33] p-2 sm:p-4">
              {activeItem.type === 'video' ? (
                <video
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65vh] w-auto rounded"
                />
              ) : (
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[68vh] w-auto rounded object-contain"
                />
              )}

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous gallery item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-[#102A43]/85 p-2.5 text-white transition hover:bg-[#1677D2]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                    aria-label="Next gallery item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#102A43]/85 p-2.5 text-white transition hover:bg-[#1677D2]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Footer */}
            <div className="flex flex-col justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-[#D9E2EC] sm:flex-row sm:items-center">
              <p>{activeItem.caption}</p>
              <span className="shrink-0 font-mono text-[#9FB3C8]">
                {activeIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
