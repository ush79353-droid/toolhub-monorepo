/**
 * Pure acceptance-rate engine — no React / Mongo / HTTP.
 */

import type {
  AcceptanceRateResult,
  SelectivityBand,
  SolveTarget,
} from './types';

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

/** R = (A / T) × 100 */
export function calculateAcceptanceRate(
  total: number,
  accepted: number
): number {
  if (
    !Number.isFinite(total) ||
    !Number.isFinite(accepted) ||
    total <= 0 ||
    accepted < 0 ||
    accepted > total
  ) {
    return NaN;
  }
  return (accepted / total) * 100;
}

/** A = (R / 100) × T — may be fractional */
export function calculateAccepted(
  total: number,
  ratePercent: number
): number {
  if (
    !Number.isFinite(total) ||
    !Number.isFinite(ratePercent) ||
    total < 0 ||
    ratePercent < 0 ||
    ratePercent > 100
  ) {
    return NaN;
  }
  return (ratePercent / 100) * total;
}

/** T = (A × 100) / R */
export function calculateTotal(
  accepted: number,
  ratePercent: number
): number {
  if (
    !Number.isFinite(accepted) ||
    !Number.isFinite(ratePercent) ||
    accepted < 0 ||
    ratePercent <= 0 ||
    ratePercent > 100
  ) {
    return NaN;
  }
  return (accepted * 100) / ratePercent;
}

export function calculateRejected(total: number, accepted: number): number {
  if (
    !Number.isFinite(total) ||
    !Number.isFinite(accepted) ||
    accepted > total
  ) {
    return NaN;
  }
  return total - accepted;
}

export function rejectionRateFromAcceptance(ratePercent: number): number {
  if (!Number.isFinite(ratePercent) || ratePercent < 0 || ratePercent > 100) {
    return NaN;
  }
  return 100 - ratePercent;
}

export function simplifyRatio(
  accepted: number,
  rejected: number
): string {
  if (
    !Number.isFinite(accepted) ||
    !Number.isFinite(rejected) ||
    accepted < 0 ||
    rejected < 0
  ) {
    return 'undefined';
  }
  const a = Math.round(accepted);
  const r = Math.round(rejected);
  if (a === 0 && r === 0) return 'undefined';
  if (a === 0) return `0:${r}`;
  if (r === 0) return `${a}:0`;
  const g = gcd(a, r);
  return `${a / g}:${r / g}`;
}

export function selectivityBand(ratePercent: number): SelectivityBand {
  if (!Number.isFinite(ratePercent)) return 'undefined';
  if (ratePercent <= 10) return 'very_low';
  if (ratePercent <= 25) return 'low';
  if (ratePercent <= 50) return 'moderate';
  if (ratePercent <= 75) return 'high';
  return 'very_high';
}

export function interpretRate(ratePercent: number): string {
  if (!Number.isFinite(ratePercent)) {
    return 'Acceptance rate is undefined for these inputs.';
  }
  const rounded = roundN(ratePercent, 2);
  return `${rounded} out of every 100 applicants were accepted (overall rate — not an individual admission probability).`;
}

export function percentagePointChange(
  newRate: number,
  oldRate: number
): number {
  if (!Number.isFinite(newRate) || !Number.isFinite(oldRate)) return NaN;
  return newRate - oldRate;
}

export function relativePercentChange(
  newRate: number,
  oldRate: number
): number {
  if (!Number.isFinite(newRate) || !Number.isFinite(oldRate) || oldRate === 0) {
    return NaN;
  }
  return ((newRate - oldRate) / oldRate) * 100;
}

export function scenarioNewRate(
  currentTotal: number,
  currentAccepted: number,
  extraApplicants: number,
  extraAccepted: number
): { newTotal: number; newAccepted: number; newRate: number; changePp: number } {
  const newTotal = currentTotal + extraApplicants;
  const newAccepted = currentAccepted + extraAccepted;
  const oldRate = calculateAcceptanceRate(currentTotal, currentAccepted);
  const newRate = calculateAcceptanceRate(newTotal, newAccepted);
  return {
    newTotal,
    newAccepted,
    newRate,
    changePp: percentagePointChange(newRate, oldRate),
  };
}

/** Round half up for display applicant estimates */
export function roundApplicantEstimate(n: number): number {
  if (!Number.isFinite(n)) return NaN;
  return Math.round(n);
}

