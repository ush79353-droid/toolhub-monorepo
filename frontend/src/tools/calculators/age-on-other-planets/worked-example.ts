/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Planetary ages at 30 Earth years',
  inputs: {
    mode: 'earth-age' as const,
    earthAgeYears: '30',
    dateOfBirth: '',
    referenceDate: '2026-12-05',
  },
  outputs: {
    mode: 'earth-age' as const,
    earthAgeYears: 30,
    earthAgeLabel: '30.00',
    earthDaysApproximate: 10957.275,
    earthDaysExact: null,
    birthDateLabel: null,
    referenceDateLabel: null,
    planets: [
      {
        id: 'mercury',
        name: 'Mercury',
        orbitalPeriodEarthYears: 0.2408467,
        ageYears: 124.56056072182015,
        ageYearsLabel: '124.56',
        orbitalPeriodLabel: '0.24 Earth years',
      },
      {
        id: 'venus',
        name: 'Venus',
        orbitalPeriodEarthYears: 0.61519726,
        ageYears: 48.764846579453234,
        ageYearsLabel: '48.76',
        orbitalPeriodLabel: '0.62 Earth years',
      },
      {
        id: 'earth',
        name: 'Earth',
        orbitalPeriodEarthYears: 1,
        ageYears: 30,
        ageYearsLabel: '30.00',
        orbitalPeriodLabel: '1 Earth year',
      },
      {
        id: 'mars',
        name: 'Mars',
        orbitalPeriodEarthYears: 1.8808476,
        ageYears: 15.950255618796547,
        ageYearsLabel: '15.95',
        orbitalPeriodLabel: '1.88 Earth years',
      },
      {
        id: 'jupiter',
        name: 'Jupiter',
        orbitalPeriodEarthYears: 11.862615,
        ageYears: 2.528953354719849,
        ageYearsLabel: '2.53',
        orbitalPeriodLabel: '11.86 Earth years',
      },
      {
        id: 'saturn',
        name: 'Saturn',
        orbitalPeriodEarthYears: 29.447498,
        ageYears: 1.0187622731140011,
        ageYearsLabel: '1.02',
        orbitalPeriodLabel: '29.45 Earth years',
      },
      {
        id: 'uranus',
        name: 'Uranus',
        orbitalPeriodEarthYears: 84.016846,
        ageYears: 0.35707124735436985,
        ageYearsLabel: '0.36',
        orbitalPeriodLabel: '84.02 Earth years',
      },
      {
        id: 'neptune',
        name: 'Neptune',
        orbitalPeriodEarthYears: 164.79132,
        ageYears: 0.18204842342424346,
        ageYearsLabel: '0.18',
        orbitalPeriodLabel: '164.79 Earth years',
      },
    ],
  },
  prose:
    'At 30 Earth years old you are about 124.56 Mercury years, 48.76 Venus years, 15.95 Mars years, and 2.53 Jupiter years.',
} as const;
