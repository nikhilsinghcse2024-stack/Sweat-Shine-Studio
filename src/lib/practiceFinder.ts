export type PracticeGoal =
  | 'Flexibility'
  | 'Stress relief'
  | 'Weight management'
  | 'Stay consistent'
  | 'Strength';

export type ExperienceLevel = 'Beginner' | 'Some experience' | 'Regular';
export type PreferredTime = 'Morning' | 'Evening';

export interface PracticeFinderInput {
  goal: PracticeGoal;
  experience: ExperienceLevel;
  preferredTime: PreferredTime;
  daysPerWeek: number;
}

export interface PracticeDayPlan {
  dayNumber: number;
  dayLabel: string;
  title: string;
  modality: 'Yoga' | 'Aerobics' | 'Yoga + Mobility' | 'Restorative Flow';
  focus: string;
  duration: string;
  movements: string[];
  coachingNote: string;
  locked: boolean;
}

export interface PracticePlanResult {
  headline: string;
  summary: string;
  recommendedInterest: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics';
  recommendedBatch: PreferredTime;
  days: PracticeDayPlan[];
  disclaimer: string;
}

const GOAL_CONFIG: Record<
  PracticeGoal,
  {
    headline: string;
    recommendedInterest: 'Yoga' | 'Aerobics' | 'Yoga + Aerobics';
    summaryBase: string;
    days: Array<{
      title: string;
      modality: PracticeDayPlan['modality'];
      focus: string;
      movements: string[];
      note: string;
    }>;
  }
