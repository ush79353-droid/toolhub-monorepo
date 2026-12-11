/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Archived vaccine production notice',
  inputs: {
    title: 'COVID-19 Vaccine Production Calculator',
  },
  outputs: {
    notice:
      'COVID-19 Vaccine Production Calculator | Omega Calculators\nStatus: Archived calculator\nNotice: All the necessary COVID vaccinations have been manufactured for the initial vaccination phase; hence, the calculations are no longer valid or required. Feel free to enjoy the article.\nContext: Historical manufacturing article only — no production controls or live forecasts.',
    archiveNotice:
      'All the necessary COVID vaccinations have been manufactured for the initial vaccination phase; hence, the calculations are no longer valid or required. Feel free to enjoy the article.',
  },
  prose:
    'The COVID-19 Vaccine Production Calculator is archived because all necessary COVID vaccinations for the initial vaccination phase have been manufactured, so the live calculations are no longer valid or required.',
} as const;
