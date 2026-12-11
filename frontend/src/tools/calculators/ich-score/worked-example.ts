/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Age ≥80 and ICH volume ≥30 mL',
  inputs: {
    intraventricular: false,
    infratentorial: false,
    age: 80,
    gcs: 15,
    volumeMl: 30,
  },
  outputs: {
    totalScore: 2,
    gcsPoints: 0,
    agePoints: 1,
    volumePoints: 1,
    ivhPoints: 0,
    infratentorialPoints: 0,
    mortality30DayPercent: 26,
  },
  prose:
    'With age 80, GCS 15, ICH volume 30 mL, and no IVH or infratentorial origin, the ICH score is 2 (about 26% 30-day mortality in the original Hemphill cohort table).',
} as const;
