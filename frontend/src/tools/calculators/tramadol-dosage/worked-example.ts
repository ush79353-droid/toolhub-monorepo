/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult chronic 300 mg/day as 100 mg ER tablets',
  inputs: {
    ageBand: 'adult' as const,
    organInsufficiency: false,
    painKind: 'chronic' as const,
    tabletStrengthMg: 100 as const,
    dailyMg: '300',
    tablets: '3',
    lastEdited: 'dailyMg' as const,
  },
  outputs: {
    status: 'ready' as const,
    educationalMaxMg: 300,
    dailyMg: 300,
    tablets: 3,
    formattedDailyMg: '300',
    formattedTablets: '3',
    maxNote: 'Educational maximum for the selected scenario: 300 mg/day.',
  },
  prose:
    'For an adult with chronic pain and no organ insufficiency, a clinician-prescribed 300 mg/day converts to 3 whole 100 mg extended-release tablets (educational maximum 300 mg/day).',
} as const;
