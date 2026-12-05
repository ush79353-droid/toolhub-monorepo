/**
 * New Year's Resolutions Calculator — measurable goal planning (not medical advice).
 */

export const MODEL_NOTE =
  'Targets divide the absolute goal difference across the calendar-day span between start and completion dates (daily = Δ/days, weekly = Δ/(days/7), monthly = Δ/(days/30.436875)). Progress uses movement from start toward target. Planning estimates only—not guarantees.';

export const DISCLAIMER =
  'Educational goal-planning tool only. Not medical, financial, or professional advice. Weight and health goals are mathematical schedules—consult qualified professionals for personal health decisions.';

export const GUIDANCE_NOTE =
  'Choose a category, name your resolution, set start/target values and dates, then review daily/weekly/monthly effort and a generated schedule.';

export type ResolutionCategoryId =
  | 'health-fitness'
  | 'weight-loss'
  | 'exercise'
  | 'education'
  | 'personal-development'
  | 'finance'
  | 'career'
  | 'productivity'
  | 'relationships'
  | 'lifestyle'
  | 'other';

export type PlanningMode = 'simple' | 'daily' | 'weekly' | 'monthly';

export type GoalDirection = 'increase' | 'decrease';

export interface CategoryDef {
  id: ResolutionCategoryId;
  label: string;
  direction: GoalDirection;
  defaultUnit: string;
  startLabel: string;
  targetLabel: string;
  progressLabel: string;
  /** Hint shown under unit field. */
  unitHint: string;
}

export const CATEGORIES: readonly CategoryDef[] = [
  {
    id: 'health-fitness',
    label: 'Health & Fitness',
    direction: 'increase',
    defaultUnit: 'sessions',
    startLabel: 'Current level / sessions done',
    targetLabel: 'Target sessions / score',
    progressLabel: 'Progress so far',
    unitHint: 'e.g. workouts completed, steps (thousands)',
  },
  {
    id: 'weight-loss',
    label: 'Weight Loss',
    direction: 'decrease',
    defaultUnit: 'kg',
    startLabel: 'Starting weight',
    targetLabel: 'Target weight',
    progressLabel: 'Current weight',
    unitHint: 'kg or lb — planning estimate, not medical advice',
  },
  {
    id: 'exercise',
    label: 'Exercise',
    direction: 'increase',
    defaultUnit: 'sessions',
    startLabel: 'Sessions already completed',
    targetLabel: 'Target total sessions',
    progressLabel: 'Sessions completed so far',
    unitHint: 'Total sessions in the planning window',
  },
  {
    id: 'education',
    label: 'Education',
    direction: 'increase',
    defaultUnit: 'books',
    startLabel: 'Already completed',
    targetLabel: 'Target amount',
    progressLabel: 'Progress so far',
    unitHint: 'books, courses, or study hours',
  },
  {
    id: 'personal-development',
    label: 'Personal Development',
    direction: 'increase',
    defaultUnit: 'hours',
    startLabel: 'Hours / practices done',
    targetLabel: 'Target hours / practices',
    progressLabel: 'Progress so far',
    unitHint: 'hours of practice, journal entries, etc.',
  },
  {
    id: 'finance',
    label: 'Finance & Savings',
    direction: 'increase',
    defaultUnit: 'USD',
    startLabel: 'Current savings',
    targetLabel: 'Target savings',
    progressLabel: 'Saved so far',
    unitHint: 'Currency amount (denomination label only)',
  },
  {
    id: 'career',
    label: 'Career',
    direction: 'increase',
    defaultUnit: 'milestones',
    startLabel: 'Milestones done',
    targetLabel: 'Target milestones',
    progressLabel: 'Progress so far',
    unitHint: 'applications, certifications, projects',
  },
  {
    id: 'productivity',
    label: 'Productivity',
    direction: 'increase',
    defaultUnit: 'tasks',
    startLabel: 'Tasks completed',
    targetLabel: 'Target tasks',
    progressLabel: 'Progress so far',
    unitHint: 'tasks or deep-work hours',
  },
  {
    id: 'relationships',
    label: 'Relationships',
    direction: 'increase',
    defaultUnit: 'activities',
    startLabel: 'Activities done',
    targetLabel: 'Target activities',
    progressLabel: 'Progress so far',
    unitHint: 'calls, visits, shared activities',
  },
  {
    id: 'lifestyle',
    label: 'Lifestyle',
    direction: 'increase',
    defaultUnit: 'habits',
    startLabel: 'Current streak / count',
    targetLabel: 'Target count',
    progressLabel: 'Progress so far',
    unitHint: 'habit check-ins or days practiced',
  },
  {
    id: 'other',
    label: 'Other',
    direction: 'increase',
    defaultUnit: 'units',
    startLabel: 'Starting value',
    targetLabel: 'Target value',
    progressLabel: 'Current progress',
    unitHint: 'Any measurable unit',
  },
];

export interface NewYearsResolutionsInput {
  categoryId: ResolutionCategoryId;
  name: string;
  description: string;
  startValue: string;
  targetValue: string;
  currentValue: string;
  unit: string;
  startDate: string;
  endDate: string;
  planningMode: PlanningMode;
}

export interface ScheduleRow {
  index: number;
  label: string;
  periodTarget: number;
  cumulative: number;
}

export interface NewYearsResolutionsResult {
  categoryId: ResolutionCategoryId;
  categoryLabel: string;
  name: string;
  description: string;
  unit: string;
  direction: GoalDirection;
  startValue: number;
  targetValue: number;
  currentValue: number;
  goalDifference: number;
  remainingAmount: number;
  progressCompleted: number;
  progressPercent: number;
  startDateIso: string;
  endDateIso: string;
  startDateLabel: string;
  endDateLabel: string;
  remainingDays: number;
  remainingWeeks: number;
  remainingMonths: number;
  dailyTarget: number;
  weeklyTarget: number;
  monthlyTarget: number;
  planningMode: PlanningMode;
  schedule: ScheduleRow[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ResolutionsFieldErrors = {
  form?: string;
  categoryId?: string;
  name?: string;
  startValue?: string;
  targetValue?: string;
  currentValue?: string;
  unit?: string;
  startDate?: string;
  endDate?: string;
  planningMode?: string;
};

export function categoryById(id: ResolutionCategoryId): CategoryDef {
  return CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[CATEGORIES.length - 1]!;
}

export function localTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Default window: today → Dec 31 of current year (or next year if past Dec 31). */
export function defaultEndIso(today = localTodayIso()): string {
  const y = Number(today.slice(0, 4));
  const end = `${y}-12-31`;
  if (today > end) return `${y + 1}-12-31`;
  return end;
}

export function createEmptyInput(
  today = localTodayIso()
): NewYearsResolutionsInput {
  const cat = categoryById('finance');
  return {
    categoryId: cat.id,
    name: 'Save for the new year',
    description: '',
    startValue: '0',
    targetValue: '3600',
    currentValue: '0',
    unit: cat.defaultUnit,
    startDate: today,
    endDate: defaultEndIso(today),
    planningMode: 'monthly',
  };
}

export function createBlankInput(): NewYearsResolutionsInput {
  return {
    categoryId: 'finance',
    name: '',
    description: '',
    startValue: '',
    targetValue: '',
    currentValue: '',
    unit: '',
    startDate: '',
    endDate: '',
    planningMode: 'monthly',
  };
}
