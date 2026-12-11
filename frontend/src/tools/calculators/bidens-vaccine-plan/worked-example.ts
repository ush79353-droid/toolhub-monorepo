/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Archived vaccine plan notice',
  inputs: {
    toolTitle: "Biden's Vaccine Plan Calculator",
  },
  outputs: {
    archiveNotice:
      'All the necessary COVID vaccines have been manufactured for the initial vaccination phase; hence, the calculations are no longer valid or required. Feel free to enjoy the article.',
    summaryIncludes70Percent: true,
    summaryIncludes100Million: true,
  },
  prose:
    "Biden's Vaccine Plan Calculator is archived: all necessary COVID vaccines for the initial phase were manufactured, so live dose calculations are no longer valid (historical ~70% adult first-dose and 100 million shots framing).",
} as const;
