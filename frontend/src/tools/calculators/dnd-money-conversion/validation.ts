import { calculateConvert, calculateExchange, calculateSplit } from './calculation';
import {
  COIN_ORDER,
  type CoinAmounts,
  type CoinPurse,
  type DndCoin,
  type DndMoneyFieldErrors,
  type DndMoneyInput,
  type DndMoneyResult,
} from './types';

function parseNonNeg(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(t)) {
    return { value: null, blank: false, invalid: true };
  }
  if (!/^\d+(\.\d+)?$/.test(t)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function parsePurse(
  purse: CoinPurse,
  errors: DndMoneyFieldErrors
): CoinAmounts | null {
  const out: CoinAmounts = { cp: 0, sp: 0, ep: 0, gp: 0, pp: 0 };
  let ok = true;
  for (const coin of COIN_ORDER) {
    const p = parseNonNeg(purse[coin]);
    if (p.blank) {
      out[coin] = 0;
      continue;
    }
    if (p.invalid || p.value == null) {
      errors[coin] = `Enter a non-negative ${coin.toUpperCase()} amount.`;
      ok = false;
      continue;
    }
    out[coin] = p.value;
  }
  return ok ? out : null;
}

const COINS: readonly DndCoin[] = COIN_ORDER;

export function evaluateDndMoney(input: DndMoneyInput): {
  errors: DndMoneyFieldErrors;
  result: DndMoneyResult | null;
} {
  const errors: DndMoneyFieldErrors = {};

  if (
    input.mode !== 'convert' &&
    input.mode !== 'exchange' &&
    input.mode !== 'split'
  ) {
    return { errors: { form: 'Select a calculation mode.' }, result: null };
  }

  try {
    if (input.mode === 'convert') {
      const amounts = parsePurse(input.convert, errors);
      if (!amounts) return { errors, result: null };
      if (!COIN_ORDER.some((c) => amounts[c] > 0)) {
        return {
          errors: { form: 'Enter at least one coin amount.' },
          result: null,
        };
      }
      return { errors, result: calculateConvert(amounts) };
    }

    if (input.mode === 'exchange') {
      if (
        !COINS.includes(input.exchangeFrom) ||
        !COINS.includes(input.exchangeTo)
      ) {
        return {
          errors: { form: 'Select valid source and target coins.' },
          result: null,
        };
      }
      const amt = parseNonNeg(input.exchangeAmount);
      if (amt.blank || amt.invalid || amt.value == null) {
        errors.exchangeAmount = 'Enter a non-negative amount to exchange.';
        return { errors, result: null };
      }
      return {
        errors,
        result: calculateExchange(
          amt.value,
          input.exchangeFrom,
          input.exchangeTo
        ),
      };
    }

    const amounts = parsePurse(input.split, errors);
    const playersRaw = input.players.trim();
    if (!playersRaw) {
      errors.players = 'Enter the number of players.';
    } else if (!/^\d+$/.test(playersRaw)) {
      errors.players = 'Enter a whole number of players ≥ 1.';
    } else {
      const n = Number(playersRaw);
      if (!Number.isInteger(n) || n < 1) {
        errors.players = 'Enter a whole number of players ≥ 1.';
      } else if (n > 100) {
        errors.players = 'Player count is too large.';
      }
    }

    if (!amounts || errors.players) {
      return { errors, result: null };
    }
    if (!COIN_ORDER.some((c) => amounts[c] > 0)) {
      return {
        errors: { form: 'Enter at least one coin amount to split.' },
        result: null,
      };
    }

    return {
      errors,
      result: calculateSplit(amounts, Number(playersRaw)),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
