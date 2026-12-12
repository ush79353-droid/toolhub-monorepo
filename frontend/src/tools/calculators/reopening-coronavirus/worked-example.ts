/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Archival reopening notice',
  inputs: {
    toolTitle: 'Reopening Calculator – Coronavirus',
  },
  outputs: {
    archiveNotice:
      'This calculator is no longer available as the world has now fully reopened after the COVID-19 pandemic.',
    relatedSirHref:
      '/tools/infectious-disease-and-epidemic-calculator-sir-model',
    relatedSirLabel:
      'Infectious Disease and Epidemic Calculator (SIR Model)',
    summary:
      'Reopening Calculator – Coronavirus | Omega Calculators\nInputs: None (archival — historical status only)\nStatus: Archived calculator\nNotice: This calculator is no longer available as the world has now fully reopened after the COVID-19 pandemic.\nRelated tool: Infectious Disease and Epidemic Calculator (SIR Model) (/tools/infectious-disease-and-epidemic-calculator-sir-model)\nOutputs: None — No inputs, projection outputs, or reopening recommendations on this archival page.\nArchival educational page. Historical COVID-19 reopening / lockdown scenario tool retired after widespread reopening.',
  },
  prose:
    'The Reopening Calculator – Coronavirus is archived with notice that it is no longer available as the world has fully reopened, and points users to the Infectious Disease and Epidemic Calculator (SIR Model).',
} as const;
