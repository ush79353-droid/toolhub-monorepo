import {
  GPG_DEFINITION,
  getCountryPayGapData,
} from './country-data';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type GenderPayGapResult,
  type GenderSelection,
} from './types';

/** Female equivalent from male salary: W = M × (1 − GPG/100). */
export function calculateEquivalentFemaleSalary(
  maleSalary: number,
  gapPercent: number
): number {
  return maleSalary * (1 - gapPercent / 100);
}

/** Male equivalent from female salary: M = W / (1 − GPG/100). */
export function calculateEquivalentMaleSalary(
  femaleSalary: number,
  gapPercent: number
): number {
  const factor = 1 - gapPercent / 100;
  if (factor === 0) {
    throw new Error('Pay gap of 100% makes the inverse undefined');
  }
  return femaleSalary / factor;
}

export function calculateSalaryDifference(
  higher: number,
  lower: number
): number {
  return Math.abs(higher - lower);
}

export function calculatePayGapPercentage(
  maleMedian: number,
  femaleMedian: number
): number {
  if (!(maleMedian > 0)) throw new Error('Male median must be positive');
  return ((maleMedian - femaleMedian) / maleMedian) * 100;
}

export function formatSalaryResult(
  amount: number,
  currency: string
): string {
  if (!Number.isFinite(amount)) return '—';
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 0,
    }).format(amount);
  } catch {
    const rounded = Math.round(amount * 100) / 100;
    return `${rounded.toLocaleString('en-US')} ${currency}`;
  }
}

export function calculateGenderPayGap(params: {
  countryId: string;
  payGapPercent: number;
  payGapManual: boolean;
  gender: GenderSelection;
  salary: number;
}): GenderPayGapResult {
  const { countryId, payGapPercent, payGapManual, gender, salary } = params;
  const country = getCountryPayGapData(countryId);
  if (!country) throw new Error('Unknown country');
  if (!(salary > 0)) throw new Error('Salary must be positive');
  if (!Number.isFinite(payGapPercent)) throw new Error('Invalid pay gap');
  if (payGapPercent >= 100) {
    throw new Error('Pay gap must be less than 100% for this model');
  }

  let equivalentSalary: number;
  let equivalentLabel: string;

  if (gender === 'men') {
    equivalentSalary = calculateEquivalentFemaleSalary(salary, payGapPercent);
    equivalentLabel = 'Estimated equivalent women’s salary';
  } else {
    equivalentSalary = calculateEquivalentMaleSalary(salary, payGapPercent);
    equivalentLabel = 'Estimated equivalent men’s salary';
  }

  if (!Number.isFinite(equivalentSalary)) {
    throw new Error('Unable to calculate equivalent salary');
  }

  const absoluteDifference = calculateSalaryDifference(
    salary,
    equivalentSalary
  );

  const yearPart =
    country.year != null ? ` (OECD reporting year ${country.year})` : '';
  const manualPart = payGapManual
    ? ' Using your manually entered pay-gap percentage.'
    : ` Using the country statistic${yearPart}.`;

  const interpretation =
    gender === 'men'
      ? `Based on a ${payGapPercent}% gap relative to men’s median earnings, an illustrative women’s equivalent of your ${formatSalaryResult(salary, country.currency)} salary is ${formatSalaryResult(equivalentSalary, country.currency)} (difference ${formatSalaryResult(absoluteDifference, country.currency)}).${manualPart}`
      : `Based on a ${payGapPercent}% gap relative to men’s median earnings, an illustrative men’s equivalent of your ${formatSalaryResult(salary, country.currency)} salary is ${formatSalaryResult(equivalentSalary, country.currency)} (difference ${formatSalaryResult(absoluteDifference, country.currency)}).${manualPart}`;

  return {
    countryId: country.id,
    countryName: country.name,
    currency: country.currency,
    reportingYear: country.year,
    sourceName: country.source,
    sourceUrl: country.sourceUrl,
    payGapPercent,
    payGapManual,
    gender,
    enteredSalary: salary,
    equivalentSalary,
    absoluteDifference,
    equivalentLabel,
    interpretation,
    modelNote: `${MODEL_NOTE} ${GPG_DEFINITION}`,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: GenderPayGapResult,
  pageUrl: string
): string {
  return [
    'Gender Pay Gap Calculator',
    `Country: ${result.countryName}`,
    result.reportingYear != null
      ? `Reporting year: ${result.reportingYear}`
      : 'Reporting year: n/a',
    `Pay gap: ${result.payGapPercent}%${result.payGapManual ? ' (manual)' : ''}`,
    `I'm a…: ${result.gender === 'women' ? 'Women' : 'Men'}`,
    `My salary: ${formatSalaryResult(result.enteredSalary, result.currency)}`,
    `${result.equivalentLabel}: ${formatSalaryResult(result.equivalentSalary, result.currency)}`,
    `Difference: ${formatSalaryResult(result.absoluteDifference, result.currency)}`,
    result.modelNote,
    result.disclaimer,
    pageUrl,
  ].join('\n');
}