> = {
  Flexibility: {
    headline: 'Your Gentle Flexibility & Opening Week',
    recommendedInterest: 'Yoga',
    summaryBase:
      'A calm, progressive rhythm centered on structured yoga asanas and unhurried joint mobility so your body opens comfortably week by week.',
    days: [
      {
        title: 'Spine & Shoulder Unwind',
        modality: 'Yoga',
        focus: 'Releasing neck, upper-back, and hip stiffness through steady breathing.',
        movements: [
          'Marjaryasana–Bitilasana (Cat–Cow Flow)',
          'Adho Mukha Svanasana (Gentle Downward Dog)',
          'Baddha Konasana (Bound Angle Stretch)',
          'Anulom Vilom (5 mins calm alternate-nostril breathing)',
        ],
        note: 'Move only to a comfortable stretch—steady breath unlocks range faster than force.',
      },
      {
        title: 'Hamstring & Lower-Back Ease',
        modality: 'Yoga + Mobility',
        focus: 'Lengthening the posterior chain and nurturing easy standing balance.',
        movements: [
          'Slow Surya Namaskar rounds (paced to breath)',
          'Paschimottanasana (Seated Forward Fold with soft knees)',
          'Setu Bandhasana (Supported Bridge Pose)',
          'Supta Matsyendrasana (Reclined Gentle Twist)',
        ],
        note: 'Keep knees softly bent whenever your lower back asks for space.',
      },
      {
        title: 'Light Rhythmic Warmth & Joint Mobility',
        modality: 'Aerobics',
        focus: 'Low-impact rhythmic movement to warm muscles and boost circulation.',
        movements: ['Warm-up step touches', 'Arm sweeps & torso circles', 'Full-body cool-down stretch'],
        note: 'Warm muscles make every yoga day feel smoother.',
      },
      {
        title: 'Hip Opening & Grounded Balance',
        modality: 'Yoga',
        focus: 'Deepening hip comfort and calm standing steadiness.',
        movements: ['Trikonasana (Triangle Pose)', 'Malasana (Supported Garland)', 'Vrikshasana (Tree Pose)'],
        note: 'Stay soft in your jaw and shoulders throughout.',
      },
      {
        title: 'Creative Weekly Flow Mix',
        modality: 'Yoga + Mobility',
        focus: 'Fresh studio sequence blending flow transitions and deep release.',
        movements: ['Standing side stretches', 'Pigeon prep / Figure-4 stretch', 'Guided Savasana'],
        note: 'Enjoy variety while staying anchored to your breath.',
      },
      {
        title: 'Saturday Deep Stretch & Calm',
        modality: 'Restorative Flow',
        focus: 'Unhurried weekend recovery before Sunday rest.',
        movements: ['Balasana (Child’s Pose)', 'Seated side bends', 'Slow Bhramari pranayama'],
        note: 'Leave the mat feeling spacious and unhurried.',
      },
    ],
  },
  'Stress relief': {
    headline: 'Your Calm Mind & Breath Balance Week',
    recommendedInterest: 'Yoga',
    summaryBase:
      'Designed to quiet busy thoughts, release shoulder tension, and bring peaceful daily structure through unhurried yoga asanas and gentle breathwork.',
    days: [
      {
        title: 'Grounding Breath & Tension Release',
        modality: 'Yoga',
        focus: 'Slowing the nervous system with rhythmic breath and gentle upper-body release.',
        movements: [
          'Seated neck & shoulder melt rolls',
          'Balasana (Child’s Pose with slow exhales)',
          'Cat–Cow synchronized with long exhalations',
          'Anulom Vilom & Bhramari (Humming Bee Breath)',
        ],
        note: 'Let your exhale be slightly longer than your inhale to invite calm.',
      },
      {
        title: 'Mood-Lifting Gentle Flow',
        modality: 'Yoga + Mobility',
        focus: 'Clearing mental fatigue through smooth, uplifting movement and open-chest postures.',
        movements: [
          'Tadasana with overhead reach & slow side stretches',
          'Bhujangasana (Gentle Cobra heart-opener)',
          'Viparita Karani (Legs-Up-the-Wall rest)',
          '3 minutes of quiet seated stillness',
        ],
        note: 'Consistency works best when your practice feels welcoming, never rushed.',
      },
      {
        title: 'Joyful Light Aerobics Shake-Off',
        modality: 'Aerobics',
        focus: 'Light, smiling rhythmic cardio to lift energy and let go of mid-week stress.',
        movements: ['Easy rhythmic marching', 'Low-impact side steps', 'Relaxing stretch cool-down'],
        note: 'A cheerful group session clears stress fast.',
      },
      {
        title: 'Slow Evening / Morning Stretch',
        modality: 'Yoga',
        focus: 'Gentle twists and hip release to restore ease.',
        movements: ['Seated twist', 'Butterfly stretch', 'Deep belly breathing'],
        note: 'Notice how much lighter your shoulders sit after 30 minutes.',
      },
      {
        title: 'Holistic Mind-Body Sequence',
        modality: 'Yoga + Mobility',
        focus: 'Creative weekly studio routine balancing steady posture with restful pauses.',
        movements: ['Gentle Warrior II', 'Forward fold sway', 'Guided relaxation'],
        note: 'Move with attention rather than speed.',
      },
      {
        title: 'Weekend Restorative Unwind',
        modality: 'Restorative Flow',
        focus: 'Deep calm to close out the week peacefully.',
        movements: ['Supported bridge', 'Supine twist', 'Extended Savasana'],
        note: 'Carry this stillness into your Sunday rest.',
      },
    ],
  },
  'Weight management': {
    headline: 'Your Active Yoga & Aerobics Rhythm',
    recommendedInterest: 'Yoga + Aerobics',
    summaryBase:
      'An enjoyable balance of upbeat aerobics for stamina and structured yoga asanas for core tone, mobility, and sustainable weekly consistency.',
    days: [
      {
        title: 'Energizing Aerobics & Stamina',
        modality: 'Aerobics',
        focus: 'Raising heart rate joyfully with structured, joint-friendly rhythmic combinations.',
        movements: [
          'Dynamic joint warm-up & rhythmic marching (8 mins)',
          'Low-impact step-touch, grapevine & arm-drive intervals',
          'Standing core twists & steady knee lifts',
          'Guided breathing cool-down & calf/hamstring stretch',
        ],
        note: 'Aim for a happy, conversational breath pace you can enjoy coming back to.',
      },
      {
        title: 'Active Yoga Flow & Core Tone',
        modality: 'Yoga',
        focus: 'Pairing flowing asanas with steady holds to build strength and flexibility together.',
        movements: [
          'Structured Surya Namaskar rounds (at your pace)',
          'Virabhadrasana I & II (Warrior holds for leg stability)',
          'Phalakasana (Modified or full Plank hold)',
          'Pawanmuktasana & calm cool-down stretch',
        ],
        note: 'Alternating aerobics and yoga keeps energy fresh and joints happy.',
      },
      {
        title: 'Creative Mid-Week Aerobics Mix',
        modality: 'Aerobics',
        focus: 'Fresh weekly routine to keep movement fun and engaging.',
        movements: ['Rhythmic cardio flow', 'Upper-body endurance sequence', 'Stretching cool-down'],
        note: 'New routines each week help beat boredom.',
      },
      {
        title: 'Flexibility & Digestive Twist Yoga',
        modality: 'Yoga',
        focus: 'Active recovery with mindful twists and deep breathing.',
        movements: ['Ardha Matsyendrasana', 'Bridge pose', 'Kapalabhati / gentle pranayama'],
        note: 'Recovery days protect your consistency.',
      },
      {
        title: 'Full-Body Aerobics & Core',
        modality: 'Aerobics',
        focus: 'Upbeat full-body session to close the weekday stretch strong.',
        movements: ['Cardio intervals', 'Standing balance & core', 'Deep cool-down'],
        note: 'Celebrate showing up—consistency drives lasting wellness.',
      },
      {
        title: 'Saturday Mind-Body Balance',
        modality: 'Restorative Flow',
        focus: 'Stretching, posture check, and peaceful breathwork.',
        movements: ['Gentle flow', 'Hip & shoulder stretch', 'Mindful relaxation'],
        note: 'Reset your body for the week ahead.',
      },
    ],
  },
  'Stay consistent': {
    headline: 'Your Enjoyable Habit-Building Week',
    recommendedInterest: 'Yoga + Aerobics',
    summaryBase:
      'Built around variety and warmth—blending approachable yoga asanas with lively aerobics so every session feels inviting and easy to stick with.',
    days: [
      {
        title: 'Welcoming Full-Body Yoga',
        modality: 'Yoga',
        focus: 'Starting the week feeling refreshed, mobile, and gently energized.',
        movements: [
          'Easy seated breathing & intention setting (3 mins)',
          'Tadasana, gentle side bends & shoulder circles',
          'Cat–Cow to Child’s Pose mobility flow',
          'Short guided relaxation to lock in calm',
        ],
        note: 'Showing up calmly on Day 1 sets the tone for the entire week.',
      },
      {
        title: 'Upbeat Community Aerobics',
        modality: 'Aerobics',
        focus: 'Keeping momentum high with cheerful, easy-to-follow rhythmic movement.',
        movements: [
          'Light warm-up march & rhythm claps',
          'Simple 4-step aerobic patterns with arm movement',
          'Gentle standing waist & leg tone sequence',
          'Relaxed stretch & deep breath cool-down',
        ],
        note: 'Enjoying the session is the simplest secret to staying consistent.',
      },
      {
        title: 'Mid-Week Calm & Stretch',
        modality: 'Yoga',
        focus: 'Recharging mid-week energy with soothing stretches.',
        movements: ['Seated forward bend', 'Cobra pose', 'Anulom Vilom breathing'],
        note: 'Mid-week care keeps your streak effortless.',
      },
      {
        title: 'Fresh Creative Routine Day',
        modality: 'Aerobics',
        focus: 'Enjoying weekly variety so your routine always feels fresh.',
        movements: ['Creative rhythmic combo', 'Light mobility drills', 'Cool-down flow'],
        note: 'New patterns keep both mind and body engaged.',
      },
      {
        title: 'Balanced Yoga & Posture',
        modality: 'Yoga + Mobility',
        focus: 'Building steady strength, balance, and ease.',
        movements: ['Warrior II', 'Tree pose', 'Seated twist'],
        note: 'Notice how much smoother week-by-week attendance feels.',
      },
      {
        title: 'Saturday Refresh & Unwind',
        modality: 'Restorative Flow',
        focus: 'A gentle weekend session to celebrate your week.',
        movements: ['Slow mobility flow', 'Supported rest', 'Calm breathing'],
        note: 'Rest well on Sunday and return refreshed Monday.',
      },
    ],
  },
  Strength: {
    headline: 'Your Steady Strength & Stamina Week',
    recommendedInterest: 'Yoga + Aerobics',
    summaryBase:
      'Combines controlled yoga holds for deep core and joint strength with rhythmic aerobics to elevate stamina and everyday resilience.',
    days: [
      {
        title: 'Foundational Strength Yoga',
        modality: 'Yoga',
        focus: 'Building balanced leg, core, and shoulder stability through mindful holds.',
        movements: [
          'Dynamic Surya Namaskar warm-up rounds',
          'Utkatasana (Chair Pose) & Virabhadrasana II holds',
          'Phalakasana (Plank or knee-plank) with steady breath',
          'Setu Bandhasana (Bridge Pose) & cool-down stretch',
        ],
        note: 'Steady, aligned holds build lasting strength without rushing.',
      },
      {
        title: 'Stamina & Rhythmic Aerobics',
        modality: 'Aerobics',
        focus: 'Developing cardiovascular endurance and agile full-body coordination.',
        movements: [
          'Brisk warm-up & shoulder activation',
          'Rhythmic step combinations with controlled squats & lunges',
          'Standing core & upper-body endurance drills',
          'Lower-body stretch & slow nasal breathing',
        ],
        note: 'Pair strong breath with crisp posture throughout.',
      },
      {
        title: 'Mobility & Spine Care',
        modality: 'Yoga + Mobility',
        focus: 'Keeping joints supple so strength grows safely.',
        movements: ['Shoulder openers', 'Hip mobility sequence', 'Gentle twists'],
        note: 'Flexibility and strength support each other.',
      },
      {
        title: 'Core & Balance Asanas',
        modality: 'Yoga',
        focus: 'Focusing on trunk stability and grounded standing balance.',
        movements: ['Navasana prep (Boat Pose)', 'Tree Pose', 'Locust Pose'],
        note: 'Engage gently without holding your breath.',
      },
      {
        title: 'Active Aerobics Endurance',
        modality: 'Aerobics',
        focus: 'Weekly creative cardio routine for stamina and energy.',
        movements: ['Progressive cardio blocks', 'Full-body cool-down', 'Breath reset'],
        note: 'Finish feeling energized, not depleted.',
      },
      {
        title: 'Saturday Stretch & Restore',
        modality: 'Restorative Flow',
        focus: 'Deep muscular release before Sunday recovery.',
        movements: ['Full-body stretches', 'Supported supine rest', 'Calm pranayama'],
        note: 'Recovery is where strength consolidates.',
      },
    ],
  },
};

