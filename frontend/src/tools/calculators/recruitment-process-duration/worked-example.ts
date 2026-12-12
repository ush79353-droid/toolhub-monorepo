/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Default recruitment pipeline duration',
  inputs: {
    skillTime: '15',
    skillTimeUnit: 'min' as const,
    skillApplicants: '20',
    cvTime: '10',
    cvTimeUnit: 'min' as const,
    cvApplicants: '30',
    phoneTime: '20',
    phoneTimeUnit: 'min' as const,
    phoneApplicants: '10',
    otherTime: '0',
    otherTimeUnit: 'min' as const,
    otherApplicants: '0',
    screeningRecruiters: '2',
    interviewRounds: 2,
    rounds: [
      { duration: '30', durationUnit: 'min' as const, count: '5' },
      { duration: '30', durationUnit: 'min' as const, count: '5' },
      { duration: '30', durationUnit: 'min' as const, count: '5' },
      { duration: '30', durationUnit: 'min' as const, count: '5' },
      { duration: '30', durationUnit: 'min' as const, count: '5' },
    ],
    interviewers: '3',
    referenceTime: '30',
    referenceTimeUnit: 'min' as const,
    offerTime: '45',
    offerTimeUnit: 'min' as const,
    offerCandidates: '3',
    offerRecruiters: '1',
  },
  outputs: {
    screeningHours: 13.333333333333334,
    interviewHours: 5,
    offerHours: 3.75,
    totalRecruitmentHours: 22.083333333333336,
    combinedHoursPerPerson: 12.083333333333334,
    totalApplicantsScreened: 60,
    totalInterviews: 10,
    offerCandidates: 3,
  },
  prose:
    'With the default pipeline (60 applicants screened, 10 interviews, 3 offer candidates), total recruitment time is 22.083333 hours.',
} as const;
