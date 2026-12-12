/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Conception from EDD March 21, 2027',
  inputs: {
    method: 'dueDate' as const,
    dueDate: '2027-03-21',
  },
  outputs: {
    dueDateIso: '2027-03-21',
    conceptionIso: '2026-06-28',
    intercourseFromIso: '2026-06-23',
    intercourseToIso: '2026-06-28',
    formattedConception: 'Sunday, June 28, 2026',
  },
  prose:
    'An estimated due date of March 21, 2027 implies conception around June 28, 2026, with an approximate intercourse window of June 23–28, 2026.',
} as const;
