/**
 * English Learning Time Calculator — CEFR planning estimates (not official mandates).
 */

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type CurrentLevel = 'preA1' | CefrLevel;
export type HourProfile = 'lower' | 'typical' | 'higher';
export type DurationUnit = 'minutes' | 'hours';
export type LearningEmphasis =
  | 'general'
  | 'speaking'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'exam'
  | 'business';

export const CEFR_LEVELS: readonly CefrLevel[] = [
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
];

export const CEFR_LABELS: Record<CefrLevel, string> = {
  A1: 'A1 — Beginner',
  A2: 'A2 — Elementary',
  B1: 'B1 — Intermediate',
  B2: 'B2 — Upper Intermediate',
  C1: 'C1 — Advanced',
  C2: 'C2 — Proficient',
};

export const CURRENT_LEVEL_LABELS: Record<CurrentLevel, string> = {
  preA1: 'Absolute Beginner / Pre-A1',
  ...CEFR_LABELS,
};

export const HOUR_PROFILE_LABELS: Record<HourProfile, string> = {
  lower: 'Lower-hour estimate',
  typical: 'Typical estimate',
  higher: 'Higher-hour estimate',
};

export const EMPHASIS_LABELS: Record<LearningEmphasis, string> = {
  general: 'General English',
  speaking: 'Speaking',
  listening: 'Listening',
  reading: 'Reading',
  writing: 'Writing',
  exam: 'Exam preparation',
  business: 'Business English',
};

/** Cambridge-style abbreviations (historical/common labels; not required exams). */
export const TRANSITION_EXAM_HINT: Record<string, string> = {
  'A1-A2': 'KET / A2 Key',
  'A2-B1': 'PET / B1 Preliminary',
  'B1-B2': 'FCE / B2 First',
  'B2-C1': 'CAE / C1 Advanced',
  'C1-C2': 'CPE / C2 Proficiency',
};

export interface StudyAllocation {
  vocabulary: number;
  grammar: number;
  listening: number;
  speaking: number;
  reading: number;
  writing: number;
  review: number;
}

export interface EnglishLearningTimeInput {
  lessonDuration: string;
  lessonUnit: DurationUnit;
  lessonsPerWeek: string;
  showSelfStudy: boolean;
  selfHoursPerDay: string;
  selfDaysPerWeek: string;
  conversationHoursPerWeek: string;
  practiceHoursPerWeek: string;
  hourProfile: HourProfile;
  currentLevel: CurrentLevel;
  targetLevel: CefrLevel;
  progressPercent: string;
  startDate: string;
  showBreaks: boolean;
  breakWeeksPerYear: string;
  vacationWeeks: string;
  missedWeeks: string;
  showReverse: boolean;
  targetDate: string;
  studyDaysPerWeek: string;
  showIntensity: boolean;
  lightHours: string;
  regularHours: string;
  intensiveHours: string;
  veryIntensiveHours: string;
  showPlan: boolean;
  emphasis: LearningEmphasis;
  allocation: StudyAllocation;
}

export interface TransitionEstimate {
  from: CurrentLevel | CefrLevel;
  to: CefrLevel;
  label: string;
  examHint: string;
  hours: number;
  weeksExact: number | null;
  weeksCeil: number | null;
}

export interface IntensityRow {
  name: string;
  weeklyHours: number;
  weeksExact: number;
  weeksCeil: number;
  monthsApprox: number;
  completionDate: string | null;
}

export interface EnglishLearningTimeResult {
  lessonHoursWeekly: number;
  selfHoursWeekly: number;
  conversationHoursWeekly: number;
  practiceHoursWeekly: number;
  totalWeeklyHours: number;
  hourProfile: HourProfile;
  currentLevel: CurrentLevel;
  targetLevel: CefrLevel;
  remainingHours: number;
  progressPercent: number;
  levelMessage: string | null;
  weeksExact: number | null;
  weeksCeil: number | null;
  monthsApprox: number | null;
  yearsApprox: number | null;
  activeStudyWeeks: number | null;
  calendarWeeks: number | null;
  startDate: string;
  completionDate: string | null;
  reverseWeeklyHours: number | null;
  dailyHours: number | null;
  dailyMinutes: number | null;
  transitions: TransitionEstimate[];
  intensity: IntensityRow[];
  allocation: StudyAllocation;
  allocationHours: Record<keyof StudyAllocation, number>;
  explanation: string;
  formulaSteps: string[];
  warnings: string[];
}

