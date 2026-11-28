/**
 * Historical educational max vaccine immunity date (primary series).
 *
 * CDC archival framing: considered fully vaccinated ≥14 days after the final
 * dose of a primary series (2-dose mRNA / viral vector, or single-dose Janssen).
 *
 * On-schedule intervals (days after dose 1 → dose 2):
 *   Pfizer–BioNTech 21, Moderna 28, Sputnik V 21, Sinopharm 21.
 *   AstraZeneca: variable 4–12 weeks — always requires actual second-dose date.
 *   Johnson & Johnson: single dose — max immunity = dose1 + 14 days.
 *
 * Off-schedule: use the entered second-dose date, then +14 days.
 * Output is an estimated date, not a guarantee of immunity.
 */

import type { MaxVaccineImmunityResult, VaccineBrand } from './types';

export const POST_FINAL_DOSE_DAYS = 14;

export const BRAND_META: Record<
  VaccineBrand,
  {
    label: string;
    singleDose: boolean;
    /** Scheduled days between dose 1 and 2; null when variable / N/A. */
    scheduledIntervalDays: number | null;
    requiresSecondDateAlways: boolean;
  }
> = {
  pfizer: {
    label: 'Pfizer-BioNTech',
    singleDose: false,
    scheduledIntervalDays: 21,
    requiresSecondDateAlways: false,
  },
  moderna: {
    label: 'Moderna',
    singleDose: false,
    scheduledIntervalDays: 28,
    requiresSecondDateAlways: false,
  },
  astrazeneca: {
    label: 'AstraZeneca',
    singleDose: false,
    scheduledIntervalDays: null,
    requiresSecondDateAlways: true,
  },
  jj: {
    label: "Johnson & Johnson's Janssen",
    singleDose: true,
    scheduledIntervalDays: null,
    requiresSecondDateAlways: false,
  },
  sputnik: {
    label: 'Sputnik V',
    singleDose: false,
    scheduledIntervalDays: 21,
    requiresSecondDateAlways: false,
  },
  sinopharm: {
    label: 'Sinopharm',
    singleDose: false,
    scheduledIntervalDays: 21,
    requiresSecondDateAlways: false,
  },
};

export const DISCLAIMER =
  'Estimated date based on historical primary-series schedules and the CDC’s archival ≥14-day post–final-dose framing. Not a guarantee of immunity; individual response, boosters, and variants vary.';

export function parseIsoDate(raw: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (
    dt.getUTCFullYear() !== y ||
    dt.getUTCMonth() !== mo - 1 ||
    dt.getUTCDate() !== d
  ) {
    return null;
  }
  return dt;
}

export function formatIso(d: Date): string {
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(d: Date, days: number): Date {
  const out = new Date(d.getTime());
  out.setUTCDate(out.getUTCDate() + days);
  return out;
}

export function diffDays(a: Date, b: Date): number {
  return Math.round((a.getTime() - b.getTime()) / 86_400_000);
}

export function calculateMaxVaccineImmunity(params: {
  brand: VaccineBrand;
  firstDose: Date;
  secondOnSchedule: boolean;
  secondDose: Date | null;
}): MaxVaccineImmunityResult {
  const meta = BRAND_META[params.brand];
  let finalDose: Date;
  let assumptionNote: string;

  if (meta.singleDose) {
    finalDose = params.firstDose;
    assumptionNote = `Single-dose regimen: estimated maximum immunity ${POST_FINAL_DOSE_DAYS} days after the dose (CDC archival fully-vaccinated framing).`;
  } else if (meta.requiresSecondDateAlways || !params.secondOnSchedule) {
    if (!params.secondDose) {
      throw new Error('Second dose date required');
    }
    finalDose = params.secondDose;
    assumptionNote = meta.requiresSecondDateAlways
      ? `AstraZeneca interval historically ranged 4–12 weeks; using the entered second-dose date + ${POST_FINAL_DOSE_DAYS} days.`
      : `Off-schedule: using the entered second-dose date + ${POST_FINAL_DOSE_DAYS} days.`;
  } else {
    const interval = meta.scheduledIntervalDays;
    if (interval == null) {
      throw new Error('Missing scheduled interval');
    }
    finalDose = addDays(params.firstDose, interval);
    assumptionNote = `On-schedule interval ${interval} days after dose 1, then +${POST_FINAL_DOSE_DAYS} days (historical primary-series assumption).`;
  }

  const maxImmunity = addDays(finalDose, POST_FINAL_DOSE_DAYS);
  return {
    brand: params.brand,
    brandLabel: meta.label,
    firstDoseIso: formatIso(params.firstDose),
    finalDoseIso: formatIso(finalDose),
    maxImmunityIso: formatIso(maxImmunity),
    daysFromFirst: diffDays(maxImmunity, params.firstDose),
    postFinalDoseDays: POST_FINAL_DOSE_DAYS,
    singleDose: meta.singleDose,
    assumptionNote,
    disclaimer: DISCLAIMER,
  };
}
