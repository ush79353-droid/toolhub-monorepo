import type { SmokingRecoveryCountry } from './types';

/**
 * Jurisdiction lookup for life-gain gating.
 * Life expectancy: UN DESA World Population Prospects 2024 e0 (approx.).
 */
export const SMOKING_RECOVERY_COUNTRIES: readonly SmokingRecoveryCountry[] = [
  { code: 'US', name: 'United States', lifeExpectancyFemale: 81.4, lifeExpectancyMale: 76.4 },
  { code: 'GB', name: 'United Kingdom', lifeExpectancyFemale: 83.0, lifeExpectancyMale: 79.0 },
  { code: 'CA', name: 'Canada', lifeExpectancyFemale: 84.0, lifeExpectancyMale: 79.8 },
  { code: 'AU', name: 'Australia', lifeExpectancyFemale: 85.3, lifeExpectancyMale: 81.3 },
  { code: 'NZ', name: 'New Zealand', lifeExpectancyFemale: 84.0, lifeExpectancyMale: 80.5 },
  { code: 'IE', name: 'Ireland', lifeExpectancyFemale: 84.1, lifeExpectancyMale: 80.5 },
  { code: 'DE', name: 'Germany', lifeExpectancyFemale: 83.5, lifeExpectancyMale: 78.7 },
  { code: 'FR', name: 'France', lifeExpectancyFemale: 85.5, lifeExpectancyMale: 79.5 },
  { code: 'ES', name: 'Spain', lifeExpectancyFemale: 86.2, lifeExpectancyMale: 80.5 },
  { code: 'IT', name: 'Italy', lifeExpectancyFemale: 85.5, lifeExpectancyMale: 81.0 },
  { code: 'NL', name: 'Netherlands', lifeExpectancyFemale: 83.5, lifeExpectancyMale: 80.0 },
  { code: 'BE', name: 'Belgium', lifeExpectancyFemale: 84.0, lifeExpectancyMale: 79.5 },
  { code: 'SE', name: 'Sweden', lifeExpectancyFemale: 85.0, lifeExpectancyMale: 81.5 },
  { code: 'NO', name: 'Norway', lifeExpectancyFemale: 84.5, lifeExpectancyMale: 81.5 },
  { code: 'DK', name: 'Denmark', lifeExpectancyFemale: 83.5, lifeExpectancyMale: 79.5 },
  { code: 'PL', name: 'Poland', lifeExpectancyFemale: 81.5, lifeExpectancyMale: 74.5 },
  { code: 'PT', name: 'Portugal', lifeExpectancyFemale: 84.5, lifeExpectancyMale: 78.5 },
  { code: 'CH', name: 'Switzerland', lifeExpectancyFemale: 85.5, lifeExpectancyMale: 82.0 },
  { code: 'AT', name: 'Austria', lifeExpectancyFemale: 84.0, lifeExpectancyMale: 79.5 },
  { code: 'JP', name: 'Japan', lifeExpectancyFemale: 87.5, lifeExpectancyMale: 81.5 },
  { code: 'KR', name: 'South Korea', lifeExpectancyFemale: 86.0, lifeExpectancyMale: 80.0 },
  { code: 'CN', name: 'China', lifeExpectancyFemale: 80.5, lifeExpectancyMale: 75.5 },
  { code: 'IN', name: 'India', lifeExpectancyFemale: 72.0, lifeExpectancyMale: 69.0 },
  { code: 'PK', name: 'Pakistan', lifeExpectancyFemale: 68.5, lifeExpectancyMale: 65.5 },
  { code: 'BD', name: 'Bangladesh', lifeExpectancyFemale: 74.5, lifeExpectancyMale: 71.0 },
  { code: 'PH', name: 'Philippines', lifeExpectancyFemale: 74.0, lifeExpectancyMale: 68.5 },
  { code: 'MY', name: 'Malaysia', lifeExpectancyFemale: 78.0, lifeExpectancyMale: 73.5 },
  { code: 'SG', name: 'Singapore', lifeExpectancyFemale: 86.0, lifeExpectancyMale: 81.5 },
  { code: 'ZA', name: 'South Africa', lifeExpectancyFemale: 68.5, lifeExpectancyMale: 62.5 },
  { code: 'NG', name: 'Nigeria', lifeExpectancyFemale: 55.5, lifeExpectancyMale: 53.0 },
  { code: 'EG', name: 'Egypt', lifeExpectancyFemale: 73.5, lifeExpectancyMale: 69.0 },
  { code: 'BR', name: 'Brazil', lifeExpectancyFemale: 78.5, lifeExpectancyMale: 72.0 },
  { code: 'MX', name: 'Mexico', lifeExpectancyFemale: 78.0, lifeExpectancyMale: 72.0 },
  { code: 'AR', name: 'Argentina', lifeExpectancyFemale: 79.5, lifeExpectancyMale: 73.5 },
  { code: 'CL', name: 'Chile', lifeExpectancyFemale: 82.5, lifeExpectancyMale: 77.0 },
  { code: 'TR', name: 'Türkiye', lifeExpectancyFemale: 80.0, lifeExpectancyMale: 74.5 },
  { code: 'SA', name: 'Saudi Arabia', lifeExpectancyFemale: 77.5, lifeExpectancyMale: 74.0 },
  { code: 'AE', name: 'United Arab Emirates', lifeExpectancyFemale: 80.5, lifeExpectancyMale: 77.5 },
  { code: 'IL', name: 'Israel', lifeExpectancyFemale: 84.5, lifeExpectancyMale: 81.0 },
  { code: 'RU', name: 'Russia', lifeExpectancyFemale: 78.0, lifeExpectancyMale: 68.0 },
] as const;

export function findSmokingRecoveryCountry(
  code: string,
): SmokingRecoveryCountry | undefined {
  return SMOKING_RECOVERY_COUNTRIES.find((c) => c.code === code);
}