export type EnglishLearningTimeFieldErrors = {
  form?: string;
  lessonDuration?: string;
  lessonsPerWeek?: string;
  selfHoursPerDay?: string;
  selfDaysPerWeek?: string;
  conversationHoursPerWeek?: string;
  practiceHoursPerWeek?: string;
  progressPercent?: string;
  startDate?: string;
  breakWeeksPerYear?: string;
  vacationWeeks?: string;
  missedWeeks?: string;
  targetDate?: string;
  studyDaysPerWeek?: string;
  lightHours?: string;
  regularHours?: string;
  intensiveHours?: string;
  veryIntensiveHours?: string;
  allocation?: string;
};

export function todayIsoLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function defaultAllocation(emphasis: LearningEmphasis): StudyAllocation {
  switch (emphasis) {
    case 'speaking':
      return {
        vocabulary: 15,
        grammar: 10,
        listening: 15,
        speaking: 35,
        reading: 10,
        writing: 5,
        review: 10,
      };
    case 'listening':
      return {
        vocabulary: 15,
        grammar: 10,
        listening: 35,
        speaking: 15,
        reading: 10,
        writing: 5,
        review: 10,
      };
    case 'reading':
      return {
        vocabulary: 15,
        grammar: 10,
        listening: 10,
        speaking: 10,
        reading: 35,
        writing: 10,
        review: 10,
      };
    case 'writing':
      return {
        vocabulary: 10,
        grammar: 20,
        listening: 10,
        speaking: 10,
        reading: 15,
        writing: 25,
        review: 10,
      };
    case 'exam':
      return {
        vocabulary: 15,
        grammar: 20,
        listening: 15,
        speaking: 15,
        reading: 15,
        writing: 15,
        review: 5,
      };
    case 'business':
      return {
        vocabulary: 20,
        grammar: 10,
        listening: 15,
        speaking: 25,
        reading: 15,
        writing: 10,
        review: 5,
      };
    default:
      return {
        vocabulary: 15,
        grammar: 15,
        listening: 15,
        speaking: 20,
        reading: 15,
        writing: 10,
        review: 10,
      };
  }
}

export function createEmptyInput(now = new Date()): EnglishLearningTimeInput {
  return {
    lessonDuration: '1.5',
    lessonUnit: 'hours',
    lessonsPerWeek: '4',
    showSelfStudy: false,
    selfHoursPerDay: '0.5',
    selfDaysPerWeek: '5',
    conversationHoursPerWeek: '1',
    practiceHoursPerWeek: '1',
    hourProfile: 'typical',
    currentLevel: 'A1',
    targetLevel: 'B2',
    progressPercent: '0',
    startDate: todayIsoLocal(now),
    showBreaks: false,
    breakWeeksPerYear: '4',
    vacationWeeks: '0',
    missedWeeks: '0',
    showReverse: false,
    targetDate: '',
    studyDaysPerWeek: '6',
    showIntensity: true,
    lightHours: '3',
    regularHours: '6',
    intensiveHours: '12',
    veryIntensiveHours: '20',
    showPlan: false,
    emphasis: 'general',
    allocation: defaultAllocation('general'),
  };
}

export function createBlankInput(now = new Date()): EnglishLearningTimeInput {
  return {
    ...createEmptyInput(now),
    lessonDuration: '',
    lessonsPerWeek: '',
    selfHoursPerDay: '',
    selfDaysPerWeek: '',
    conversationHoursPerWeek: '',
    practiceHoursPerWeek: '',
    progressPercent: '',
    targetDate: '',
    studyDaysPerWeek: '',
  };
}