export function calculateAcceptance(input: {
  solveTarget: SolveTarget;
  total: number;
  accepted: number;
  ratePercent: number;
  history: { year: string; total: number; accepted: number }[];
  scenario: null | { extraApplicants: number; extraAccepted: number };
  targetRate: number | null;
}): AcceptanceRateResult {
  const warnings = [
    'Overall acceptance rates are not individual admission probabilities.',
    'Selectivity bands are illustrative UI categories — not official rankings.',
    'Scenario and target figures are hypothetical.',
  ];
  const formulaSteps: string[] = [];

  let total = input.total;
  let accepted = input.accepted;
  let rate = input.ratePercent;
  let acceptedIsEstimate = false;
  let totalIsEstimate = false;

  switch (input.solveTarget) {
    case 'rate': {
      rate = calculateAcceptanceRate(total, accepted);
      formulaSteps.push(`R = (A / T) × 100 = (${accepted} / ${total}) × 100`);
      formulaSteps.push(`R = ${roundN(rate, 6)}%`);
      break;
    }
    case 'accepted': {
      const raw = calculateAccepted(total, rate);
      acceptedIsEstimate = !Number.isInteger(raw);
      accepted = roundApplicantEstimate(raw);
      formulaSteps.push(
        `A = (R / 100) × T = (${rate} / 100) × ${total} = ${roundN(raw, 6)}`
      );
      if (acceptedIsEstimate) {
        formulaSteps.push(
          `Rounded to whole applicants (half-up): ${accepted}`
        );
        warnings.push(
          'Accepted count is an estimate rounded to a whole number.'
        );
      }
      // Recompute exact rate from rounded? Keep displayed rate as input rate; rejected from rounded A
      break;
    }
    case 'total': {
      const raw = calculateTotal(accepted, rate);
      totalIsEstimate = !Number.isInteger(raw);
      total = roundApplicantEstimate(raw);
      formulaSteps.push(
        `T = (A × 100) / R = (${accepted} × 100) / ${rate} = ${roundN(raw, 6)}`
      );
      if (totalIsEstimate) {
        formulaSteps.push(`Rounded to whole applicants (half-up): ${total}`);
        warnings.push('Total applicants is an estimate rounded to a whole number.');
      }
      break;
    }
  }

  // After reverse solve, ensure consistency for display rate from T,A when solving rate;
  // when solving A or T, keep user rate for rejection companion but also show computed from counts
  const displayRate =
    input.solveTarget === 'rate'
      ? rate
      : calculateAcceptanceRate(total, accepted);

  const rejected = calculateRejected(total, accepted);
  const rejectionPercent = rejectionRateFromAcceptance(displayRate);
  const ratio = simplifyRatio(accepted, rejected);
  const band = selectivityBand(displayRate);
  const interpretation = interpretRate(displayRate);

  const historyRates = input.history
    .map((h) => ({
      year: h.year,
      rate: calculateAcceptanceRate(h.total, h.accepted),
    }))
    .filter((h) => Number.isFinite(h.rate));

  let yoyPp: number | null = null;
  let yoyRelative: number | null = null;
  if (historyRates.length >= 2) {
    const prev = historyRates[historyRates.length - 2].rate;
    const curr = historyRates[historyRates.length - 1].rate;
    yoyPp = percentagePointChange(curr, prev);
    const rel = relativePercentChange(curr, prev);
    yoyRelative = Number.isFinite(rel) ? rel : null;
  }

  let scenario: AcceptanceRateResult['breakdown']['scenario'] = null;
  if (
    input.scenario &&
    Number.isFinite(total) &&
    Number.isFinite(accepted) &&
    total > 0
  ) {
    const s = scenarioNewRate(
      total,
      accepted,
      input.scenario.extraApplicants,
      input.scenario.extraAccepted
    );
    if (Number.isFinite(s.newRate)) scenario = s;
  }

  let target: AcceptanceRateResult['breakdown']['target'] = null;
  if (
    input.targetRate != null &&
    Number.isFinite(input.targetRate) &&
    total > 0
  ) {
    const raw = calculateAccepted(total, input.targetRate);
    const ta = roundApplicantEstimate(raw);
    target = {
      targetAccepted: ta,
      targetRejected: total - ta,
      rounded: !Number.isInteger(raw),
    };
  }

  return {
    solveTarget: input.solveTarget,
    breakdown: {
      total,
      accepted,
      rejected,
      ratePercent: displayRate,
      rejectionPercent,
      ratioSimplified: ratio,
      selectivity: band,
      interpretation,
      acceptedIsEstimate,
      totalIsEstimate,
      historyRates,
      yoyPp,
      yoyRelative,
      scenario,
      target,
      chartAccepted: accepted,
      chartRejected: rejected,
    },
    explanation: `Acceptance rate ≈ ${roundN(displayRate, 2)}%. Accepted ${accepted.toLocaleString()} of ${total.toLocaleString()}; rejected ${rejected.toLocaleString()} (${roundN(rejectionPercent, 2)}%). Ratio ${ratio}.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: AcceptanceRateResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  return [
    'Acceptance Rate Calculator | Omega Calculators',
    '',
    `Total applicants: ${b.total.toLocaleString()}`,
    `Accepted applicants: ${b.accepted.toLocaleString()}${b.acceptedIsEstimate ? ' (estimate)' : ''}`,
    `Rejected applicants: ${b.rejected.toLocaleString()}`,
    '',
    `Acceptance rate: ${roundN(b.ratePercent, 2)}%`,
    `Rejection rate: ${roundN(b.rejectionPercent, 2)}%`,
    `Acceptance-to-rejection ratio: ${b.ratioSimplified}`,
    '',
    b.interpretation,
    '',
    'Not an individual admission probability.',
    '',
    pageUrl,
  ].join('\n');
}
