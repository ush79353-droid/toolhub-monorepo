/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Mating date to foaling estimate',
  inputs: {
    matingDate: '2026-01-01',
    foalingDate: '',
    lastEdited: 'matingDate' as const,
    todayIso: '2026-01-01',
  },
  outputs: {
    matingDateIso: '2026-01-01',
    foalingDateIso: '2026-12-05',
    earliestIso: '2026-11-28',
    latestIso: '2026-12-13',
    matingDateLabel: '01/01/2026',
    foalingDateLabel: '12/05/2026',
    earliestLabel: '11/28/2026',
    latestLabel: '12/13/2026',
    daysUntilFoaling: 338,
    pregnancyDay: 0,
    interpretation:
      'Mating 01/01/2026 → foaling 12/05/2026 (+338d). Window 11/28/2026–12/13/2026. Day 0; 338d until foaling.',
  },
  prose:
    'Mating on 01/01/2026 estimates foaling on 12/05/2026 (+338 days), with a typical window from 11/28/2026 to 12/13/2026.',
} as const;
