import { findSmokingRecoveryCountry } from './countries';
import type {
  LifeGainParts,
  Sex,
  SmokingRecoveryInput,
  SmokingRecoveryResult,
} from './types';

/** UTC calendar-day arithmetic (ISO YYYY-MM-DD). */
export function addDaysToIsoDate(isoDate: string, daysToAdd: number): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) {
    throw new Error(`Invalid ISO date "${isoDate}"`);
  }
  const year = Number(match[1]);
  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);
  const utc = new Date(Date.UTC(year, monthIndex, day + daysToAdd));
  return `${String(utc.getUTCFullYear()).padStart(4, '0')}-${String(utc.getUTCMonth() + 1).padStart(2, '0')}-${String(utc.getUTCDate()).padStart(2, '0')}`;
}

/** Screenshot / Omni withdrawal intervals from quit date (calendar days). */
export const HEART_RATE_DROP_DAYS = 0;
export const ANXIETY_PEAK_DAYS = 2;
export const SYMPTOMS_DIMINISH_DAYS = 13;
export const SYMPTOMS_DISAPPEAR_DAYS = 27;

/** Calendar-year offsets from quit year (screenshot parity). */
export const LUNG_CANCER_HALF_YEARS = 10;
export const HEART_DISEASE_YEARS = 15;
export const PANCREATIC_CANCER_YEARS = 20;
export const DIABETES_YEARS_FEMALE = 5;
export const DIABETES_YEARS_MALE = 10;
export const TOOTH_LOSS_LOWER_YEARS = 1;
export const TOOTH_LOSS_DROPS_YEARS = 20;

/**
 * Jha et al., N Engl J Med 2013 — approximate years of life gained by quitting
 * versus continuing to smoke (US cohort; educational use).
 */
export function jhaLifeYearsGained(ageAtQuit: number): number {
  if (!Number.isFinite(ageAtQuit) || ageAtQuit < 10) return 0;
  if (ageAtQuit < 35) return 10;
  if (ageAtQuit < 45) return 9;
  if (ageAtQuit < 55) return 6;
  if (ageAtQuit < 65) return 4;
  return 3;
}

export function packYears(cigarettesPerDay: number, yearsSmoked: number): number {
  return (cigarettesPerDay / 20) * yearsSmoked;
}

/**
 * Intensity factor: full Jha benefit at ≥20 pack-years; linear below.
 * Avoids arbitrary per-cigarette minute multipliers (prompt constraint).
 */
export function intensityFactor(packYearsValue: number): number {
  if (!Number.isFinite(packYearsValue) || packYearsValue <= 0) return 0;
  return Math.min(1, packYearsValue / 20);
}

export function splitLifeYears(totalYears: number): LifeGainParts {
  const safe = Math.max(0, totalYears);
  const years = Math.floor(safe);
  const monthFrac = (safe - years) * 12;
  const months = Math.floor(monthFrac);
  const days = Math.round((monthFrac - months) * 30.4375);
  return { years, months, days, totalYears: Math.round(safe * 1000) / 1000 };
}

export function calculateSmokingRecovery(
  input: SmokingRecoveryInput,
): SmokingRecoveryResult | null {
  const age = Number(input.ageRaw);
  const cigs = Number(input.cigarettesPerDayRaw);
  const yearsSmoked = Number(input.yearsSmokedRaw);
  const quit = input.quitDateIso.trim();

  if (!/^\d{4}-\d{2}-\d{2}$/.test(quit)) return null;
  if (![age, cigs, yearsSmoked].every((n) => Number.isFinite(n))) return null;
  if (age < 10 || age > 120) return null;
  if (cigs < 0 || yearsSmoked < 0) return null;

  const py = Math.round(packYears(cigs, yearsSmoked) * 1000) / 1000;
  const quitYear = Number(quit.slice(0, 4));

  const country = findSmokingRecoveryCountry(input.countryCode);
  let lifeGain: LifeGainParts | null = null;
  let lifeGainUnavailableReason: 'missing_country' | null = null;
  let countryLifeExpectancy: number | null = null;

  if (!country) {
    lifeGainUnavailableReason = 'missing_country';
  } else {
    countryLifeExpectancy =
      input.sex === 'female'
        ? country.lifeExpectancyFemale
        : country.lifeExpectancyMale;
    const base = jhaLifeYearsGained(age);
    const intensity = intensityFactor(py);
    const remaining = Math.max(0, countryLifeExpectancy - age);
    const gained = Math.min(base * intensity, remaining);
    lifeGain = splitLifeYears(gained);
  }

  const diabetesOffset =
    input.sex === 'female' ? DIABETES_YEARS_FEMALE : DIABETES_YEARS_MALE;

  return {
    packYears: py,
    lifeGain,
    lifeGainUnavailableReason,
    countryLifeExpectancy,
    heartRateDropIso: addDaysToIsoDate(quit, HEART_RATE_DROP_DAYS),
    anxietyPeakIso: addDaysToIsoDate(quit, ANXIETY_PEAK_DAYS),
    symptomsDiminishIso: addDaysToIsoDate(quit, SYMPTOMS_DIMINISH_DAYS),
    symptomsDisappearIso: addDaysToIsoDate(quit, SYMPTOMS_DISAPPEAR_DAYS),
    lungCancerHalfYear: quitYear + LUNG_CANCER_HALF_YEARS,
    heartDiseaseYear: quitYear + HEART_DISEASE_YEARS,
    pancreaticCancerYear: quitYear + PANCREATIC_CANCER_YEARS,
    diabetesRiskYear: quitYear + diabetesOffset,
    toothLossLowerYear: quitYear + TOOTH_LOSS_LOWER_YEARS,
    toothLossDropsYear: quitYear + TOOTH_LOSS_DROPS_YEARS,
  };
}

export function formatIsoDisplay(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[2]}/${m[3]}/${m[1]}`;
}

export function diabetesOffsetYears(sex: Sex): number {
  return sex === 'female' ? DIABETES_YEARS_FEMALE : DIABETES_YEARS_MALE;
}
