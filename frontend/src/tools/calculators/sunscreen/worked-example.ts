/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult 170 cm / 70 kg, 7-day full-body trip',
  inputs: {
    ageGroup: 'adult' as const,
    heightCm: 170,
    weightKg: 70,
    coverage: 'full-body' as const,
    customExposedPercent: 100,
    densityMgCm2: 2,
    densityGPerMl: 1,
    outdoorHours: 5,
    reapplicationIntervalHours: 2,
    manualApplications: false,
    applicationsPerDay: 3,
    vacationDays: 7,
    people: 1,
    packageSize: 50,
    packageUnit: 'ml' as const,
    includeCost: false,
    packagePrice: 12,
    currency: 'USD' as const,
  },
  outputs: {
    bodySurfaceAreaM2: 1.818118685772619,
    sunscreenPerApplicationGrams: 36.362373715452385,
    applicationsPerDay: 3,
    totalSunscreenMl: 763.6098480245001,
    packagesNeeded: 16,
  },
  prose:
    'For a 170 cm, 70 kg adult (BSA ≈ 1.82 m²), full-body sunscreen at 2 mg/cm² is about 36.4 g per application; 5 outdoor hours with 2-hour reapplication over 7 days needs about 764 mL (16 × 50 mL packages).',
} as const;
