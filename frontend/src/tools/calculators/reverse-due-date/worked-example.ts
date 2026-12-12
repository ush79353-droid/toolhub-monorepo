/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Conception from EDD with 40-week pregnancy',
  inputs: {
    dueDate: '2023-08-01',
    conceptionDate: '',
    intercourseDate: '',
    pregnancyLength: '40',
    lengthUnit: 'weeks' as const,
    lastEdited: 'dueDate' as const,
  },
  outputs: {
    dueDateIso: '2023-08-01',
    conceptionDateIso: '2022-11-08',
    intercourseStartIso: '2022-11-01',
    pregnancyLengthDays: 280,
    conceptionOffsetDays: 266,
    formattedDueDate: 'Tuesday, August 1, 2023',
    formattedConceptionDate: 'Tuesday, November 8, 2022',
    formattedIntercourseStart: 'Tuesday, November 1, 2022',
  },
  prose:
    'With a due date of 2023-08-01 and a 40-week (280-day) pregnancy length, estimated conception is 2022-11-08 and earliest intercourse start is 2022-11-01.',
} as const;