function getDurationForExperience(experience: ExperienceLevel): string {
  switch (experience) {
    case 'Beginner':
      return '35–45 mins · Gentle pace';
    case 'Some experience':
      return '45–55 mins · Balanced pace';
    case 'Regular':
      return '50–60 mins · Full studio pace';
  }
}

const DAY_LABELS = ['Day 1 · Mon', 'Day 2 · Tue', 'Day 3 · Wed', 'Day 4 · Thu', 'Day 5 · Fri', 'Day 6 · Sat'];

/**
 * Deterministic local practice generator — guaranteed to succeed immediately
 * with zero network dependency.
 */
export function buildLocalPracticePlan(input: PracticeFinderInput): PracticePlanResult {
  const config = GOAL_CONFIG[input.goal];
  const duration = getDurationForExperience(input.experience);
  const clampedDays = Math.min(6, Math.max(3, input.daysPerWeek));

  const timeGuidance =
    input.preferredTime === 'Morning'
      ? 'Morning batches (within studio hours from 7:00 AM) help set a calm, energized tone for the day.'
      : 'Evening batches (within studio hours up to 8:00 PM) help unwind workday stiffness and restore calm.';

  const days: PracticeDayPlan[] = config.days.slice(0, 6).map((item, idx) => ({
    dayNumber: idx + 1,
    dayLabel: DAY_LABELS[idx] ?? `Day ${idx + 1}`,
    title: item.title,
    modality: item.modality,
    focus: item.focus,
    duration,
    movements: item.movements,
    coachingNote: item.note,
    // Strictly show Day 1 and Day 2 unlocked; Days 3-6 locked preview
    locked: idx >= 2,
  }));

  return {
    headline: config.headline,
    summary: `${config.summaryBase} Tailored for a ${input.experience.toLowerCase()} practitioner aiming for ${clampedDays} days a week. ${timeGuidance}`,
    recommendedInterest: config.recommendedInterest,
    recommendedBatch: input.preferredTime,
    days,
    disclaimer:
      'General wellness guidance, not medical advice. Consult your doctor if you have any health condition or injury.',
  };
}

