/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Minimum-risk EORTC NMIBC profile',
  inputs: {
    tumorCount: 'single' as const,
    tumorDiameter: 'under3cm' as const,
    priorRecurrenceRate: 'primary' as const,
    stage: 'ta' as const,
    concomitantCis: 'no' as const,
    grade: 'g1' as const,
  },
  outputs: {
    recurrencePoints: 0,
    progressionPoints: 0,
    recurrenceProb1YearPct: 15,
    recurrenceProb5YearPct: 31,
    progressionProb1YearPct: 0.2,
    progressionProb5YearPct: 0.8,
    formattedRecurrence1Year: '15%',
    formattedProgression1Year: '0.2%',
  },
  prose:
    'A single primary Ta G1 tumor under 3 cm without CIS scores 0 recurrence and 0 progression points, with about 15% recurrence and 0.2% progression at 1 year on the Sylvester 2006 tables.',
} as const;
