import { motion } from 'motion/react';
import { Calendar, ArrowUpRight, Check } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';
import { StudioImage } from '../components/StudioImage';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface ClassesSectionProps {
  onBookClass: (prefill: BookingPrefill) => void;
  onOpenTimetable: () => void;
}

export function ClassesSection({ onBookClass, onOpenTimetable }: ClassesSectionProps) {
  return (
    <Section id="classes" tone="sand">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <SectionHeader
          eyebrow={siteConfig.classesSection.eyebrow}
          heading={siteConfig.classesSection.heading}
          headingItalic={siteConfig.classesSection.headingItalic}
          description={siteConfig.classesSection.intro}
        />

        <div className="shrink-0">
          <Button
            variant="outline"
            size="md"
            onClick={() => {
              trackEvent('timetable_opened', { location: 'classes_header' });
              onOpenTimetable();
            }}
          >
            <Calendar className="w-4 h-4 text-[#3A5A40]" aria-hidden="true" />
            {siteConfig.classesSection.scheduleButtonLabel}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {siteConfig.classesSection.classes.map((cls, index) => (
          <motion.article
            key={cls.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: index * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="group bg-[#F7F3EC] rounded-3xl overflow-hidden border border-[#1E2A22]/8 soft-shadow flex flex-col transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#E8DFCF]">
              <StudioImage
                src={cls.image}
                alt={cls.imageAlt}
                fallbackTitle={cls.name}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                {/* Clean unboxed metadata line */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#576057]">
                  <span className="text-[#3A5A40]">{cls.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cls.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cls.duration}</span>
                </div>

                <h3 className="mt-2.5 font-display text-2xl font-normal text-[#1E2A22] tracking-[-0.01em]">
                  {cls.name}
                </h3>

                {cls.isPlaceholder && cls.placeholderNote && (
                  <p className="mt-1.5 text-xs italic text-[#C98B6B]">
                    Placeholder: {cls.placeholderNote}
                  </p>
                )}

                <p className="mt-3.5 text-[15px] leading-relaxed text-[#576057]">
                  {cls.summary}
                </p>

                <ul className="mt-5 space-y-2 text-sm text-[#1E2A22]/85">
                  {cls.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#3A5A40] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#1E2A22]/10 flex items-center justify-between gap-4">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    trackEvent('class_book_click', { classId: cls.id, className: cls.name });
                    onBookClass({
                      interest: cls.bookingInterest,
                      contextLabel: cls.name,
                      message: `Interested in trying: ${cls.name}`,
                    });
                  }}
                >
                  Book this class
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Button>

                <span className="text-xs text-[#576057]">Free trial available</span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Clear secondary bar reminding visitors about the schedule modal */}
      <div className="mt-10 pt-8 border-t border-[#1E2A22]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-[#576057]">
          Studio hours: Monday to Saturday, 7:00 AM – 8:00 PM (Sunday closed). Want to check morning and evening slots?
        </p>
        <Button
          variant="secondary"
          size="md"
          onClick={() => {
            trackEvent('timetable_opened', { location: 'classes_footer' });
            onOpenTimetable();
          }}
        >
          <Calendar className="w-4 h-4 text-[#3A5A40]" aria-hidden="true" />
          {siteConfig.classesSection.scheduleButtonLabel}
        </Button>
      </div>
    </Section>
  );
}
