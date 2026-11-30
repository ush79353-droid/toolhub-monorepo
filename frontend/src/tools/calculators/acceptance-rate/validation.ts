/**
 * Acceptance Rate — input validation (pure).
 */

import { calculateAcceptance } from './calculation';
import type {
  AcceptanceRateFieldErrors,
  AcceptanceRateInput,
  AcceptanceRateResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw).replace(/,/g, '');
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function requireNonNegInt(raw: string, label: string): string | undefined {
  if (trim(raw) === '') return `${label} is required.`;
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  if (!Number.isInteger(n)) return `${label} must be a whole number.`;
  return undefined;
}

function requireRate(raw: string): string | undefined {
  if (trim(raw) === '') return 'Acceptance rate is required.';
  const n = parseNumber(raw);
  if (n === null) return 'Acceptance rate must be a valid number.';
  if (n < 0 || n > 100)
    return 'Acceptance rate must be between 0% and 100%.';
  return undefined;
}

export function validateAcceptanceRateInputs(input: AcceptanceRateInput): {
  ok: boolean;
  errors: AcceptanceRateFieldErrors;
} {
  const errors: AcceptanceRateFieldErrors = {};
  const target = input.solveTarget;

  if (target !== 'total') {
    const e = requireNonNegInt(input.total, 'Total applicants');
    if (e) errors.total = e;
  }
  if (target !== 'accepted') {
    const e = requireNonNegInt(input.accepted, 'Accepted applicants');
    if (e) errors.accepted = e;
  }
  if (target !== 'rate') {
    const e = requireRate(input.rate);
    if (e) errors.rate = e;
  }

  if (target === 'rate' && !errors.total && !errors.accepted) {
    const T = parseNumber(input.total)!;
    const A = parseNumber(input.accepted)!;
    if (T === 0) {
      errors.form =
        'Acceptance rate is undefined when there are no applicants.';
    } else if (A > T) {
      errors.accepted =
        'Accepted applicants cannot exceed total applicants.';
    }
  }

  if (target === 'accepted' && !errors.total && !errors.rate) {
    const T = parseNumber(input.total)!;
    if (T === 0) {
      errors.total = 'Total applicants must be greater than zero.';
    }
  }

  if (target === 'total' && !errors.accepted && !errors.rate) {
    const R = parseNumber(input.rate)!;
    if (R === 0) {
      errors.rate =
        'Cannot solve for total applicants when acceptance rate is 0% (division by zero).';
    }
  }

  if (input.showScenario) {
    const ea = requireNonNegInt(
      input.scenarioExtraApplicants,
      'Additional applicants'
    );
    if (ea) errors.scenarioExtraApplicants = ea;
    const ex = requireNonNegInt(
      input.scenarioExtraAccepted,
      'Additional accepted'
    );
    if (ex) errors.scenarioExtraAccepted = ex;
    if (!ea && !ex) {
      const addT = parseNumber(input.scenarioExtraApplicants)!;
      const addA = parseNumber(input.scenarioExtraAccepted)!;
      if (addA > addT) {
        errors.scenarioExtraAccepted =
          'Additional accepted cannot exceed additional applicants.';
      }
    }
  }

  if (input.showTarget) {
    const e = requireRate(input.targetRate);
    if (e) errors.targetRate = e;
  }

  if (input.showHistory) {
    for (const row of input.history) {
      const T = parseNumber(row.total);
      const A = parseNumber(row.accepted);
      if (T !== null && A !== null && (T < 0 || A < 0 || A > T || T === 0)) {
        errors.history =
          'Each history row needs total > 0 and accepted ≤ total.';
        break;
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateAcceptanceRate(input: AcceptanceRateInput): {
  errors: AcceptanceRateFieldErrors;
  result: AcceptanceRateResult | null;
} {
  const { ok, errors } = validateAcceptanceRateInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fallback = 0) => {
    const n = parseNumber(raw);
    return n === null ? fallback : n;
  };

  const target = input.solveTarget;
  const history = input.showHistory
    ? input.history
        .map((h) => ({
          year: h.year.trim() || '—',
          total: num(h.total),
          accepted: num(h.accepted),
        }))
        .filter((h) => h.total > 0 && h.accepted >= 0 && h.accepted <= h.total)
    : [];

  const result = calculateAcceptance({
    solveTarget: target,
    total: target === 'total' ? 0 : num(input.total),
    accepted: target === 'accepted' ? 0 : num(input.accepted),
    ratePercent: target === 'rate' ? 0 : num(input.rate),
    history,
    scenario: input.showScenario
      ? {
          extraApplicants: num(input.scenarioExtraApplicants),
          extraAccepted: num(input.scenarioExtraAccepted),
        }
      : null,
    targetRate: input.showTarget ? num(input.targetRate) : null,
  });

  if (
    !Number.isFinite(result.breakdown.ratePercent) ||
    !Number.isFinite(result.breakdown.total) ||
    !Number.isFinite(result.breakdown.accepted)
  ) {
    return {
      errors: { form: 'Could not compute a finite acceptance rate.' },
      result: null,
    };
  }

  if (result.breakdown.accepted > result.breakdown.total) {
    return {
      errors: {
        accepted: 'Accepted applicants cannot exceed total applicants.',
      },
      result: null,
    };
  }

  return { errors: {}, result };
}
