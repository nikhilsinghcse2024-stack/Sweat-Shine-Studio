import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Lock, ArrowRight, RotateCcw, Check, Clock, AlertCircle } from 'lucide-react';
import { Section, SectionHeader } from '../components/Section';
import { Button } from '../components/Button';
import {
  generatePracticePlan,
  type ExperienceLevel,
  type PracticeGoal,
  type PracticePlanResult,
  type PreferredTime,
} from '../lib/practiceFinder';
import { trackEvent } from '../lib/analytics';
import type { BookingPrefill } from '../types/site';

interface PracticeFinderSectionProps {
  onUnlockPlan: (prefill: BookingPrefill) => void;
}

const GOALS: PracticeGoal[] = [
  'Flexibility',
  'Stress relief',
  'Weight management',
  'Stay consistent',
  'Strength',
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = ['Beginner', 'Some experience', 'Regular'];
const PREFERRED_TIMES: PreferredTime[] = ['Morning', 'Evening'];
const DAYS_OPTIONS = [3, 4, 5, 6];

export function PracticeFinderSection({ onUnlockPlan }: PracticeFinderSectionProps) {
  const [goal, setGoal] = useState<PracticeGoal | ''>('');
  const [experience, setExperience] = useState<ExperienceLevel | ''>('');
  const [preferredTime, setPreferredTime] = useState<PreferredTime>('Morning');
  const [daysPerWeek, setDaysPerWeek] = useState<number>(4);

  const [validationError, setValidationError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<PracticePlanResult | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!goal && !experience) {
      setValidationError('Please choose your main goal and current experience level to build your preview.');
      return;
    }
    if (!goal) {
      setValidationError('Please select what you would like to focus on first.');
      return;
    }
    if (!experience) {
      setValidationError('Please choose your experience level so we can pace your week comfortably.');
      return;
    }

    setValidationError('');
    setIsLoading(true);
    setPlan(null);

    const generated = await generatePracticePlan({
      goal,
      experience,
      preferredTime,
      daysPerWeek,
    });

    setPlan(generated);
    setIsLoading(false);
    trackEvent('quiz_completed', {
      goal,
      experience,
      preferredTime,
      daysPerWeek,
    });
  };

  const handleReset = () => {
    setPlan(null);
    setValidationError('');
  };

  return (
    <Section id="practice-finder" tone="cream">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left column: Intro & Quiz Form */}
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow="Find My Practice"
            heading="Build a calm weekly rhythm tailored to"
            headingItalic="your pace."
            description="Answer four quick questions to preview a gentle weekly balance of yoga asanas and aerobics suited to your routine."
          />

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-6 sm:p-7 soft-shadow space-y-6"
          >
            {/* Goal */}
            <fieldset>
              <legend className="text-sm font-medium text-[#1E2A22] mb-2.5">
                1. What is your primary focus?
              </legend>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((item) => {
                  const active = goal === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        setGoal(item);
                        if (validationError) setValidationError('');
                      }}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'bg-[#3A5A40] text-[#F7F3EC] shadow-xs'
                          : 'bg-[#F7F3EC] text-[#1E2A22]/80 border border-[#1E2A22]/12 hover:border-[#3A5A40]/50'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Experience */}
            <fieldset>
              <legend className="text-sm font-medium text-[#1E2A22] mb-2.5">
                2. Your current experience
              </legend>
              <div className="grid grid-cols-3 gap-2">
                {EXPERIENCE_LEVELS.map((level) => {
                  const active = experience === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        setExperience(level);
                        if (validationError) setValidationError('');
                      }}
                      aria-pressed={active}
                      className={`px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium text-center transition-all cursor-pointer ${
                        active
                          ? 'bg-[#3A5A40] text-[#F7F3EC]'
                          : 'bg-[#F7F3EC] text-[#1E2A22]/80 border border-[#1E2A22]/12 hover:border-[#3A5A40]/50'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Preferred time & days */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <fieldset>
                <legend className="text-sm font-medium text-[#1E2A22] mb-2.5">
                  3. Preferred batch
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {PREFERRED_TIMES.map((time) => {
                    const active = preferredTime === time;
                    return (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setPreferredTime(time)}
                        aria-pressed={active}
                        className={`px-3 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1E2A22] text-[#F7F3EC]'
                            : 'bg-[#F7F3EC] text-[#1E2A22]/80 border border-[#1E2A22]/12 hover:border-[#1E2A22]/40'
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <fieldset>
                <legend className="text-sm font-medium text-[#1E2A22] mb-2.5">
                  4. Days per week
                </legend>
                <div className="grid grid-cols-4 gap-1.5">
                  {DAYS_OPTIONS.map((days) => {
                    const active = daysPerWeek === days;
                    return (
                      <button
                        key={days}
                        type="button"
                        onClick={() => setDaysPerWeek(days)}
                        aria-pressed={active}
                        className={`py-2.5 rounded-xl text-xs sm:text-[13px] font-medium tabular-nums transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1E2A22] text-[#F7F3EC]'
                            : 'bg-[#F7F3EC] text-[#1E2A22]/80 border border-[#1E2A22]/12 hover:border-[#1E2A22]/40'
                        }`}
                      >
                        {days}d
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Friendly inline validation */}
            {validationError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-2xl bg-[#C98B6B]/14 border border-[#C98B6B]/35 px-4 py-3 text-xs sm:text-[13px] text-[#1E2A22]"
              >
                <AlertCircle className="w-4 h-4 text-[#C98B6B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                variant="primary"
                size="md"
                disabled={isLoading}
                className="w-full sm:w-auto flex-1"
              >
                {isLoading ? 'Preparing your preview…' : 'Show My Weekly Preview'}
                {!isLoading && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
              </Button>

              {plan && !isLoading && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#576057] hover:text-[#1E2A22] px-2 py-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Start over
                </button>
              )}
            </div>

            <p className="text-[11px] leading-relaxed text-[#6B726B]">
              General wellness guidance, not medical advice. Consult your doctor if you have any health condition or injury.
            </p>
          </form>
        </div>

        {/* Right column: Preview output, Skeleton, or Serene Empty Guide */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                aria-live="polite"
                aria-busy="true"
                className="bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-6 sm:p-8 soft-shadow space-y-6"
              >
                <div className="space-y-2.5">
                  <div className="h-3.5 w-32 rounded-full bg-[#E8DFCF] animate-pulse" />
                  <div className="h-8 w-3/4 rounded-xl bg-[#E8DFCF] animate-pulse" />
                  <div className="h-4 w-full rounded-lg bg-[#E8DFCF]/70 animate-pulse" />
                  <div className="h-4 w-5/6 rounded-lg bg-[#E8DFCF]/70 animate-pulse" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-[#1E2A22]/8 p-5 space-y-3 bg-[#F7F3EC]/70"
                    >
                      <div className="h-3 w-24 rounded-full bg-[#E8DFCF] animate-pulse" />
                      <div className="h-5 w-4/5 rounded-lg bg-[#E8DFCF] animate-pulse" />
                      <div className="space-y-2 pt-2">
                        <div className="h-3 w-full rounded bg-[#E8DFCF]/75 animate-pulse" />
                        <div className="h-3 w-11/12 rounded bg-[#E8DFCF]/75 animate-pulse" />
                        <div className="h-3 w-3/4 rounded bg-[#E8DFCF]/75 animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {[3, 4, 5, 6].map((d) => (
                    <div
                      key={d}
                      className="h-20 rounded-2xl bg-[#E8DFCF]/55 animate-pulse"
                    />
                  ))}
                </div>
              </motion.div>
            ) : plan ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#FBF9F5] border border-[#1E2A22]/10 rounded-3xl p-6 sm:p-8 soft-shadow"
              >
                <div className="pb-6 border-b border-[#1E2A22]/10">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#3A5A40]">
                    <span>Recommended: {plan.recommendedInterest}</span>
                    <span aria-hidden="true">·</span>
                    <span>{plan.recommendedBatch} Batch</span>
                    <span aria-hidden="true">·</span>
                    <span>{daysPerWeek} days / week</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-normal text-[#1E2A22]">
                    {plan.headline}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#576057]">
                    {plan.summary}
                  </p>
                </div>

                {/* Day 1 & Day 2 — Fully visible preview */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {plan.days
                    .filter((d) => !d.locked)
                    .map((day) => (
                      <article
                        key={day.dayNumber}
                        className="rounded-2xl bg-[#F7F3EC] border border-[#1E2A22]/10 p-5 flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-[#576057]">
                            <span className="font-semibold text-[#3A5A40]">{day.dayLabel}</span>
                            <span>{day.modality}</span>
                          </div>
                          <h4 className="mt-1.5 font-display text-lg text-[#1E2A22]">
                            {day.title}
                          </h4>
                          <p className="mt-1 text-xs text-[#576057] leading-relaxed">
                            {day.focus}
                          </p>

                          <ul className="mt-4 space-y-2 text-xs sm:text-[13px] text-[#1E2A22]/90">
                            {day.movements.map((move) => (
                              <li key={move} className="flex items-start gap-2">
                                <Check
                                  className="w-3.5 h-3.5 text-[#3A5A40] mt-0.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>{move}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 pt-3.5 border-t border-[#1E2A22]/8 space-y-1.5">
                          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3A5A40]">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {day.duration}
                          </p>
                          <p className="text-[11px] italic text-[#576057] leading-relaxed">
                            {day.coachingNote}
                          </p>
                        </div>
                      </article>
                    ))}
                </div>

                {/* Days 3–6 — Titles visible only, details blurred & locked */}
                <div className="mt-5">
                  <p className="text-xs font-medium text-[#576057] mb-3">
                    Days 3–6 Preview (unlocked in your personal trial guidance)
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {plan.days
                      .filter((d) => d.locked)
                      .map((day) => (
                        <div
                          key={day.dayNumber}
                          className="relative rounded-2xl bg-[#E8DFCF]/45 border border-[#1E2A22]/10 p-4 overflow-hidden"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div>
                              <span className="text-[11px] font-medium text-[#3A5A40]">
                                {day.dayLabel} · {day.modality}
                              </span>
                              <h4 className="font-display text-base text-[#1E2A22] mt-0.5">
                                {day.title}
                              </h4>
                            </div>
                            <span
                              className="w-8 h-8 rounded-full bg-[#F7F3EC] border border-[#1E2A22]/10 flex items-center justify-center text-[#3A5A40] shrink-0"
                              aria-label="Locked day details"
                            >
                              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>

                          {/* Blurred locked details */}
                          <div
                            aria-hidden="true"
                            className="mt-3 space-y-1.5 blur-[5px] select-none pointer-events-none opacity-65 text-xs text-[#576057]"
                          >
                            <p>{day.focus}</p>
                            <p>{day.movements.join(' · ')}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Unlock CTA card */}
                <div className="mt-6 rounded-2xl bg-[#E8DFCF]/75 border border-[#1E2A22]/10 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="max-w-md">
                    <h4 className="font-display text-lg sm:text-xl text-[#1E2A22]">
                      Unlock your full weekly plan with a personal guidance session
                    </h4>
                    <p className="mt-1 text-xs sm:text-[13px] text-[#576057] leading-relaxed">
                      Join a complimentary trial session at the studio so Ruby Ma&rsquo;am can adapt Days 3–6 to your body and schedule.
                    </p>
                  </div>

                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      trackEvent('quiz_unlock_click', {
                        goal: goal || 'general',
                        experience: experience || 'beginner',
                      });
                      onUnlockPlan({
                        interest: plan.recommendedInterest,
                        preferredBatch: preferredTime,
                        experience: experience || 'Beginner',
                        contextLabel: 'Full Weekly Plan + Free Trial',
                        message: `Request: Full weekly plan — Goal: ${goal}, Experience: ${experience}, Preferred time: ${preferredTime}, Target: ${daysPerWeek} days/week.`,
                      });
                    }}
                  >
                    Book a Free Trial Class
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>

                <p className="mt-4 text-[11px] text-[#6B726B]">{plan.disclaimer}</p>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl bg-[#E8DFCF]/55 border border-[#1E2A22]/8 p-8 sm:p-10 h-full flex flex-col justify-between min-h-[420px]"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#3A5A40]">
                    Your Personal Preview
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-normal text-[#1E2A22]">
                    Not sure whether to start with Yoga, Aerobics, or both?
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#576057] max-w-[52ch]">
                    Select your focus and comfort level on the left. We&rsquo;ll map out your first two sessions in full—complete with gentle movements and timing—plus an outline for the rest of your week.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#1E2A22]/10 grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
                  <div>
                    <p className="font-display text-base text-[#1E2A22]">Days 1 &amp; 2</p>
                    <p className="mt-1 text-xs text-[#576057] leading-relaxed">
                      Full movement preview with suggested pace and breathing cues.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-base text-[#1E2A22]">Days 3 to 6</p>
                    <p className="mt-1 text-xs text-[#576057] leading-relaxed">
                      Weekly structure unlocked personally during your free studio trial.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-base text-[#1E2A22]">Zero Pressure</p>
                    <p className="mt-1 text-xs text-[#576057] leading-relaxed">
                      Designed for comfort, flexibility, and lasting consistency.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
