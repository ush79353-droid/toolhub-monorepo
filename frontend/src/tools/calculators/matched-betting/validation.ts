import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateMatchedBettingResults } from './calculation';
import type {
  BetType,
  MatchedBettingFieldErrors,
  MatchedBettingInput,
  MatchedBettingResult,
} from './types';

const MAX_STAKE = 1e9;

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluateMatchedBetting(input: MatchedBettingInput): {
  errors: MatchedBettingFieldErrors;
  result: MatchedBettingResult | null;
} {
  const errors: MatchedBettingFieldErrors = {};

  if (!['qualifying', 'snr', 'sr'].includes(input.betType)) {
    return { errors: { form: 'Please select a valid bet type.' }, result: null };
  }
  if (!isSupportedCurrency(input.currency)) {
    return { errors: { form: 'Please select a valid currency.' }, result: null };
  }

  const stake = parseNumber(input.backStake);
  if (stake.blank || stake.invalid || stake.value == null) {
    errors.backStake = 'Please enter a back stake.';
  } else if (!(stake.value > 0)) {
    errors.backStake = 'Back stake must be greater than zero.';
  } else if (stake.value > MAX_STAKE) {
    errors.backStake = 'Back stake is too large.';
  }

  const backOdds = parseNumber(input.backOdds);
  if (backOdds.blank || backOdds.invalid || backOdds.value == null) {
    errors.backOdds = 'Please enter back odds.';
  } else if (!(backOdds.value > 1)) {
    errors.backOdds = 'Back odds must be greater than 1.00.';
  }

  const layOdds = parseNumber(input.layOdds);
  if (layOdds.blank || layOdds.invalid || layOdds.value == null) {
    errors.layOdds = 'Please enter lay odds.';
  } else if (!(layOdds.value > 1)) {
    errors.layOdds = 'Lay odds must be greater than 1.00.';
  }

  const commPct = parseNumber(input.commissionPercent);
  if (commPct.blank || commPct.invalid || commPct.value == null) {
    errors.commissionPercent = 'Please enter exchange commission.';
  } else if (commPct.value < 0 || commPct.value > 100) {
    errors.commissionPercent = 'Commission must be between 0% and 100%.';
  }

  if (
    !errors.layOdds &&
    !errors.commissionPercent &&
    layOdds.value != null &&
    commPct.value != null
  ) {
    const c = commPct.value / 100;
    if (!(layOdds.value - c > 0)) {
      errors.layOdds =
        'Lay odds must be greater than the commission rate (L − c > 0).';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateMatchedBettingResults({
        betType: input.betType as BetType,
        currency: input.currency,
        stake: stake.value!,
        backOdds: backOdds.value!,
        layOdds: layOdds.value!,
        commission: commPct.value! / 100,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate matched betting results.' },
      result: null,
    };
  }
}
