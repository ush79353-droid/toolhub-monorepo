import { generatePizzaTipResult } from './calculation';
import {
  recommendedPercentFor,
  type PizzaTipFieldErrors,
  type PizzaTipInput,
  type PizzaTipResult,
} from './types';
import { isServiceQuality } from './tip-policy';

const MAX_BILL = 1e12;
const MAX_TIP_PERCENT = 1000;
const MAX_PEOPLE = 500;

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

export function evaluatePizzaTip(input: PizzaTipInput): {
  errors: PizzaTipFieldErrors;
  result: PizzaTipResult | null;
} {
  const errors: PizzaTipFieldErrors = {};

  if (!isServiceQuality(input.service)) {
    return {
      errors: { form: 'Please select a valid service quality.' },
      result: null,
    };
  }
  if (input.delivered !== 'yes' && input.delivered !== 'no') {
    return {
      errors: { form: 'Please select delivery Yes or No.' },
      result: null,
    };
  }
  if (input.customTip !== 'sure' && input.customTip !== 'nah') {
    return {
      errors: { form: 'Please choose whether to leave a custom tip.' },
      result: null,
    };
  }
  if (input.splitEqually !== 'yes' && input.splitEqually !== 'no') {
    return {
      errors: { form: 'Please choose equal splitting Yes or No.' },
      result: null,
    };
  }

  const people = parseNumber(input.people);
  if (people.blank || people.invalid || people.value == null) {
    errors.people = 'Please enter the number of people.';
  } else if (!Number.isInteger(people.value) || !(people.value >= 1)) {
    errors.people = 'Number of people must be a whole number of at least 1.';
  } else if (people.value > MAX_PEOPLE) {
    errors.people = 'Number of people is too large.';
  }

  const bill = parseNumber(input.bill);
  if (bill.blank) {
    errors.bill = 'Please enter the bill amount.';
  } else if (bill.invalid || bill.value == null) {
    errors.bill = 'Please enter a valid bill amount.';
  } else if (bill.value < 0) {
    errors.bill = 'Bill cannot be negative.';
  } else if (bill.value > MAX_BILL) {
    errors.bill = 'Bill is too large.';
  }

  const tip = parseNumber(input.tipPercent);
  if (tip.blank || tip.invalid || tip.value == null) {
    errors.tipPercent = 'Please enter a tip percentage.';
  } else if (tip.value < 0) {
    errors.tipPercent = 'Tip percentage cannot be negative.';
  } else if (tip.value > MAX_TIP_PERCENT) {
    errors.tipPercent = 'Tip percentage is too large.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generatePizzaTipResult({
        people: people.value!,
        bill: bill.value!,
        currency: input.currency,
        service: input.service,
        delivered: input.delivered === 'yes',
        tipPercent: tip.value!,
        usingCustomTip: input.customTip === 'sure',
        splitEqually: input.splitEqually === 'yes',
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate the pizza tip.' },
      result: null,
    };
  }
}

/** Sync recommended % when not using custom tip. */
export function applyServiceOrDeliveryChange(
  input: PizzaTipInput,
  patch: Partial<Pick<PizzaTipInput, 'service' | 'delivered'>>
): PizzaTipInput {
  const next = { ...input, ...patch };
  if (next.customTip === 'nah') {
    next.tipPercent = String(
      recommendedPercentFor(next.service, next.delivered)
    );
  }
  return next;
}

export function applyCustomTipChoice(
  input: PizzaTipInput,
  customTip: PizzaTipInput['customTip']
): PizzaTipInput {
  if (customTip === 'nah') {
    return {
      ...input,
      customTip,
      tipPercent: String(
        recommendedPercentFor(input.service, input.delivered)
      ),
    };
  }
  return { ...input, customTip };
}
