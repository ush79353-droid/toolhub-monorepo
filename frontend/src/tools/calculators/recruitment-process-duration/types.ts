/**
 * Recruitment Process Duration Calculator — screening + interviews + offer
 * workload in minutes, displayed in hours. Educational HR planning helper.
 */

export type TimeUnit = 'min' | 'h';

export type InterviewRoundCount = 1 | 2 | 3 | 4 | 5;

export const TIME_UNITS: readonly { id: TimeUnit; label: string }[] = [
  { id: 'min', label: 'min' },
  { id: 'h', label: 'h' },
];

export const INTERVIEW_ROUND_OPTIONS: readonly {
  count: InterviewRoundCount;
  label: string;
}[] = [
  { count: 1, label: 'One round' },
  { count: 2, label: 'Two rounds' },
  { count: 3, label: 'Three rounds' },
  { count: 4, label: 'Four rounds' },
  { count: 5, label: 'Five rounds' },
];

export const MODEL_NOTE =
  'All durations convert to minutes, then to hours (÷60). Screening, interview, and offer staffing groups are separate—per-person hours are stage-specific. Combined “total hours per recruiter” sums the three stage per-person figures as an allocated-role total, not a claim that the same person does every stage.';

export const DISCLAIMER =
  'Educational workload estimate only—not workforce scheduling, payroll, or legal advice. Actual hiring timelines vary by role and organization.';

export const GUIDANCE_NOTE =
  'Enter times and counts for screening, interviews, and offer discussion. Expand each section, then review total hours and per-person workload.';

export interface InterviewRoundInput {
  duration: string;
  durationUnit: TimeUnit;
  count: string;
}

export interface RecruitmentInput {
  screeningOpen: boolean;
  interviewOpen: boolean;
  offerOpen: boolean;
  totalsOpen: boolean;

  // Screening
  skillTime: string;
  skillTimeUnit: TimeUnit;
  skillApplicants: string;
  cvTime: string;
  cvTimeUnit: TimeUnit;
  cvApplicants: string;
  phoneTime: string;
  phoneTimeUnit: TimeUnit;
  phoneApplicants: string;
  otherTime: string;
  otherTimeUnit: TimeUnit;
  otherApplicants: string;
  screeningRecruiters: string;

  // Interview
  interviewRounds: InterviewRoundCount;
  rounds: InterviewRoundInput[];
  interviewers: string;

  // Offer
  referenceTime: string;
  referenceTimeUnit: TimeUnit;
  offerTime: string;
  offerTimeUnit: TimeUnit;
  offerCandidates: string;
  offerRecruiters: string;
}

export interface RecruitmentResult {
  screeningMinutes: number;
  screeningHours: number;
  screeningHoursPerRecruiter: number;
  skillMinutes: number;
  cvMinutes: number;
  phoneMinutes: number;
  otherMinutes: number;

  interviewMinutes: number;
  interviewHours: number;
  interviewHoursPerInterviewer: number;
  roundMinutes: number[];

  offerMinutes: number;
  offerHours: number;
  offerHoursPerRecruiter: number;
  averageMinutesPerCandidate: number;
  averageHoursPerCandidate: number;
  referenceMinutes: number;
  discussionMinutes: number;

  totalRecruitmentHours: number;
  /** Sum of stage per-person hours (allocated-role total). */
  combinedHoursPerPerson: number;

  totalApplicantsScreened: number;
  totalInterviews: number;
  offerCandidates: number;

  summaryLines: string[];
  modelNote: string;
  disclaimer: string;
}

export type RecruitmentFieldErrors = {
  form?: string;
  skillTime?: string;
  skillApplicants?: string;
  cvTime?: string;
  cvApplicants?: string;
  phoneTime?: string;
  phoneApplicants?: string;
  otherTime?: string;
  otherApplicants?: string;
  screeningRecruiters?: string;
  interviewers?: string;
  referenceTime?: string;
  offerTime?: string;
  offerCandidates?: string;
  offerRecruiters?: string;
  /** Per-round errors keyed as round0Duration, round0Count, … */
  [key: string]: string | undefined;
};

function emptyRound(): InterviewRoundInput {
  return { duration: '30', durationUnit: 'min', count: '5' };
}

export function createEmptyInput(): RecruitmentInput {
  return {
    screeningOpen: true,
    interviewOpen: true,
    offerOpen: true,
    totalsOpen: true,

    skillTime: '15',
    skillTimeUnit: 'min',
    skillApplicants: '20',
    cvTime: '10',
    cvTimeUnit: 'min',
    cvApplicants: '30',
    phoneTime: '20',
    phoneTimeUnit: 'min',
    phoneApplicants: '10',
    otherTime: '0',
    otherTimeUnit: 'min',
    otherApplicants: '0',
    screeningRecruiters: '2',

    interviewRounds: 2,
    rounds: [emptyRound(), emptyRound(), emptyRound(), emptyRound(), emptyRound()],
    interviewers: '3',

    referenceTime: '30',
    referenceTimeUnit: 'min',
    offerTime: '45',
    offerTimeUnit: 'min',
    offerCandidates: '3',
    offerRecruiters: '1',
  };
}

export function createBlankInput(): RecruitmentInput {
  const blankRound = (): InterviewRoundInput => ({
    duration: '',
    durationUnit: 'min',
    count: '',
  });
  return {
    ...createEmptyInput(),
    skillTime: '',
    skillApplicants: '',
    cvTime: '',
    cvApplicants: '',
    phoneTime: '',
    phoneApplicants: '',
    otherTime: '',
    otherApplicants: '',
    screeningRecruiters: '',
    interviewRounds: 1,
    rounds: [
      blankRound(),
      blankRound(),
      blankRound(),
      blankRound(),
      blankRound(),
    ],
    interviewers: '',
    referenceTime: '',
    offerTime: '',
    offerCandidates: '',
    offerRecruiters: '',
  };
}
