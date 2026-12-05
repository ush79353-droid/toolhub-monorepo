import {
  calculateNetPrice,
  generateTipFromNetResult,
} from './calculation';
import type {
  PriceSource,
  TipFromNetFieldErrors,
  TipFromNetInput,
  TipFromNetResult,
} from './types';

const MAX_MONEY = 1e12;
const MAX_PERCENT = 1000;

function parseNonNeg(raw: string): {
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

function requireMoney(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid amount.' };
  }
  if (p.value < 0) return { value: null, error: 'Amount cannot be negative.' };
  if (p.value > MAX_MONEY) return { value: null, error: 'Amount is too large.' };
  return { value: p.value };
}

function requirePercent(
  raw: string,
  blankMsg: string
): { value: number | null; error?: string } {
  const p = parseNonNeg(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid percentage.' };
  }
  if (p.value < 0) {
    return { value: null, error: 'Percentage cannot be negative.' };
  }
  if (p.value > MAX_PERCENT) {
    return { value: null, error: 'Percentage is too large.' };
  }
  return { value: p.value };
}

export function formatDisplayAmount(n: number): string {
  const r = Math.round(n * 1e6) / 1e6;
  return String(r);
}

/**
 * Resolve net from last-edited price source + tax, then tip/total.
 * Tip always uses net (pre-tax).
 */
export function evaluateTipFromNet(input: TipFromNetInput): {
  errors: TipFromNetFieldErrors;
  result: TipFromNetResult | null;
  synced?: Partial<Pick<TipFromNetInput, 'netPrice' | 'grossPrice'>>;
} {
  const errors: TipFromNetFieldErrors = {};
  const source: PriceSource = input.priceSource;

  const tax = requirePercent(
    input.taxPercent,
    'Please enter the tax percentage.'
  );
  if (tax.error) errors.taxPercent = tax.error;

  const tip = requirePercent(
    input.tipPercent,
    'Please enter the tip percentage.'
  );
  if (tip.error) errors.tipPercent = tip.error;

  let net: number | null = null;

  if (source === 'net') {
    const n = requireMoney(input.netPrice, 'Please enter the net price.');
    if (n.error) errors.netPrice = n.error;
    else net = n.value;
  } else {
    const g = requireMoney(input.grossPrice, 'Please enter the gross price.');
    if (g.error) errors.grossPrice = g.error;
    else if (g.value != null && tax.value != null) {
      try {
        net = calculateNetPrice(g.value, tax.value);
      } catch {
        errors.form = 'Unable to derive net price from gross and tax.';
      }
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    net == null ||
    tax.value == null ||
    tip.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = generateTipFromNetResult({
      netPrice: net,
      taxPercent: tax.value,
      tipPercent: tip.value,
      currency: input.currency,
    });
    // Only overwrite the derived price field — keep the edited source as typed.
    const synced =
      source === 'net'
        ? { grossPrice: formatDisplayAmount(result.grossPrice) }
        : { netPrice: formatDisplayAmount(result.netPrice) };
    return { errors, result, synced };
  } catch {
    return {
      errors: { form: 'Unable to calculate tip from net price.' },
      result: null,
    };
  }
}
