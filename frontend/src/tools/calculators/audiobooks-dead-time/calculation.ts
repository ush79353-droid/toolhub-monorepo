import {
  MODEL_NOTE,
  SPEED_COMPARE,
  type AudiobooksDeadTimeResult,
  type FieldOfInterest,
  type SpeedCompareRow,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

/** Format hours as "Xh Ym" / "X hours" / "Y minutes". */
export function formatHoursMinutes(hours: number): string {
  if (!Number.isFinite(hours) || hours < 0) return '0 minutes';
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (h === 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m === 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} ${m} minute${m === 1 ? '' : 's'}`;
}

export function toMinutes(value: number, unit: 'minutes' | 'hours'): number {
  return unit === 'hours' ? value * 60 : value;
}

export function toHours(value: number, unit: 'minutes' | 'hours'): number {
  return unit === 'minutes' ? value / 60 : value;
}

export function calculateDailyDeadTime(
  travel: number,
  chores: number,
  exercise: number,
  other: number
): number {
  const values = [travel, chores, exercise, other];
  if (values.some((v) => !Number.isFinite(v) || v < 0)) {
    throw new Error('Invalid activity duration');
  }
  return values.reduce((total, value) => total + value, 0);
}

export function calculateWeeklyDeadTimeHours(
  dailyMinutes: number,
  daysPerWeek: number
): number {
  if (
    !Number.isFinite(dailyMinutes) ||
    dailyMinutes < 0 ||
    !Number.isInteger(daysPerWeek) ||
    daysPerWeek < 1 ||
    daysPerWeek > 7
  ) {
    throw new Error('Invalid listening schedule');
  }
  return (dailyMinutes / 60) * daysPerWeek;
}

export function calculateMonthlyDeadTimeHours(weeklyHours: number): number {
  if (!Number.isFinite(weeklyHours) || weeklyHours < 0) {
    throw new Error('Invalid weekly hours');
  }
  return (weeklyHours * 52) / 12;
}

export function calculateYearlyDeadTimeHours(weeklyHours: number): number {
  if (!Number.isFinite(weeklyHours) || weeklyHours < 0) {
    throw new Error('Invalid weekly hours');
  }
  return weeklyHours * 52;
}

export function calculateEffectiveListeningHours(
  availableHours: number,
  efficiencyPercent: number
): number {
  if (
    !Number.isFinite(availableHours) ||
    availableHours < 0 ||
    !Number.isFinite(efficiencyPercent) ||
    efficiencyPercent <= 0 ||
    efficiencyPercent > 100
  ) {
    throw new Error('Invalid listening parameters');
  }
  return (availableHours * efficiencyPercent) / 100;
}

export function calculatePlaybackDurationHours(
  audiobookLengthHours: number,
  playbackSpeed: number
): number {
  if (
    !Number.isFinite(audiobookLengthHours) ||
    audiobookLengthHours <= 0 ||
    !Number.isFinite(playbackSpeed) ||
    playbackSpeed <= 0
  ) {
    throw new Error('Invalid playback settings');
  }
  return audiobookLengthHours / playbackSpeed;
}

export function calculateAudiobookEquivalents(
  effectiveHours: number,
  playbackSpeed: number,
  audiobookLengthHours: number
): number {
  if (
    !Number.isFinite(effectiveHours) ||
    effectiveHours < 0 ||
    !Number.isFinite(playbackSpeed) ||
    playbackSpeed <= 0 ||
    !Number.isFinite(audiobookLengthHours) ||
    audiobookLengthHours <= 0
  ) {
    throw new Error('Invalid audiobook settings');
  }
  return (effectiveHours * playbackSpeed) / audiobookLengthHours;
}

export function fractionalProgress(equivalents: number): number {
  if (!Number.isFinite(equivalents) || equivalents < 0) return 0;
  const frac = equivalents - Math.floor(equivalents);
  return Math.round(frac * 100);
}

export function listeningDaysPerAudiobook(
  audiobookLengthHours: number,
  effectiveDailyHours: number,
  playbackSpeed: number
): number | null {
  if (
    !Number.isFinite(audiobookLengthHours) ||
    audiobookLengthHours <= 0 ||
    !Number.isFinite(effectiveDailyHours) ||
    effectiveDailyHours <= 0 ||
    !Number.isFinite(playbackSpeed) ||
    playbackSpeed <= 0
  ) {
    return null;
  }
  return audiobookLengthHours / (effectiveDailyHours * playbackSpeed);
}

export function buildSpeedCompare(
  audiobookLengthHours: number
): SpeedCompareRow[] {
  return SPEED_COMPARE.map((speed) => {
    const playbackHours = calculatePlaybackDurationHours(
      audiobookLengthHours,
      speed
    );
    return {
      speed,
      playbackHours,
      formatted: formatHoursMinutes(playbackHours),
    };
  });
}

export function calculateAudiobooksDeadTime(args: {
  travelingMinutes: number;
  householdChoresMinutes: number;
  exerciseMinutes: number;
  otherMinutes: number;
  listeningDaysPerWeek: number;
  audiobookLengthHours: number;
  listeningEfficiency: number;
  playbackSpeed: number;
  fieldOfInterest: FieldOfInterest;
}): AudiobooksDeadTimeResult {
  const dailyDeadMinutes = calculateDailyDeadTime(
    args.travelingMinutes,
    args.householdChoresMinutes,
    args.exerciseMinutes,
    args.otherMinutes
  );
  const dailyDeadHours = dailyDeadMinutes / 60;
  const weeklyDeadHours = calculateWeeklyDeadTimeHours(
    dailyDeadMinutes,
    args.listeningDaysPerWeek
  );
  const monthlyDeadHours = calculateMonthlyDeadTimeHours(weeklyDeadHours);
  const yearlyDeadHours = calculateYearlyDeadTimeHours(weeklyDeadHours);

  const effectiveDailyHours = calculateEffectiveListeningHours(
    dailyDeadHours,
    args.listeningEfficiency
  );
  const effectiveWeeklyHours = calculateEffectiveListeningHours(
    weeklyDeadHours,
    args.listeningEfficiency
  );
  const effectiveMonthlyHours = calculateEffectiveListeningHours(
    monthlyDeadHours,
    args.listeningEfficiency
  );
  const effectiveYearlyHours = calculateEffectiveListeningHours(
    yearlyDeadHours,
    args.listeningEfficiency
  );

  const audiobookPlaybackDurationHours = calculatePlaybackDurationHours(
    args.audiobookLengthHours,
    args.playbackSpeed
  );

  const monthlyEquivalents = calculateAudiobookEquivalents(
    effectiveMonthlyHours,
    args.playbackSpeed,
    args.audiobookLengthHours
  );
  const yearlyEquivalents = calculateAudiobookEquivalents(
    effectiveYearlyHours,
    args.playbackSpeed,
    args.audiobookLengthHours
  );

  const daysPerBook = listeningDaysPerAudiobook(
    args.audiobookLengthHours,
    effectiveDailyHours,
    args.playbackSpeed
  );
  const calendarDaysPerBook =
    daysPerBook != null && args.listeningDaysPerWeek < 7
      ? (daysPerBook * 7) / args.listeningDaysPerWeek
      : daysPerBook;

  const explanation = buildExplanation({
    dailyDeadHours,
    monthlyEquivalents,
    yearlyEquivalents,
    efficiency: args.listeningEfficiency,
    speed: args.playbackSpeed,
    length: args.audiobookLengthHours,
  });

  return {
    dailyDeadMinutes,
    dailyDeadHours,
    weeklyDeadHours,
    monthlyDeadHours,
    yearlyDeadHours,
    listeningDaysPerWeek: args.listeningDaysPerWeek,
    efficiencyPercent: args.listeningEfficiency,
    playbackSpeed: args.playbackSpeed,
    audiobookLengthHours: args.audiobookLengthHours,
    audiobookPlaybackDurationHours,
    effectiveDailyHours,
    effectiveWeeklyHours,
    effectiveMonthlyHours,
    effectiveYearlyHours,
    monthlyEquivalents,
    yearlyEquivalents,
    fullAudiobooksPerMonth: Math.floor(monthlyEquivalents),
    fullAudiobooksPerYear: Math.floor(yearlyEquivalents),
    progressTowardNextMonth: fractionalProgress(monthlyEquivalents),
    progressTowardNextYear: fractionalProgress(yearlyEquivalents),
    listeningDaysPerBook: daysPerBook,
    calendarDaysPerBook,
    speedCompare: buildSpeedCompare(args.audiobookLengthHours),
    fieldOfInterest: args.fieldOfInterest,
    explanation,
    modelNote: MODEL_NOTE,
  };
}

function buildExplanation(opts: {
  dailyDeadHours: number;
  monthlyEquivalents: number;
  yearlyEquivalents: number;
  efficiency: number;
  speed: number;
  length: number;
}): string {
  if (opts.dailyDeadHours <= 0) {
    return 'Enter daily activity minutes to estimate reclaimable listening time. Never listen when it would reduce safety.';
  }
  return `With about ${formatHoursMinutes(opts.dailyDeadHours)} of potentially available daily time at ${opts.efficiency}% efficiency and ${opts.speed}× playback on a ${opts.length}-hour book, capacity is roughly ${round2(opts.monthlyEquivalents)} audiobook-equivalents per average month and ${round2(opts.yearlyEquivalents)} per 52-week year. Estimates only—not a completion guarantee.`;
}

export function formatResultSummary(
  result: AudiobooksDeadTimeResult,
  pageUrl: string
): string {
  return [
    'Audiobooks Calculator – Reclaim the Dead Time',
    'Omega Calculators',
    '',
    `Daily Dead Time: ${formatHoursMinutes(result.dailyDeadHours)}`,
    `Listening Days: ${result.listeningDaysPerWeek} days/week`,
    `Listening Efficiency: ${result.efficiencyPercent}%`,
    `Playback Speed: ${result.playbackSpeed}×`,
    `Audiobook Length: ${result.audiobookLengthHours} hours`,
    `Effective daily: ${formatHoursMinutes(result.effectiveDailyHours)}`,
    `Weekly: ${formatHoursMinutes(result.weeklyDeadHours)}`,
    `Monthly (avg): ${formatHoursMinutes(result.monthlyDeadHours)}`,
    `Yearly: ${formatHoursMinutes(result.yearlyDeadHours)}`,
    `Monthly Audiobooks: ${round2(result.monthlyEquivalents)}`,
    `Yearly Audiobooks: ${round2(result.yearlyEquivalents)}`,
    '',
    result.modelNote,
    '',
    pageUrl,
  ].join('\n');
}
