import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/site';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';
import { trackEvent } from '../lib/analytics';
import type { BillingCycle, BookingPrefill } from '../types/site';

interface MembershipSectionProps {
  onSelectPlan: (prefill: BookingPrefill) => void;
}

const CYCLES: Array<{ id: BillingCycle; label: string }> = [
  { id: 'monthly', label: 'Monthly' },
  { id: 'quarterly', label: 'Quarterly' },
  { id: 'halfYearly', label: 'Half-yearly' },
];

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  const [cycle, setCycle] = useState<BillingCycle>('monthly');

  const handleCycleChange = (next: BillingCycle) => {
    setCycle(next);
    trackEvent('plan_cycle_changed', { cycle: next });
  };

  return (
    <Section id="plans" tone="sand">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
        <SectionHeader
          eyebrow={siteConfig.memberships.eyebrow}
          heading={siteConfig.memberships.heading}
          headingItalic={siteConfig.memberships.headingItalic}
          description={siteConfig.memberships.intro}
        />

        {/* Animated Monthly / Quarterly / Half-yearly toggle */}
        <div className="shrink-0">
          <div
            role="group"
            aria-label="Membership billing cycle"
            className="inline-flex items-center p-1 rounded-full bg-[#F7F3EC] border border-[#1E2A22]/12"
          >
            {CYCLES.map((item) => {
              const active = cycle === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleCycleChange(item.id)}
                  aria-pressed={active}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3A5A40] text-[#F7F3EC] shadow-xs'
                      : 'text-[#576057] hover:text-[#1E2A22]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Honest placeholder pricing notice */}
      <p className="mb-8 text-xs sm:text-[13px] text-[#576057] italic">
        {siteConfig.memberships.placeholderPricingNote}
      </p>

      {/* Plans grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
        {siteConfig.memberships.plans.map((plan) => {
          const currentPrice = plan.prices[cycle];
          const isPopular = Boolean(plan.popular);

          return (
            <article
              key={plan.id}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                isPopular
                  ? 'bg-[#1E2A22] text-[#F7F3EC] soft-shadow-lg ring-1 ring-[#3A5A40]'
                  : 'bg-[#F7F3EC] text-[#1E2A22] border border-[#1E2A22]/10 soft-shadow'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 min-h-[20px]">
                  <span
                    className={`text-xs font-medium tracking-[0.08em] ${
                      isPopular ? 'text-[#A3B18A]' : 'text-[#3A5A40]'
                    }`}
                  >
                    {isPopular ? 'Most Popular' : 'Studio Membership'}
                  </span>
                  {currentPrice.savingsNote && (
                    <span
                      className={`text-[11px] ${
                        isPopular ? 'text-[#E8DFCF]/75' : 'text-[#C98B6B]'
                      }`}
                    >
                      {currentPrice.savingsNote}
                    </span>
                  )}
                </div>

                <h3
                  className={`mt-3 font-display text-2xl font-normal ${
                    isPopular ? 'text-[#F7F3EC]' : 'text-[#1E2A22]'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-1.5 text-sm leading-relaxed ${
                    isPopular ? 'text-[#E8DFCF]/80' : 'text-[#576057]'
                  }`}
                >
                  {plan.tagline}
                </p>

                {/* Animated price readout */}
                <div
                  className={`mt-6 pb-6 border-b ${
                    isPopular ? 'border-[#F7F3EC]/15' : 'border-[#1E2A22]/10'
                  }`}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.id}-${cycle}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="flex items-baseline gap-2 flex-wrap"
                    >
                      <span
                        className={`font-display text-3xl sm:text-4xl font-normal tabular-nums ${
                          isPopular ? 'text-[#F7F3EC]' : 'text-[#1E2A22]'
                        }`}
                      >
                        {currentPrice.display}
                      </span>
                      <span
                        className={`text-xs ${
                          isPopular ? 'text-[#E8DFCF]/75' : 'text-[#576057]'
                        }`}
                      >
                        {currentPrice.periodLabel}
                      </span>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-2.5 ${
                        isPopular ? 'text-[#F7F3EC]/90' : 'text-[#1E2A22]/85'
                      }`}
                    >
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          isPopular ? 'text-[#A3B18A]' : 'text-[#3A5A40]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-2">
                <Button
                  variant={isPopular ? 'inverse' : 'primary'}
                  size="md"
                  className="w-full"
                  onClick={() => {
                    trackEvent('cta_click', { location: 'membership_plan', plan: plan.id, cycle });
                    onSelectPlan({
                      interest: plan.bookingInterest,
                      contextLabel: `${plan.name} (${cycle})`,
                      message: `Enquiring about ${plan.name} (${cycle} billing cycle) and would like to start with a free trial class.`,
                    });
                  }}
                >
                  {plan.ctaLabel}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Free Trial Banner */}
      <div className="mt-10 rounded-3xl bg-[#F7F3EC] border border-[#1E2A22]/10 p-6 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 soft-shadow">
        <div className="max-w-xl">
          <p className="text-xs font-medium tracking-[0.12em] text-[#3A5A40] mb-1.5">
            Complimentary First Visit
          </p>
          <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-[#1E2A22]">
            {siteConfig.memberships.trialBanner.title}
          </h3>
          <p className="mt-2 text-sm sm:text-[15px] text-[#576057] leading-relaxed">
            {siteConfig.memberships.trialBanner.subtitle}
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={() => {
            trackEvent('cta_click', { location: 'membership_trial_banner' });
            onSelectPlan({ contextLabel: 'Free Trial Class' });
          }}
        >
          {siteConfig.memberships.trialBanner.ctaLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>
    </Section>
  );
}
