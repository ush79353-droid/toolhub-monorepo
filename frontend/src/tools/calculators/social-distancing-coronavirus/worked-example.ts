/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Archival social distancing notice',
  inputs: {
    noticeVersion: 0,
  },
  outputs: {
    archiveNotice:
      'Sorry, but since the days of the pandemic are over, this calculator is no longer available.',
    relatedSirHref:
      '/tools/infectious-disease-and-epidemic-calculator-sir-model',
    relatedSirLabel:
      'Infectious Disease and Epidemic Calculator (SIR Model)',
  },
  prose:
    'This archival calculator shows the notice “Sorry, but since the days of the pandemic are over, this calculator is no longer available.” and points to the Infectious Disease and Epidemic Calculator (SIR Model).',
} as const;
