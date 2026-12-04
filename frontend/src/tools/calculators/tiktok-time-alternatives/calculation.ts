import {
  ACTIVITY_MET,
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  DISCLAIMER,
  LANGUAGE_HOUR_BENCHMARK,
  LB_PER_KG,
  MODEL_NOTE,
  type ActivityType,
  type LanguageDifficulty,
  type TimeUnit,
  type TikTokTimeResult,
  type UsageFrequency,
  type WeightUnit,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function convertToMinutes(value: number, unit: TimeUnit): number {
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
  }
}

export function toKg(weight: number, unit: WeightUnit): number {
  return unit === 'kg' ? weight : weight / LB_PER_KG;
}

export function formatDurationMinutes(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes < 0) return '—';
  const mins = Math.round(totalMinutes);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h <= 0) return `${m} min`;
  if (m === 0) return `${h} h`;
  return `${h} h ${m} min`;
}

export function normalizeDailyMinutes(args: {
  sessions: number;
  frequency: UsageFrequency;
  sessionMinutes: number;
}): number {
  const { sessions, frequency, sessionMinutes } = args;
  const block = sessions * sessionMinutes;
  switch (frequency) {
    case 'daily':
      return block;
    case 'weekly':
      return block / 7;
    case 'monthly':
      return block / DAYS_PER_MONTH;
  }
}

export function expandTikTokTime(dailyMinutes: number): {
  dailyMinutes: number;
  weeklyMinutes: number;
  monthlyMinutes: number;
  yearlyMinutes: number;
  yearlyHours: number;
} {
  return {
    dailyMinutes,
    weeklyMinutes: dailyMinutes * 7,
    monthlyMinutes: dailyMinutes * DAYS_PER_MONTH,
    yearlyMinutes: dailyMinutes * DAYS_PER_YEAR,
    yearlyHours: (dailyMinutes * DAYS_PER_YEAR) / 60,
  };
}

export function calculateLanguageStudy(args: {
  dailyMinutes: number;
  difficulty: LanguageDifficulty;
}): {
  languageStudyHoursYear: number;
  languageBenchmarkHours: number;
  languageProgressPercent: number;
  languageDailyMinutes: number;
} {
  const yearlyHours = (args.dailyMinutes * DAYS_PER_YEAR) / 60;
  const benchmark = LANGUAGE_HOUR_BENCHMARK[args.difficulty];
  return {
    languageDailyMinutes: args.dailyMinutes,
    languageStudyHoursYear: yearlyHours,
    languageBenchmarkHours: benchmark,
    languageProgressPercent: Math.min(100, (yearlyHours / benchmark) * 100),
  };
}

/** ACSM-style: kcal/min ≈ MET × 3.5 × kg / 200 */
export function calculateActivityCalories(
  dailyMinutes: number,
  weightKg: number,
  activity: ActivityType
): {
  met: number;
  caloriesDaily: number;
  caloriesWeekly: number;
  caloriesYearly: number;
  illustrativeKgYear: number;
} {
  const met = ACTIVITY_MET[activity];
  const caloriesDaily = (met * 3.5 * weightKg) / 200 * dailyMinutes;
  const caloriesWeekly = caloriesDaily * 7;
  const caloriesYearly = caloriesDaily * DAYS_PER_YEAR;
  // Rough ~7700 kcal ≈ 1 kg adipose energy equivalent (illustrative only)
  const illustrativeKgYear = caloriesYearly / 7700;
  return {
    met,
    caloriesDaily,
    caloriesWeekly,
    caloriesYearly,
    illustrativeKgYear,
  };
}

export function calculateAlternativeVideos(
  availableMinutes: number,
  averageDuration: number
): number {
  if (!(averageDuration > 0)) throw new Error('Invalid video duration');
  return availableMinutes / averageDuration;
}

export function calculateAlternativePodcasts(
  availableMinutes: number,
  averageDuration: number
): number {
  if (!(averageDuration > 0)) throw new Error('Invalid podcast duration');
  return availableMinutes / averageDuration;
}

export function calculateReadingPages(
  availableMinutes: number,
  pagesPerHour: number
): number {
  if (!(pagesPerHour > 0)) throw new Error('Invalid reading speed');
  return (availableMinutes * pagesPerHour) / 60;
}

