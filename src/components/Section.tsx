import type { ReactNode } from 'react';

type SectionTone = 'cream' | 'sand' | 'forest';

interface SectionProps {
  id?: string;
  tone?: SectionTone;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}

const TONE_CLASSES: Record<SectionTone, string> = {
  cream: 'bg-[#F7F3EC] text-[#1E2A22]',
  sand: 'bg-[#E8DFCF]/65 text-[#1E2A22]',
  forest: 'bg-[#1E2A22] text-[#F7F3EC]',
};

export function Section({
  id,
  tone = 'cream',
  children,
  className = '',
  containerClassName = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-20 md:py-28 ${TONE_CLASSES[tone]} ${className}`}
    >
      <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  headingItalic?: string;
  headingAfter?: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  headingItalic,
  headingAfter,
  description,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-2xl ${alignClasses} ${className}`}>
      <p
        className={`text-xs font-medium tracking-[0.14em] mb-3 ${
          dark ? 'text-[#A3B18A]' : 'text-[#3A5A40]'
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.15] tracking-[-0.015em] ${
          dark ? 'text-[#F7F3EC]' : 'text-[#1E2A22]'
        }`}
      >
        {heading}{' '}
        {headingItalic && (
          <em className={`italic font-light ${dark ? 'text-[#E8DFCF]' : 'text-[#3A5A40]'}`}>
            {headingItalic}
          </em>
        )}
        {headingAfter ? ` ${headingAfter}` : null}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[15px] sm:text-base leading-relaxed max-w-[60ch] ${
            dark ? 'text-[#E8DFCF]/80' : 'text-[#576057]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
