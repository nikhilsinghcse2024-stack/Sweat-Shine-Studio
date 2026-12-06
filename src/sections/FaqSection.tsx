import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(siteConfig.faqs[0]?.id ?? null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <Section id="faq" tone="cream">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <SectionHeader
            eyebrow="Questions & Answers"
            heading="Everything you may want to"
            headingItalic="know."
            description="Starting at a new studio should feel effortless. Here are quick answers to common questions—and you are always welcome to message us on WhatsApp."
          />
        </div>

        <div className="lg:col-span-8 divide-y divide-[#1E2A22]/12 border-t border-b border-[#1E2A22]/12">
          {siteConfig.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const buttonId = `faq-trigger-${faq.id}`;

            return (
              <div key={faq.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-lg sm:text-xl font-normal text-[#1E2A22] group-hover:text-[#3A5A40] transition-colors">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3A5A40] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-8 text-[15px] leading-relaxed text-[#576057]">
                        <p>{faq.answer}</p>
                        {faq.isPlaceholder && (
                          <p className="mt-2 text-xs italic text-[#C98B6B]">
                            Note: Studio detail to be confirmed directly at {siteConfig.contact.phoneDisplay}.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