export function calculateTikTokTimeAlternatives(args: {
  sessions: number;
  frequency: UsageFrequency;
  sessionDuration: number;
  durationUnit: TimeUnit;
  language: string;
  difficulty: LanguageDifficulty;
  activity: ActivityType;
  weight: number;
  weightUnit: WeightUnit;
  averageVideoMinutes: number;
  averagePodcastMinutes: number;
  readingPagesPerHour: number;
}): TikTokTimeResult {
  const sessionMinutes = convertToMinutes(
    args.sessionDuration,
    args.durationUnit
  );
  const daily = normalizeDailyMinutes({
    sessions: args.sessions,
    frequency: args.frequency,
    sessionMinutes,
  });
  const times = expandTikTokTime(daily);
  const language = calculateLanguageStudy({
    dailyMinutes: daily,
    difficulty: args.difficulty,
  });
  const weightKg = toKg(args.weight, args.weightUnit);
  const fitness = calculateActivityCalories(daily, weightKg, args.activity);
  const videosDaily = calculateAlternativeVideos(
    daily,
    args.averageVideoMinutes
  );
  const podcastsDaily = calculateAlternativePodcasts(
    daily,
    args.averagePodcastMinutes
  );
  const readingPagesDaily = calculateReadingPages(
    daily,
    args.readingPagesPerHour
  );
  // Rough books/year assuming ~250 pages/book
  const booksPerYear = (readingPagesDaily * DAYS_PER_YEAR) / 250;

  return {
    dailyMinutes: round2(times.dailyMinutes),
    weeklyMinutes: round2(times.weeklyMinutes),
    monthlyMinutes: round2(times.monthlyMinutes),
    yearlyMinutes: round2(times.yearlyMinutes),
    yearlyHours: round2(times.yearlyHours),
    dailyLabel: formatDurationMinutes(times.dailyMinutes),
    weeklyLabel: formatDurationMinutes(times.weeklyMinutes),
    monthlyLabel: formatDurationMinutes(times.monthlyMinutes),
    yearlyLabel: formatDurationMinutes(times.yearlyMinutes),
    language: args.language,
    difficulty: args.difficulty,
    languageBenchmarkHours: language.languageBenchmarkHours,
    languageStudyHoursYear: round2(language.languageStudyHoursYear),
    languageProgressPercent: round1(language.languageProgressPercent),
    languageDailyMinutes: round2(language.languageDailyMinutes),
    activity: args.activity,
    met: fitness.met,
    weightKg: round2(weightKg),
    caloriesDaily: Math.round(fitness.caloriesDaily),
    caloriesWeekly: Math.round(fitness.caloriesWeekly),
    caloriesYearly: Math.round(fitness.caloriesYearly),
    illustrativeKgYear: round2(fitness.illustrativeKgYear),
    videosDaily: round2(videosDaily),
    podcastsDaily: round2(podcastsDaily),
    readingPagesDaily: round2(readingPagesDaily),
    booksPerYear: round2(booksPerYear),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: TikTokTimeResult,
  pageUrl: string
): string {
  return [
    'TikTok Time Alternatives Calculator — Omega Calculators',
    '',
    `Daily TikTok time: ${result.dailyLabel} (${result.dailyMinutes} min)`,
    `Weekly: ${result.weeklyLabel}`,
    `Monthly (avg): ${result.monthlyLabel}`,
    `Yearly: ${result.yearlyLabel} (~${result.yearlyHours} h)`,
    '',
    `Language (${result.language}, ${result.difficulty}): ~${result.languageStudyHoursYear} h/year (~${result.languageProgressPercent}% of ${result.languageBenchmarkHours} h benchmark)`,
    `Activity (${result.activity}, MET ${result.met}): ~${result.caloriesDaily} kcal/day, ~${result.caloriesYearly} kcal/year`,
    `Illustrative energy equiv.: ~${result.illustrativeKgYear} kg/year (not guaranteed loss)`,
    '',
    `Alt videos/day: ~${result.videosDaily}`,
    `Alt podcasts/day: ~${result.podcastsDaily}`,
    `Reading: ~${result.readingPagesDaily} pages/day (~${result.booksPerYear} books/year @ 250 pp)`,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
