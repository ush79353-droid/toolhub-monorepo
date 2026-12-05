import { generatePokerEvResult } from './calculation';
import type {
  PokerEvFieldErrors,
  PokerEvInput,
  PokerEvResult,
} from './types';

const MAX_MONEY = 1e12;
/** Allow tiny float noise when checking Pw + Pl = 100. */
const PROB_SUM_TOLERANCE = 0.01;

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '').replace(/%/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluatePokerEv(input: PokerEvInput): {
  errors: PokerEvFieldErrors;
  result: PokerEvResult | null;
} {
  const errors: PokerEvFieldErrors = {};

  const pw = parseNumber(input.winChance);
  if (pw.blank) errors.winChance = 'Please enter the chance to win.';
  else if (pw.invalid || pw.value == null) {
    errors.winChance = 'Please enter a valid win probability.';
  } else if (pw.value < 0 || pw.value > 100) {
    errors.winChance = 'Chance to win must be between 0 and 100%.';
  }

  const pl = parseNumber(input.loseChance);
  if (pl.blank) errors.loseChance = 'Please enter the chance to lose.';
  else if (pl.invalid || pl.value == null) {
    errors.loseChance = 'Please enter a valid lose probability.';
  } else if (pl.value < 0 || pl.value > 100) {
    errors.loseChance = 'Chance to lose must be between 0 and 100%.';
  }

  if (
    !errors.winChance &&
    !errors.loseChance &&
    pw.value != null &&
    pl.value != null
  ) {
    const sum = pw.value + pl.value;
    if (Math.abs(sum - 100) > PROB_SUM_TOLERANCE) {
      errors.form = `In the two-outcome model, win + lose chances must total 100% (currently ${sum.toFixed(2)}%).`;
    }
  }

  const vw = parseNumber(input.winProfit);
  if (vw.blank) errors.winProfit = 'Please enter the profit if you win.';
  else if (vw.invalid || vw.value == null) {
    errors.winProfit = 'Please enter a valid profit amount.';
  } else if (vw.value < 0) {
    errors.winProfit = 'Profit cannot be negative.';
  } else if (vw.value > MAX_MONEY) {
    errors.winProfit = 'Profit is too large.';
  }

  const vl = parseNumber(input.loseAmount);
  if (vl.blank) errors.loseAmount = 'Please enter the loss if you lose.';
  else if (vl.invalid || vl.value == null) {
    errors.loseAmount = 'Please enter a valid loss amount.';
  } else if (vl.value < 0) {
    errors.loseAmount = 'Loss must be a nonnegative amount (not a signed negative).';
  } else if (vl.value > MAX_MONEY) {
    errors.loseAmount = 'Loss is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generatePokerEvResult({
        winChancePercent: pw.value!,
        winProfit: vw.value!,
        loseChancePercent: pl.value!,
        loseAmount: vl.value!,
        currency: input.currency,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate expected value.' },
      result: null,
    };
  }
}
