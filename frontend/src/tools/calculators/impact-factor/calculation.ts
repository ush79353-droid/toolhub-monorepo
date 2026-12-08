/**
 * Impact Factor Calculator — pure two-year IF engine.
 */

import {
  DISCLAIMER,
  DISPLAY_DECIMALS,
  IMPACT_FACTOR_FORMULA,
  MODEL_NOTE,
  ZERO_DENOMINATOR_MESSAGE,
  type ImpactFactorResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, IMPACT_FACTOR_FORMULA, ZERO_DENOMINATOR_MESSAGE };

/** Non-negative integer only (rejects decimals and negatives). */
export function parseNonNegativeInteger(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || !Number.isSafeInteger(n)) return null;
  return n;
}

export function calculateTotalCitablePublications(
  previousYear: number,
  twoYearsBefore: number,
): number {
  return previousYear + twoYearsBefore;
}

export function calculateImpactFactor(
  citations: number,
  totalCitable: number,
): number | null {
  if (
    !Number.isFinite(citations) ||
    citations < 0 ||
    !Number.isFinite(totalCitable) ||
    totalCitable <= 0
  ) {
    return null;
  }
  const ifactor = citations / totalCitable;
  if (!Number.isFinite(ifactor)) return null;
  return ifactor;
}

export function formatImpactFactor(
  value: number,
  decimals = DISPLAY_DECIMALS,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(decimals);
}

export function getImpactFactorFormula(): string {
  return IMPACT_FACTOR_FORMULA;
}

export function generateImpactFactorBreakdown(args: {
  citations: number;
  previousYearPubs: number;
  twoYearsBeforePubs: number;
  totalCitable: number;
  impactFactor: number;
}): string {
  return [
    `Citations = ${args.citations}`,
    `Publications from previous year = ${args.previousYearPubs}`,
    `Publications from two years before = ${args.twoYearsBeforePubs}`,
    `Total eligible publications = ${args.previousYearPubs} + ${args.twoYearsBeforePubs} = ${args.totalCitable}`,
    `Impact factor = ${args.citations} / ${args.totalCitable}`,
    `Final result = ${formatImpactFactor(args.impactFactor)}`,
  ].join('\n');
}

export function buildImpactFactorResult(args: {
  citations: number;
  previousYearPubs: number;
  twoYearsBeforePubs: number;
}): ImpactFactorResult | null {
  const totalCitable = calculateTotalCitablePublications(
    args.previousYearPubs,
    args.twoYearsBeforePubs,
  );
  const impactFactor = calculateImpactFactor(args.citations, totalCitable);
  if (impactFactor == null) return null;

  const impactFactorDisplay = formatImpactFactor(impactFactor);
  const breakdownText = generateImpactFactorBreakdown({
    citations: args.citations,
    previousYearPubs: args.previousYearPubs,
    twoYearsBeforePubs: args.twoYearsBeforePubs,
    totalCitable,
    impactFactor,
  });

  return {
    citations: args.citations,
    previousYearPubs: args.previousYearPubs,
    twoYearsBeforePubs: args.twoYearsBeforePubs,
    totalCitable,
    impactFactor,
    impactFactorDisplay,
    breakdownText,
    summaryText: `Impact Factor ${impactFactorDisplay}`,
    explanation: `IF = ${args.citations} ÷ ${totalCitable} = ${impactFactorDisplay} (displayed to ${DISPLAY_DECIMALS} decimals; full precision used internally).`,
  };
}

export function formatResultSummary(
  result: ImpactFactorResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Citations: ${result.citations}`,
    `Previous-year publications: ${result.previousYearPubs}`,
    `Two-years-before publications: ${result.twoYearsBeforePubs}`,
    `Total citable: ${result.totalCitable}`,
    result.breakdownText,
    pageUrl,
  ].join('\n');
}

export function generateImpactFactorShareResult(
  result: ImpactFactorResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}
