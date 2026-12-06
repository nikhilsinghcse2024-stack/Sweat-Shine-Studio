import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { StudioImage } from '../components/StudioImage';
import { useFocusTrap } from '../hooks/useFocusTrap';

export function GallerySection() {
  const items = siteConfig.gallery.items;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const isLightboxOpen = lightboxIndex !== null;
  const closeLightbox = () => setLightboxIndex(null);
  const lightboxRef = useFocusTrap(isLightboxOpen, closeLightbox);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, items.length]);

  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

  return (
    <Section id="gallery" tone="sand">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <SectionHeader
          eyebrow={siteConfig.gallery.eyebrow}
          heading={siteConfig.gallery.heading}
          headingItalic={siteConfig.gallery.headingItalic}
        />
        <p className="text-xs italic text-[#576057] max-w-sm md:text-right">
          {siteConfig.gallery.placeholderNote}
        </p>
      </div>

      {/* Responsive CSS masonry columns */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
        {items.map((item, idx) => (
          <figure
            key={item.id}
            className="break-inside-avoid group relative rounded-3xl overflow-hidden bg-[#F7F3EC] border border-[#1E2A22]/8 soft-shadow"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View larger photo: ${item.caption}`}
              className="block w-full text-left cursor-pointer focus-visible:outline-offset-[-3px]"
            >
              <div
                className={`relative overflow-hidden bg-[#E8DFCF] ${
                  item.aspect === 'tall'
                    ? 'aspect-[3/4]'
                    : item.aspect === 'wide'
                      ? 'aspect-[4/3]'
                      : 'aspect-square'
                }`}
              >
                <StudioImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.category}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#1E2A22]/0 group-hover:bg-[#1E2A22]/15 transition-colors flex items-end justify-end p-4"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F7F3EC]/90 text-[#1E2A22] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </div>

              <figcaption className="px-5 py-3.5 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-[13px] text-[#1E2A22]/85 leading-snug">
                  {item.caption}
                </span>
                <span className="text-[11px] font-medium text-[#3A5A40] shrink-0">
                  {item.category}
                </span>
              </figcaption>
            </button>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox */}
      <AnimatePresence>
        {activeItem && lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeLightbox}
              className="fixed inset-0 bg-[#1E2A22]/88 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.div
              ref={lightboxRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Studio gallery image ${lightboxIndex + 1} of ${items.length}`}
              tabIndex={-1}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-4xl flex flex-col items-center"
            >
              <div className="w-full flex items-center justify-between text-[#E8DFCF] mb-3 px-1">
                <span className="text-xs font-medium tabular-nums">
                  {lightboxIndex + 1} / {items.length} · {activeItem.category}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close gallery lightbox"
                  className="w-10 h-10 rounded-full bg-[#F7F3EC]/12 hover:bg-[#F7F3EC]/22 text-[#F7F3EC] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative w-full rounded-3xl overflow-hidden bg-[#1E2A22] border border-[#F7F3EC]/12 shadow-2xl">
                <StudioImage
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full max-h-[72vh] object-contain mx-auto bg-[#161F19]"
                />
              </div>

              <div className="w-full mt-4 flex items-center justify-between gap-4 text-[#F7F3EC]">
                <p className="text-sm text-[#E8DFCF] leading-snug">
                  {activeItem.caption}
                </p>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photo"
                    className="w-10 h-10 rounded-full bg-[#F7F3EC]/12 hover:bg-[#F7F3EC]/22 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="w-10 h-10 rounded-full bg-[#F7F3EC]/12 hover:bg-[#F7F3EC]/22 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Section>
  );
}
