import type {
  HistoricalEra,
  HistoricalYear,
  OutputUnit,
  BCToADResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

/** 1 BC → astronomical 0; 2 BC → −1; 1 AD → 1. */
export function convertHistoricalYearToAstronomical(
  year: number,
  era: HistoricalEra
): number {
  if (year < 1) throw new Error('Historical year must be ≥ 1');
  return era === 'BC' ? 1 - year : year;
}

export function convertAstronomicalToHistorical(
  astronomical: number
): HistoricalYear {
  if (astronomical >= 1) return { year: astronomical, era: 'AD' };
  return { year: 1 - astronomical, era: 'BC' };
}

export function getHistoricalYearLabel(year: number, era: HistoricalEra): string {
  return `${year.toLocaleString('en-US')} ${era}`;
}

export function formatHistoricalYear(year: number, era: HistoricalEra): string {
  return getHistoricalYearLabel(year, era);
}

/** BC → AD with no year zero: BC + AD − 1. */
export function calculateBCToADDifference(bcYear: number, adYear: number): number {
  if (bcYear < 1 || adYear < 1) throw new Error('Years must be ≥ 1');
  return bcYear + adYear - 1;
}

/** Absolute span between two BC years (larger number = earlier). */
export function calculateBCToBCDifference(bcA: number, bcB: number): number {
  if (bcA < 1 || bcB < 1) throw new Error('Years must be ≥ 1');
  return Math.abs(bcA - bcB);
}

/** Absolute span between two AD years. */
export function calculateADToADDifference(adA: number, adB: number): number {
  if (adA < 1 || adB < 1) throw new Error('Years must be ≥ 1');
  return Math.abs(adA - adB);
}

export function convertYearsToCenturies(totalYears: number): number {
  return totalYears / 100;
}

export function convertYearsToMillennia(totalYears: number): number {
  return totalYears / 1000;
}

export function formatHistoricalDifference(
  totalYears: number,
  unit: OutputUnit
): string {
  if (unit === 'years') {
    return `${totalYears.toLocaleString('en-US')} years`;
  }
  if (unit === 'centuries') {
    const c = convertYearsToCenturies(totalYears);
    return `${formatDecimal(c)} centuries`;
  }
  const m = convertYearsToMillennia(totalYears);
  return `${formatDecimal(m)} millennia`;
}

function formatDecimal(n: number): string {
  // Trim trailing zeros without rounding the underlying value away.
  const fixed = n.toFixed(6).replace(/\.?0+$/, '');
  return Number(fixed).toLocaleString('en-US', {
    maximumFractionDigits: 6,
  });
}

export function calculateHistoricalTimeline(
  bcYear: number,
  adYear: number
): string {
  return `${getHistoricalYearLabel(bcYear, 'BC')} ──────── 1 BC │ 1 AD ──────── ${getHistoricalYearLabel(adYear, 'AD')}  (no year 0)`;
}

export function calculateBCToAD(
  bcYear: number,
  adYear: number,
  outputUnit: OutputUnit
): BCToADResult {
  const totalYears = calculateBCToADDifference(bcYear, adYear);
  const centuries = convertYearsToCenturies(totalYears);
  const millennia = convertYearsToMillennia(totalYears);
  const formula = 'BC year + AD year − 1';
  const formulaExpanded = `${bcYear} + ${adYear} − 1 = ${totalYears.toLocaleString('en-US')}`;

  return {
    bcYear,
    adYear,
    totalYears,
    centuries,
    millennia,
    outputUnit,
    formattedResult: formatHistoricalDifference(totalYears, outputUnit),
    formula,
    formulaExpanded,
    timelineLabel: calculateHistoricalTimeline(bcYear, adYear),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: BCToADResult,
  pageUrl: string
): string {
  return [
    'BC to AD Calculator — Omega Calculators',
    '',
    `BC year: ${formatHistoricalYear(result.bcYear, 'BC')}`,
    `AD year: ${formatHistoricalYear(result.adYear, 'AD')}`,
    '',
    `Time difference: ${result.formattedResult}`,
    `Total years: ${result.totalYears.toLocaleString('en-US')}`,
    `Centuries: ${formatDecimal(result.centuries)}`,
    `Millennia: ${formatDecimal(result.millennia)}`,
    '',
    `Calculation: ${result.formula}`,
    result.formulaExpanded,
    '',
    result.timelineLabel,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}
