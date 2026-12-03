import {
  DAYS_PER_YEAR,
  MODEL_NOTE,
  SPEED_COMPARE,
  type ActivityBreakdownRow,
  type PodcastDeadTimeResult,
  type SpeedCompareRow,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

export function formatMinutesReadable(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '0 minutes';
  const m = Math.round(totalMinutes);
  const days = Math.floor(m / (60 * 24));
  const hours = Math.floor((m % (60 * 24)) / 60);
  const mins = m % 60;
  const parts: string[] = [];
  if (days > 0) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  if (hours > 0) parts.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (mins > 0 || parts.length === 0) {
    parts.push(`${mins} minute${mins === 1 ? '' : 's'}`);
  }
  return parts.join(' ');
}

export function toMinutes(value: number, unit: 'minutes' | 'hours'): number {
  return unit === 'hours' ? value * 60 : value;
}

export function calculateAvailableMinutes(
  parts: number[]
): number {
  if (parts.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Invalid activity duration');
  }
  return parts.reduce((a, b) => a + b, 0);
}

export function calculateEffectiveListeningMinutes(
  availableMinutes: number,
  efficiencyPercent: number
): number {
  if (
    !Number.isFinite(availableMinutes) ||
    availableMinutes < 0 ||
    !Number.isFinite(efficiencyPercent) ||
    efficiencyPercent <= 0 ||
    efficiencyPercent > 100
  ) {
    throw new Error('Invalid listening parameters');
  }
  return (availableMinutes * efficiencyPercent) / 100;
}

/**
 * Model: activity values are minutes on each listening day.
 * Weekly listening = effective per listening day × listening days/week.
 * Do not also multiply by 7.
 */
export function calculateWeeklyListeningMinutes(
  effectivePerListeningDay: number,
  daysPerWeek: number
): number {
  if (
    !Number.isFinite(effectivePerListeningDay) ||
    effectivePerListeningDay < 0 ||
    !Number.isInteger(daysPerWeek) ||
    daysPerWeek < 1 ||
    daysPerWeek > 7
  ) {
    throw new Error('Invalid listening schedule');
  }
  return effectivePerListeningDay * daysPerWeek;
}

export function calculateYearlyFromWeekly(weeklyMinutes: number): number {
  if (!Number.isFinite(weeklyMinutes) || weeklyMinutes < 0) {
    throw new Error('Invalid weekly minutes');
  }
  return (weeklyMinutes * DAYS_PER_YEAR) / 7;
}

export function calculateMonthlyFromYearly(yearlyMinutes: number): number {
  if (!Number.isFinite(yearlyMinutes) || yearlyMinutes < 0) {
    throw new Error('Invalid yearly minutes');
  }
  return yearlyMinutes / 12;
}

export function calculateContentMinutes(
  listeningMinutes: number,
  playbackSpeed: number
): number {
  if (
    !Number.isFinite(listeningMinutes) ||
    listeningMinutes < 0 ||
    !Number.isFinite(playbackSpeed) ||
    playbackSpeed <= 0
  ) {
    throw new Error('Invalid content parameters');
  }
  return listeningMinutes * playbackSpeed;
}

export function calculateEpisodeEquivalents(
  contentMinutes: number,
  episodeLengthMinutes: number
): number {
  if (
    !Number.isFinite(contentMinutes) ||
    contentMinutes < 0 ||
    !Number.isFinite(episodeLengthMinutes) ||
    episodeLengthMinutes <= 0
  ) {
    throw new Error('Invalid episode settings');
  }
  return contentMinutes / episodeLengthMinutes;
}

/**
 * For weekly content duration C at speed S:
 * actual playback time = C / S (= weekly listening minutes).
 * Saved vs 1× = C − C/S. Negative when S < 1.
 */
export function playbackTimeSavedMinutes(
  contentMinutes: number,
  playbackSpeed: number
): number {
  if (
    !Number.isFinite(contentMinutes) ||
    contentMinutes < 0 ||
    !Number.isFinite(playbackSpeed) ||
    playbackSpeed <= 0
  ) {
    throw new Error('Invalid savings parameters');
  }
  return contentMinutes - contentMinutes / playbackSpeed;
}

export function buildSpeedCompare(
  weeklyContentMinutes: number
): SpeedCompareRow[] {
  return SPEED_COMPARE.map((speed) => {
    const minutesForWeeklyContent = weeklyContentMinutes / speed;
    return {
      speed,
      minutesForWeeklyContent,
      formatted: formatMinutesReadable(minutesForWeeklyContent),
    };
  });
}

export function calculatePodcastDeadTime(args: {
  travelingMinutes: number;
  householdChoresMinutes: number;
  exerciseMinutes: number;
  otherMinutes: number;
  customMinutes: { id: string; label: string; minutes: number }[];
  listeningDaysPerWeek: number;
  episodeLengthMinutes: number;
  listeningEfficiency: number;
  playbackSpeed: number;
}): PodcastDeadTimeResult {
  const fixedParts = [
    args.travelingMinutes,
    args.householdChoresMinutes,
    args.exerciseMinutes,
    args.otherMinutes,
    ...args.customMinutes.map((c) => c.minutes),
  ];
  const availableMinutesPerDay = calculateAvailableMinutes(fixedParts);
  const effectiveListeningMinutesPerDay = calculateEffectiveListeningMinutes(
    availableMinutesPerDay,
    args.listeningEfficiency
  );

  const weeklyListeningMinutes = calculateWeeklyListeningMinutes(
    effectiveListeningMinutesPerDay,
    args.listeningDaysPerWeek
  );
  const yearlyListeningMinutes = calculateYearlyFromWeekly(
    weeklyListeningMinutes
  );
  const monthlyListeningMinutes = calculateMonthlyFromYearly(
    yearlyListeningMinutes
  );

  const weeklyContentMinutes = calculateContentMinutes(
    weeklyListeningMinutes,
    args.playbackSpeed
  );
  const monthlyContentMinutes = calculateContentMinutes(
    monthlyListeningMinutes,
    args.playbackSpeed
  );
  const yearlyContentMinutes = calculateContentMinutes(
    yearlyListeningMinutes,
    args.playbackSpeed
  );

  const weeklyEpisodeEquivalents = calculateEpisodeEquivalents(
    weeklyContentMinutes,
    args.episodeLengthMinutes
  );
  const monthlyEpisodeEquivalents = calculateEpisodeEquivalents(
    monthlyContentMinutes,
    args.episodeLengthMinutes
  );
  const yearlyEpisodeEquivalents = calculateEpisodeEquivalents(
    yearlyContentMinutes,
    args.episodeLengthMinutes
  );

  const activityBreakdown: ActivityBreakdownRow[] = [
    { id: 'traveling', label: 'Traveling', minutes: args.travelingMinutes },
    {
      id: 'chores',
      label: 'Household chores',
      minutes: args.householdChoresMinutes,
    },
    { id: 'exercise', label: 'Exercising', minutes: args.exerciseMinutes },
    { id: 'other', label: 'Other', minutes: args.otherMinutes },
    ...args.customMinutes.map((c) => ({
      id: c.id,
      label: c.label,
      minutes: c.minutes,
    })),
  ].filter((r) => r.minutes > 0);

  const overDayWarning = availableMinutesPerDay > 24 * 60;

  const explanation =
    availableMinutesPerDay <= 0
      ? 'Enter daily activity time to estimate potential podcast listening. Never listen when it would reduce safety.'
      : `With about ${formatMinutesReadable(availableMinutesPerDay)} available per listening day at ${args.listeningEfficiency}% efficiency and ${args.playbackSpeed}× playback on ${args.episodeLengthMinutes}-minute episodes, you could consume roughly ${round2(weeklyEpisodeEquivalents)} episode-equivalents per week (${Math.floor(weeklyEpisodeEquivalents)} complete). Estimates only—not a productivity guarantee.`;

  return {
    availableMinutesPerDay: round4(availableMinutesPerDay),
    effectiveListeningMinutesPerDay: round4(effectiveListeningMinutesPerDay),
    listeningDaysPerWeek: args.listeningDaysPerWeek,
    efficiencyPercent: args.listeningEfficiency,
    playbackSpeed: args.playbackSpeed,
    episodeLengthMinutes: args.episodeLengthMinutes,
    weeklyListeningMinutes: round4(weeklyListeningMinutes),
    monthlyListeningMinutes: round4(monthlyListeningMinutes),
    yearlyListeningMinutes: round4(yearlyListeningMinutes),
    weeklyContentMinutes: round4(weeklyContentMinutes),
    monthlyContentMinutes: round4(monthlyContentMinutes),
    yearlyContentMinutes: round4(yearlyContentMinutes),
    weeklyEpisodeEquivalents: round4(weeklyEpisodeEquivalents),
    monthlyEpisodeEquivalents: round4(monthlyEpisodeEquivalents),
    yearlyEpisodeEquivalents: round4(yearlyEpisodeEquivalents),
    weeklyCompleteEpisodes: Math.floor(weeklyEpisodeEquivalents),
    monthlyCompleteEpisodes: Math.floor(monthlyEpisodeEquivalents),
    yearlyCompleteEpisodes: Math.floor(yearlyEpisodeEquivalents),
    playbackTimeSavedMinutesWeekly: round4(
      playbackTimeSavedMinutes(weeklyContentMinutes, args.playbackSpeed)
    ),
    activityBreakdown,
    speedCompare: buildSpeedCompare(weeklyContentMinutes),
    overDayWarning,
    explanation,
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: PodcastDeadTimeResult,
  pageUrl: string
): string {
  return [
    'Podcast Calculator – Kill Your Dead Time',
    'Omega Calculators',
    '',
    `Available / day: ${formatMinutesReadable(result.availableMinutesPerDay)}`,
    `Effective / day: ${formatMinutesReadable(result.effectiveListeningMinutesPerDay)}`,
    `Efficiency: ${result.efficiencyPercent}%`,
    `Playback: ${result.playbackSpeed}×`,
    `Episode length: ${result.episodeLengthMinutes} min`,
    `Weekly listening: ${formatMinutesReadable(result.weeklyListeningMinutes)}`,
    `Weekly content: ${formatMinutesReadable(result.weeklyContentMinutes)}`,
    `Weekly episodes (complete): ${result.weeklyCompleteEpisodes}`,
    `Weekly episode equivalents: ${round2(result.weeklyEpisodeEquivalents)}`,
    `Playback delta vs 1× (weekly content): ${formatMinutesReadable(Math.abs(result.playbackTimeSavedMinutesWeekly))}${result.playbackTimeSavedMinutesWeekly < 0 ? ' extra' : ' saved'}`,
    '',
    result.modelNote,
    '',
    pageUrl,
  ].join('\n');
}
