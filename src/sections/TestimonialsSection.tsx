import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';

export function TestimonialsSection() {
  const reviews = siteConfig.reviewsSection.reviews;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const activeReview = reviews[activeIndex];

  return (
    <Section id="reviews" tone="cream">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeader
          eyebrow={siteConfig.reviewsSection.eyebrow}
          heading={siteConfig.reviewsSection.heading}
          headingItalic={siteConfig.reviewsSection.headingItalic}
        />

        <div className="flex items-center text-sm">
          <div className="flex items-center gap-2 text-[#1E2A22]">
            <Star className="w-4 h-4 fill-[#C98B6B] text-[#C98B6B]" aria-hidden="true" />
            <span className="font-semibold tabular-nums">{siteConfig.rating.score}</span>
            <span className="text-[#576057]">{siteConfig.rating.label}</span>
          </div>
        </div>
      </div>

      {/* Main featured review carousel */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Member Google reviews"
        className="bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-7 sm:p-10 md:p-12 soft-shadow"
      >
        <div className="min-h-[210px] sm:min-h-[190px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.figure
              key={activeReview.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex items-center gap-1" aria-label={`${activeReview.rating} out of 5 stars`}>
                    {Array.from({ length: activeReview.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#C98B6B] text-[#C98B6B]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#576057]">
                    {activeReview.sourceLabel}
                  </span>
                </div>

                <blockquote className="font-display text-xl sm:text-2xl md:text-[1.7rem] font-normal leading-[1.45] text-[#1E2A22] max-w-[48ch]">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-7 flex items-center gap-2 text-sm text-[#576057]">
                <span className="font-medium text-[#1E2A22]">
                  {activeReview.reviewerName}
                </span>
                <span aria-hidden="true">·</span>
                <span>{siteConfig.brand.name}, Agra</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        {/* Carousel controls */}
        <div className="mt-8 pt-6 border-t border-[#1E2A22]/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a review">
            {reviews.map((rev, idx) => (
              <button
                key={rev.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Read review ${idx + 1} of ${reviews.length}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'w-8 bg-[#3A5A40]'
                    : 'w-2.5 bg-[#1E2A22]/20 hover:bg-[#1E2A22]/40'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#576057] tabular-nums mr-2">
              {activeIndex + 1} / {reviews.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous review"
              className="w-11 h-11 rounded-full border border-[#1E2A22]/15 flex items-center justify-center text-[#1E2A22] hover:bg-[#E8DFCF]/70 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next review"
              className="w-11 h-11 rounded-full border border-[#1E2A22]/15 flex items-center justify-center text-[#1E2A22] hover:bg-[#E8DFCF]/70 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Section>
  );
}
