import { motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { StudioImage } from '../components/StudioImage';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface InstructorSectionProps {
  onBookWithInstructor: (prefill: BookingPrefill) => void;
}

export function InstructorSection({ onBookWithInstructor }: InstructorSectionProps) {
  const { instructor } = siteConfig;

  return (
    <Section id="instructor" tone="cream">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
        {/* Portrait column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col"
        >
          <div className="relative rounded-3xl overflow-hidden bg-[#E8DFCF] border border-[#1E2A22]/8 soft-shadow flex-1 min-h-[360px] sm:min-h-[440px]">
            <StudioImage
              src={instructor.image}
              alt={instructor.imageAlt}
              fallbackTitle={instructor.name}
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="mt-3 text-xs italic text-[#6B726B]">
            {instructor.photoPlaceholderNote}
          </p>
        </motion.div>

        {/* Story column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          <p className="text-xs font-medium tracking-[0.14em] text-[#3A5A40] mb-3">
            {instructor.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.14] text-[#1E2A22]">
            Guided daily by{' '}
            <em className="italic font-light text-[#3A5A40]">{instructor.name}</em>
          </h2>
          <p className="mt-2 text-sm font-medium text-[#576057]">
            {instructor.role} · {siteConfig.brand.name}
          </p>

          <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#1E2A22]/88 max-w-[58ch]">
            {instructor.bioConfirmedNote}
          </p>

          {/* Clearly marked placeholder bio block for owner confirmation */}
          <div className="mt-5 rounded-2xl bg-[#E8DFCF]/55 border border-[#1E2A22]/10 p-4 sm:p-5 max-w-[58ch]">
            <p className="text-xs font-medium text-[#C98B6B] mb-1">
              Instructor Bio (To be confirmed with studio)
            </p>
            <p className="text-sm leading-relaxed text-[#576057]">
              {instructor.bioPlaceholder}
            </p>
          </div>

          <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            {instructor.qualities.map((quality) => (
              <li
                key={quality}
                className="flex items-start gap-2.5 text-sm text-[#1E2A22]/88"
              >
                <Check
                  className="w-4 h-4 text-[#3A5A40] mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{quality}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Button
              variant="primary"
              size="lg"
              onClick={() => {
                trackEvent('cta_click', { location: 'instructor_section' });
                onBookWithInstructor({
                  contextLabel: `Session with ${instructor.name}`,
                  message: `I would love to book a free trial session with ${instructor.name}.`,
                });
              }}
            >
              {instructor.ctaLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
