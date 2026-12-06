import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play, Pause, RotateCcw, Share2, Check } from 'lucide-react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { trackEvent } from '../lib/analytics';

type DurationMinutes = 1 | 2 | 3;

interface BreathPhase {
  label: 'Inhale slowly' | 'Hold gently' | 'Exhale completely';
  shortLabel: 'Inhale' | 'Hold' | 'Exhale';
  seconds: number;
  scale: number;
}

const CYCLE_PHASES: BreathPhase[] = [
  { label: 'Inhale slowly', shortLabel: 'Inhale', seconds: 4, scale: 1.28 },
  { label: 'Hold gently', shortLabel: 'Hold', seconds: 4, scale: 1.28 },
  { label: 'Exhale completely', shortLabel: 'Exhale', seconds: 6, scale: 0.9 },
];

const CYCLE_TOTAL_SECONDS = CYCLE_PHASES.reduce((acc, p) => acc + p.seconds, 0); // 14s calm rhythm

export function CalmBreathingSection() {
  const prefersReducedMotion = useReducedMotion();
  const [durationMins, setDurationMins] = useState<DurationMinutes>(2);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const totalSeconds = durationMins * 60;
  const remainingSeconds = Math.max(0, totalSeconds - elapsedSeconds);

  useEffect(() => {
    if (!isRunning) return;

    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next >= totalSeconds) {
          setIsRunning(false);
          setCompleted(true);
          trackEvent('breathing_completed', { durationMins });
          return totalSeconds;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, totalSeconds, durationMins]);

  const currentPhase = useMemo(() => {
    if (!isRunning && elapsedSeconds === 0) {
      return {
        label: 'Ready when you are',
        shortLabel: 'Breathe',
        phaseRemaining: 4,
        scale: 1,
        duration: 0.6,
      };
    }

    const posInCycle = elapsedSeconds % CYCLE_TOTAL_SECONDS;
    let cursor = 0;

    for (const phase of CYCLE_PHASES) {
      if (posInCycle < cursor + phase.seconds) {
        return {
          label: phase.label,
          shortLabel: phase.shortLabel,
          phaseRemaining: cursor + phase.seconds - posInCycle,
          scale: phase.scale,
          duration: phase.seconds,
        };
      }
      cursor += phase.seconds;
    }

    return {
      label: CYCLE_PHASES[0].label,
      shortLabel: CYCLE_PHASES[0].shortLabel,
      phaseRemaining: CYCLE_PHASES[0].seconds,
      scale: CYCLE_PHASES[0].scale,
      duration: CYCLE_PHASES[0].seconds,
    };
  }, [elapsedSeconds, isRunning]);

  const handleSelectDuration = (mins: DurationMinutes) => {
    setDurationMins(mins);
    setElapsedSeconds(0);
    setIsRunning(false);
    setCompleted(false);
  };

  const handleTogglePlay = () => {
    if (completed) {
      setElapsedSeconds(0);
      setCompleted(false);
      setIsRunning(true);
      trackEvent('breathing_started', { durationMins });
      return;
    }

    if (!isRunning && elapsedSeconds === 0) {
      trackEvent('breathing_started', { durationMins });
    }
    setIsRunning((prev) => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
    setCompleted(false);
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#calm`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: '2-Minute Calm — Sweat and Shine Fitness Studio',
          text: 'Take a peaceful 2-minute guided breathing pause.',
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setCopiedShare(true);
        window.setTimeout(() => setCopiedShare(false), 2400);
      }
    } catch {
      // User cancelled share or clipboard unavailable
    }
  };

  const formattedRemaining = `${String(Math.floor(remainingSeconds / 60)).padStart(2, '0')}:${String(
    remainingSeconds % 60
  ).padStart(2, '0')}`;

  return (
    <Section id="calm" tone="forest" className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left copy & controls */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-[0.14em] text-[#A3B18A] mb-3">
            2-Minute Calm · Free Wellness Pause
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[2.75rem] font-normal leading-[1.14] tracking-[-0.015em] text-[#F7F3EC]">
            Take a quiet breath right{' '}
            <em className="italic font-light text-[#E8DFCF]">here.</em>
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#E8DFCF]/82 max-w-[52ch]">
            Step away from the rush for a moment. Follow our studio&rsquo;s gentle 4–4–6 breath rhythm—inhale for 4 seconds, hold softly for 4, and exhale slowly for 6.
          </p>

          {/* Selectable duration segmented control */}
          <div className="mt-8">
            <span className="block text-xs font-medium text-[#A3B18A] mb-2.5">
              Choose your pause length
            </span>
            <div
              role="group"
              aria-label="Breathing session duration"
              className="inline-flex items-center p-1 rounded-full bg-[#F7F3EC]/8 border border-[#F7F3EC]/15"
            >
              {([1, 2, 3] as DurationMinutes[]).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => handleSelectDuration(mins)}
                  aria-pressed={durationMins === mins}
                  className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    durationMins === mins
                      ? 'bg-[#F7F3EC] text-[#1E2A22]'
                      : 'text-[#E8DFCF]/80 hover:text-[#F7F3EC]'
                  }`}
                >
                  {mins} {mins === 1 ? 'Minute' : 'Minutes'}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button variant="inverse" size="md" onClick={handleTogglePlay}>
              {isRunning ? (
                <>
                  <Pause className="w-4 h-4" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" aria-hidden="true" />
                  {completed
                    ? 'Breathe Again'
                    : elapsedSeconds > 0
                      ? 'Resume'
                      : 'Start Breathing'}
                </>
              )}
            </Button>

            {(elapsedSeconds > 0 || completed) && (
              <Button variant="glass" size="md" onClick={handleReset}>
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset
              </Button>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-[13px] font-medium text-[#E8DFCF]/85 hover:text-[#F7F3EC] rounded-full hover:bg-[#F7F3EC]/8 transition-colors cursor-pointer"
            >
              {copiedShare ? (
                <>
                  <Check className="w-4 h-4 text-[#A3B18A]" aria-hidden="true" />
                  Link copied
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  Share pause
                </>
              )}
            </button>
          </div>

          <p className="mt-6 text-xs text-[#E8DFCF]/60">
            Inhale 4s · Hold 4s · Exhale 6s — stop anytime if you feel lightheaded.
          </p>
        </div>

        {/* Right visual breathing circle */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center py-6">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center">
            {/* Outer subtle static horizon ring */}
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border border-[#A3B18A]/20"
            />

            {/* Soft breathing aura ring */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? { opacity: isRunning ? 0.32 : 0.16 }
                  : {
                      scale: isRunning ? currentPhase.scale : 1,
                      opacity: isRunning ? 0.28 : 0.14,
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0.4 : currentPhase.duration,
                ease: 'easeInOut',
              }}
              className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#A3B18A]"
            />

            {/* Primary inner breathing circle */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : {
                      scale: isRunning ? currentPhase.scale * 0.92 : 1,
                    }
              }
              transition={{
                duration: prefersReducedMotion ? 0.3 : currentPhase.duration,
                ease: 'easeInOut',
              }}
              className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-[#26362C] border border-[#A3B18A]/45 flex flex-col items-center justify-center text-center px-5 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.45)]"
            >
              <span
                aria-live="polite"
                className="font-display text-xl sm:text-2xl font-normal text-[#F7F3EC]"
              >
                {completed ? 'Well done' : currentPhase.shortLabel}
              </span>
              <span className="mt-1 text-xs text-[#E8DFCF]/80">
                {completed
                  ? 'Notice how your shoulders feel'
                  : currentPhase.label}
              </span>
              <span className="mt-3 text-lg font-medium tracking-wider text-[#A3B18A] tabular-nums">
                {formattedRemaining}
              </span>
            </motion.div>
          </div>

          {prefersReducedMotion && (
            <p className="mt-3 text-xs text-[#E8DFCF]/60 text-center">
              Reduced motion active — follow the calm text prompts and timer above.
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
