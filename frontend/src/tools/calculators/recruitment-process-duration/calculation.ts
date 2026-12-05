import {
  DISCLAIMER,
  MODEL_NOTE,
  type RecruitmentInput,
  type RecruitmentResult,
  type TimeUnit,
} from './types';

export function toMinutes(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    throw new Error('Invalid duration');
  }
  return unit === 'h' ? value * 60 : value;
}

export function minutesToHours(minutes: number): number {
  return minutes / 60;
}

export function formatHours(hours: number): string {
  const rounded = Math.round(hours * 100) / 100;
  return `${rounded.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} hrs`;
}

export function screeningMinutes(input: {
  skillTime: number;
  skillUnit: TimeUnit;
  skillApplicants: number;
  cvTime: number;
  cvUnit: TimeUnit;
  cvApplicants: number;
  phoneTime: number;
  phoneUnit: TimeUnit;
  phoneApplicants: number;
  otherTime: number;
  otherUnit: TimeUnit;
  otherApplicants: number;
}): {
  total: number;
  skill: number;
  cv: number;
  phone: number;
  other: number;
} {
  const skill =
    toMinutes(input.skillTime, input.skillUnit) * input.skillApplicants;
  const cv = toMinutes(input.cvTime, input.cvUnit) * input.cvApplicants;
  const phone =
    toMinutes(input.phoneTime, input.phoneUnit) * input.phoneApplicants;
  const other =
    toMinutes(input.otherTime, input.otherUnit) * input.otherApplicants;
  return { total: skill + cv + phone + other, skill, cv, phone, other };
}

export function interviewMinutes(
  rounds: readonly { duration: number; unit: TimeUnit; count: number }[]
): { total: number; perRound: number[] } {
  const perRound = rounds.map(
    (r) => toMinutes(r.duration, r.unit) * r.count
  );
  return {
    total: perRound.reduce((a, b) => a + b, 0),
    perRound,
  };
}

export function offerMinutes(input: {
  referenceTime: number;
  referenceUnit: TimeUnit;
  offerTime: number;
  offerUnit: TimeUnit;
  candidates: number;
}): {
  total: number;
  reference: number;
  discussion: number;
  averagePerCandidate: number;
} {
  const reference = toMinutes(input.referenceTime, input.referenceUnit);
  const discussion = toMinutes(input.offerTime, input.offerUnit);
  const averagePerCandidate = reference + discussion;
  return {
    reference: reference * input.candidates,
    discussion: discussion * input.candidates,
    total: averagePerCandidate * input.candidates,
    averagePerCandidate,
  };
}

export function hoursPerPerson(totalHours: number, people: number): number {
  if (!(people > 0)) throw new Error('People must be positive');
  return totalHours / people;
}

function parseNonNeg(raw: string): number {
  const n = Number(String(raw).trim());
  if (!Number.isFinite(n) || n < 0) throw new Error('Invalid number');
  return n;
}

function parseNonNegInt(raw: string): number {
  const n = parseNonNeg(raw);
  if (!Number.isInteger(n)) throw new Error('Must be integer');
  return n;
}

function parsePositiveInt(raw: string): number {
  const n = parseNonNegInt(raw);
  if (n <= 0) throw new Error('Must be positive');
  return n;
}