/**
 * Generates a weekly practice preview with a calm ~1.2s skeleton loading state.
 * Optionally enhances summary and Day 1–2 notes via server-side /api/practice-plan
 * if GEMINI_API_KEY is configured, ALWAYS falling back silently to the local generator.
 */
export async function generatePracticePlan(
  input: PracticeFinderInput
): Promise<PracticePlanResult> {
  const localPlan = buildLocalPracticePlan(input);
  const startTime = Date.now();
  const MIN_SKELETON_MS = 1200;

  let enhancedPlan = localPlan;

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3500);

    const response = await fetch('/api/practice-plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        goal: input.goal,
        experience: input.experience,
        preferredTime: input.preferredTime,
        daysPerWeek: input.daysPerWeek,
        day1Title: localPlan.days[0]?.title,
        day1Focus: localPlan.days[0]?.focus,
        day2Title: localPlan.days[1]?.title,
        day2Focus: localPlan.days[1]?.focus,
      }),
    });

    window.clearTimeout(timeoutId);

    if (response.ok) {
      const data = (await response.json()) as {
        enhanced?: boolean;
        summary?: string;
        day1Tip?: string;
        day2Tip?: string;
      };

      if (data.enhanced) {
        enhancedPlan = {
          ...localPlan,
          summary: data.summary?.trim() ? data.summary.trim() : localPlan.summary,
          days: localPlan.days.map((d, index) => {
            if (index === 0 && data.day1Tip?.trim()) {
              return { ...d, coachingNote: data.day1Tip.trim() };
            }
            if (index === 1 && data.day2Tip?.trim()) {
              return { ...d, coachingNote: data.day2Tip.trim() };
            }
            return d;
          }),
        };
      }
    }
  } catch {
    // Silent fallback to localPlan — users never see a technical error
  }

  const elapsed = Date.now() - startTime;
  if (elapsed < MIN_SKELETON_MS) {
    await new Promise((resolve) => window.setTimeout(resolve, MIN_SKELETON_MS - elapsed));
  }

  return enhancedPlan;
}
