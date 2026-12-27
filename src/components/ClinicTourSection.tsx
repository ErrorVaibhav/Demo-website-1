import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { CLINIC_SPACES, ClinicSpace } from '../data/clinic';
import { ClinicImage } from './ClinicImage';

type SpaceFilter = 'all' | 'front' | 'clinical';

const FILTER_OPTIONS: { id: SpaceFilter; label: string }[] = [
  { id: 'all', label: 'All Spaces' },
  { id: 'front', label: 'Front & Reception' },
  { id: 'clinical', label: 'Cabins & Suites' },
];

export function ClinicTourSection() {
  const [filter, setFilter] = useState<SpaceFilter>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleSpaces: ClinicSpace[] =
    filter === 'all'
      ? CLINIC_SPACES
      : CLINIC_SPACES.filter((space) => space.category === filter);

  const activeSpace =
    activeIndex !== null && visibleSpaces[activeIndex]
      ? visibleSpaces[activeIndex]
      : null;

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleSpaces.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleSpaces.length) % visibleSpaces.length
        );
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, visibleSpaces.length]);

  function handleFilterChange(next: SpaceFilter) {
    setFilter(next);
    setActiveIndex(null);
  }

  function showPrevious() {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visibleSpaces.length) % visibleSpaces.length
    );
  }

  function showNext() {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleSpaces.length
    );
  }

  const gridClass =
    filter === 'clinical'
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="clinic-tour"
      className="py-12 md:py-16 border-b border-clinic-outline-variant bg-clinic-surface scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-7 md:gap-9">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-xs font-semibold text-clinic-secondary">
              Inside Our Clinic
            </span>
            <h2 className="font-display font-semibold text-[26px] leading-[1.2] md:text-[36px] md:leading-[1.18] tracking-[-0.02em] text-clinic-ink text-balance">
              A calm space built around daylight and comfort
            </h2>
            <p className="text-[15px] md:text-[17px] leading-[1.5] text-clinic-ink-muted">
              Take a look at our storefront entrance, reception lounge, private doctor cabins, and daylight treatment suites before your first visit.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter clinic photos"
            className="inline-flex items-center self-start md:self-auto gap-1 p-1 bg-clinic-surface-low border border-clinic-outline-variant rounded-md shrink-0"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(option.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-clinic-surface-lowest text-clinic-primary shadow-sm'
                      : 'text-clinic-ink-muted hover:text-clinic-ink'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={`grid ${gridClass} gap-5 md:gap-6 items-stretch`}>
          {visibleSpaces.map((space, idx) => {
            const isFeaturedWide = filter === 'all' && idx === 0;
            return (
              <article
                key={space.id}
                className={`group bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors hover:border-clinic-primary ${
                  isFeaturedWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open full view of ${space.title}`}
                  className="relative w-full text-left overflow-hidden bg-clinic-surface-low border-b border-clinic-outline-variant cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-clinic-primary"
                >
                  <div
                    className={
                      isFeaturedWide
                        ? 'h-64 sm:h-80 lg:h-[340px]'
                        : filter === 'all' && idx === 1
                          ? 'h-60 sm:h-72 lg:h-[340px]'
                          : 'h-60 sm:h-64 lg:h-[260px]'
                    }
                  >
                    <ClinicImage
                      src={space.imageUrl}
                      alt={space.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                      fallbackLabel={space.title}
                    />
                  </div>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-md bg-clinic-surface-lowest/90 border border-clinic-outline-variant text-clinic-ink opacity-90 group-hover:opacity-100 transition-opacity"
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </span>
                </button>

                <div className="p-5 flex flex-col gap-1.5 flex-1">
                  <div className="flex items-center gap-2 text-xs text-clinic-ink-muted">
                    <span className="font-medium text-clinic-secondary">
                      {space.categoryLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-[12px]">{space.locationNote}</span>
                  </div>
                  <h3 className="font-display font-semibold text-[20px] leading-[1.25] text-clinic-ink">
                    {space.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-[1.5] text-clinic-ink-muted">
                    {space.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeSpace !== null && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSpace.title} photo view`}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 bg-clinic-ink/80 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-clinic-surface-lowest border border-clinic-outline-variant rounded-md overflow-hidden flex flex-col max-h-[92vh]"
          >
            <div className="relative bg-clinic-ink flex-1 min-h-0 flex items-center justify-center overflow-hidden">
              <ClinicImage
                src={activeSpace.imageUrl}
                alt={activeSpace.imageAlt}
                className="w-full max-h-[68vh] object-contain"
                fallbackLabel={activeSpace.title}
                priority
              />

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="absolute top-3 right-3 w-10 h-10 rounded-md bg-clinic-surface-lowest/95 border border-clinic-outline-variant text-clinic-ink flex items-center justify-center hover:bg-clinic-surface-low transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              {visibleSpaces.length > 1 ? (
                <>
                  <button
                    type="button"
                    onClick={showPrevious}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-clinic-surface-lowest/95 border border-clinic-outline-variant text-clinic-ink flex items-center justify-center hover:bg-clinic-surface-low transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-clinic-surface-lowest/95 border border-clinic-outline-variant text-clinic-ink flex items-center justify-center hover:bg-clinic-surface-low transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              ) : null}
            </div>

            <div className="p-4 md:p-5 bg-clinic-surface-lowest border-t border-clinic-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2 text-xs text-clinic-ink-muted">
                  <span className="font-medium text-clinic-secondary">
                    {activeSpace.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{activeSpace.locationNote}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-clinic-ink">
                  {activeSpace.title}
                </h3>
                <p className="text-sm text-clinic-ink-muted max-w-[65ch]">
                  {activeSpace.description}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-clinic-ink-muted tabular-nums shrink-0 self-start sm:self-center">
                {activeIndex + 1} / {visibleSpaces.length}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