export function calculateRecruitment(
  input: RecruitmentInput
): RecruitmentResult {
  const screen = screeningMinutes({
    skillTime: parseNonNeg(input.skillTime),
    skillUnit: input.skillTimeUnit,
    skillApplicants: parseNonNegInt(input.skillApplicants),
    cvTime: parseNonNeg(input.cvTime),
    cvUnit: input.cvTimeUnit,
    cvApplicants: parseNonNegInt(input.cvApplicants),
    phoneTime: parseNonNeg(input.phoneTime),
    phoneUnit: input.phoneTimeUnit,
    phoneApplicants: parseNonNegInt(input.phoneApplicants),
    otherTime: parseNonNeg(input.otherTime),
    otherUnit: input.otherTimeUnit,
    otherApplicants: parseNonNegInt(input.otherApplicants),
  });

  const screeningRecruiters = parsePositiveInt(input.screeningRecruiters);
  const screeningHours = minutesToHours(screen.total);
  const screeningHoursPerRecruiter = hoursPerPerson(
    screeningHours,
    screeningRecruiters
  );

  const activeRounds = input.rounds.slice(0, input.interviewRounds).map((r) => ({
    duration: parseNonNeg(r.duration),
    unit: r.durationUnit,
    count: parseNonNegInt(r.count),
  }));
  const interview = interviewMinutes(activeRounds);
  const interviewers = parsePositiveInt(input.interviewers);
  const interviewHours = minutesToHours(interview.total);
  const interviewHoursPerInterviewer = hoursPerPerson(
    interviewHours,
    interviewers
  );

  const offerCandidates = parseNonNegInt(input.offerCandidates);
  const offer = offerMinutes({
    referenceTime: parseNonNeg(input.referenceTime),
    referenceUnit: input.referenceTimeUnit,
    offerTime: parseNonNeg(input.offerTime),
    offerUnit: input.offerTimeUnit,
    candidates: offerCandidates,
  });
  const offerRecruiters = parsePositiveInt(input.offerRecruiters);
  const offerHours = minutesToHours(offer.total);
  const offerHoursPerRecruiter = hoursPerPerson(offerHours, offerRecruiters);

  const totalRecruitmentHours =
    screeningHours + interviewHours + offerHours;
  const combinedHoursPerPerson =
    screeningHoursPerRecruiter +
    interviewHoursPerInterviewer +
    offerHoursPerRecruiter;

  const totalApplicantsScreened =
    parseNonNegInt(input.skillApplicants) +
    parseNonNegInt(input.cvApplicants) +
    parseNonNegInt(input.phoneApplicants) +
    parseNonNegInt(input.otherApplicants);

  const totalInterviews = activeRounds.reduce((a, r) => a + r.count, 0);

  const summaryLines = [
    `Total screening: ${formatHours(screeningHours)} (${formatHours(screeningHoursPerRecruiter)} / screening recruiter)`,
    `Total interviews: ${formatHours(interviewHours)} (${formatHours(interviewHoursPerInterviewer)} / interviewer)`,
    `Total offer discussion: ${formatHours(offerHours)} (${formatHours(offerHoursPerRecruiter)} / offer recruiter)`,
    `Total recruitment hours: ${formatHours(totalRecruitmentHours)}`,
    `Combined allocated hours/person (sum of stage per-person): ${formatHours(combinedHoursPerPerson)}`,
  ];

  return {
    screeningMinutes: screen.total,
    screeningHours,
    screeningHoursPerRecruiter,
    skillMinutes: screen.skill,
    cvMinutes: screen.cv,
    phoneMinutes: screen.phone,
    otherMinutes: screen.other,
    interviewMinutes: interview.total,
    interviewHours,
    interviewHoursPerInterviewer,
    roundMinutes: interview.perRound,
    offerMinutes: offer.total,
    offerHours,
    offerHoursPerRecruiter,
    averageMinutesPerCandidate: offer.averagePerCandidate,
    averageHoursPerCandidate: minutesToHours(offer.averagePerCandidate),
    referenceMinutes: offer.reference,
    discussionMinutes: offer.discussion,
    totalRecruitmentHours,
    combinedHoursPerPerson,
    totalApplicantsScreened,
    totalInterviews,
    offerCandidates,
    summaryLines,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RecruitmentResult,
  pageUrl: string
): string {
  return [
    'Recruitment Process Duration Calculator',
    ...result.summaryLines,
    `Applicants (stage counts sum): ${result.totalApplicantsScreened}`,
    `Interviews conducted: ${result.totalInterviews}`,
    `Offer-stage candidates: ${result.offerCandidates}`,
    pageUrl,
  ].join('\n');
}
