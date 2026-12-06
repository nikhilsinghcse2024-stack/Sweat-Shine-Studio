import { motion } from 'motion/react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { LeafBranchDoodle, LotusDoodle, SunDoodle } from '../components/BotanicalAccents';

export function PracticeSection() {
  const renderDoodle = (type: 'lotus' | 'sun' | 'leaf') => {
    switch (type) {
      case 'lotus':
        return <LotusDoodle className="w-11 h-11 text-[#3A5A40]/75" />;
      case 'sun':
        return <SunDoodle className="w-11 h-11 text-[#C98B6B]" />;
      case 'leaf':
        return <LeafBranchDoodle className="w-11 h-11 text-[#3A5A40]/80" />;
    }
  };

  return (
    <Section id="practice" tone="cream">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
        <SectionHeader
          eyebrow={siteConfig.practiceSection.eyebrow}
          heading={siteConfig.practiceSection.heading}
          headingItalic={siteConfig.practiceSection.headingItalic}
          description={siteConfig.practiceSection.intro}
        />
        <p className="text-xs sm:text-[13px] text-[#576057] lg:text-right max-w-xs leading-relaxed">
          {siteConfig.hours.summary}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
        {siteConfig.practiceSection.pillars.map((pillar, index) => (
          <motion.article
            key={pillar.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.55,
              delay: index * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className={`group rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
              index === 1
                ? 'bg-[#E8DFCF]/70 border border-[#1E2A22]/8'
                : 'bg-[#FBF9F5] border border-[#1E2A22]/8 soft-shadow'
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-7">
                <span className="font-display text-sm tracking-[0.12em] text-[#576057] tabular-nums">
                  {pillar.number}.
                </span>
                {renderDoodle(pillar.doodle)}
              </div>

              <h3 className="font-display text-2xl sm:text-[1.65rem] font-normal text-[#1E2A22] tracking-[-0.01em]">
                {pillar.title}
              </h3>
              <p className="mt-1 text-xs sm:text-[13px] font-medium text-[#3A5A40]">
                {pillar.emphasis}
              </p>

              <p className="mt-4 text-[15px] leading-relaxed text-[#576057]">
                {pillar.description}
              </p>
            </div>

            <ul className="mt-7 pt-6 border-t border-[#1E2A22]/10 space-y-2.5 text-sm text-[#1E2A22]/85">
              {pillar.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A3B18A] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
