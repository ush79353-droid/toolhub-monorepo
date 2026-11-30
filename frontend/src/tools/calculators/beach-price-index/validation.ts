import { calculateBeachPriceIndexResult } from './calculation';
import {
  BEACH_CATEGORIES,
  type BeachCategory,
  type BeachPriceIndexFieldErrors,
  type BeachPriceIndexInput,
  type BeachPriceIndexResult,
  type BeachPrices,
} from './types';

function parseMoney(
  raw: string,
  label: string
): { value: number | null; filled: boolean; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null, filled: false };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, filled: true, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return {
      value: null,
      filled: true,
      error: `${label} cannot be negative.`,
    };
  }
  if (n > 1_000_000_000) {
    return {
      value: null,
      filled: true,
      error: `${label} is unusually large.`,
    };
  }
  return { value: n, filled: true };
}

function parseNonNegInt(
  raw: string,
  label: string,
  opts?: { min?: number; allowZero?: boolean }
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  const min = opts?.min ?? (opts?.allowZero ? 0 : 1);
  if (n < min) {
    return {
      value: null,
      error: `${label} must be at least ${min}.`,
    };
  }
  return { value: n };
}

function parseNonNeg(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parseBasket(
  fields: Record<BeachCategory, string>,
  errors: BeachPriceIndexFieldErrors,
  prefix = ''
): { prices: BeachPrices | null; filledCount: number; complete: boolean } {
  const prices = {
    sunscreen: 0,
    water: 0,
    beer: 0,
    iceCream: 0,
    lunch: 0,
    facilityFee: 0,
  } as BeachPrices;
  let filledCount = 0;
  let hasError = false;

  for (const { key, label } of BEACH_CATEGORIES) {
    const errKey = (prefix
      ? `${prefix}${key[0].toUpperCase()}${key.slice(1)}`
      : key) as keyof BeachPriceIndexFieldErrors;
    // Map prefix+key properly for a/b fields
    let fieldErrorKey: keyof BeachPriceIndexFieldErrors = key;
    if (prefix === 'a') {
      const map: Record<BeachCategory, keyof BeachPriceIndexFieldErrors> = {
        sunscreen: 'aSunscreen',
        water: 'aWater',
        beer: 'aBeer',
        iceCream: 'aIceCream',
        lunch: 'aLunch',
        facilityFee: 'aFacilityFee',
      };
      fieldErrorKey = map[key];
    } else if (prefix === 'b') {
      const map: Record<BeachCategory, keyof BeachPriceIndexFieldErrors> = {
        sunscreen: 'bSunscreen',
        water: 'bWater',
        beer: 'bBeer',
        iceCream: 'bIceCream',
        lunch: 'bLunch',
        facilityFee: 'bFacilityFee',
      };
      fieldErrorKey = map[key];
    }

    const parsed = parseMoney(fields[key], label);
    if (parsed.error) {
      errors[fieldErrorKey] = parsed.error;
      hasError = true;
    } else if (parsed.filled && parsed.value != null) {
      prices[key] = parsed.value;
      filledCount += 1;
    }
    void errKey;
  }

  if (hasError) return { prices: null, filledCount, complete: false };
  return {
    prices: filledCount > 0 ? prices : null,
    filledCount,
    complete: filledCount === 6,
  };
}

export function evaluateBeachPriceIndex(input: BeachPriceIndexInput): {
  errors: BeachPriceIndexFieldErrors;
  result: BeachPriceIndexResult | null;
} {
  const errors: BeachPriceIndexFieldErrors = {};

  const main = parseBasket(
    {
      sunscreen: input.sunscreen,
      water: input.water,
      beer: input.beer,
      iceCream: input.iceCream,
      lunch: input.lunch,
      facilityFee: input.facilityFee,
    },
    errors
  );

  let compare: Parameters<typeof calculateBeachPriceIndexResult>[0]['compare'] =
    null;
  if (input.compareOpen) {
    const a = parseBasket(
      {
        sunscreen: input.aSunscreen,
        water: input.aWater,
        beer: input.aBeer,
        iceCream: input.aIceCream,
        lunch: input.aLunch,
        facilityFee: input.aFacilityFee,
      },
      errors,
      'a'
    );
    const b = parseBasket(
      {
        sunscreen: input.bSunscreen,
        water: input.bWater,
        beer: input.bBeer,
        iceCream: input.bIceCream,
        lunch: input.bLunch,
        facilityFee: input.bFacilityFee,
      },
      errors,
      'b'
    );
    compare = {
      aName: input.destAName.trim() || 'Beach A',
      bName: input.destBName.trim() || 'Beach B',
      aPrices: a.prices,
      bPrices: b.prices,
      aComplete: a.complete,
      bComplete: b.complete,
    };
  }

  let vacation: Parameters<
    typeof calculateBeachPriceIndexResult
  >[0]['vacation'] = null;
  if (input.vacationOpen) {
    const travelers = parseNonNegInt(input.travelers, 'Travelers', { min: 1 });
    if (travelers.error) errors.travelers = travelers.error;
    const days = parseNonNegInt(input.beachDays, 'Beach days', { min: 1 });
    if (days.error) errors.beachDays = days.error;
    const additional = parseNonNeg(input.additionalDaily, 'Additional daily');
    if (additional.error) errors.additionalDaily = additional.error;

    const qtyMap: Record<BeachCategory, string> = {
      sunscreen: input.qtySunscreen,
      water: input.qtyWater,
      beer: input.qtyBeer,
      iceCream: input.qtyIceCream,
      lunch: input.qtyLunch,
      facilityFee: input.qtyFacilityFee,
    };
    const qtyErrMap: Record<BeachCategory, keyof BeachPriceIndexFieldErrors> = {
      sunscreen: 'qtySunscreen',
      water: 'qtyWater',
      beer: 'qtyBeer',
      iceCream: 'qtyIceCream',
      lunch: 'qtyLunch',
      facilityFee: 'qtyFacilityFee',
    };
    const quantities = {} as Record<BeachCategory, number>;
    let qtyOk = true;
    for (const { key, label } of BEACH_CATEGORIES) {
      const q = parseNonNegInt(qtyMap[key], `${label} quantity`, {
        allowZero: true,
        min: 0,
      });
      if (q.error) {
        errors[qtyErrMap[key]] = q.error;
        qtyOk = false;
      } else {
        quantities[key] = q.value ?? 0;
      }
    }

    if (
      qtyOk &&
      travelers.value != null &&
      days.value != null &&
      !additional.error
    ) {
      vacation = {
        quantities,
        additionalDaily: additional.value ?? 0,
        travelers: travelers.value,
        beachDays: days.value,
      };
    }
  }

  let budget: Parameters<typeof calculateBeachPriceIndexResult>[0]['budget'] =
    null;
  if (input.budgetOpen) {
    const b = parseNonNeg(input.totalBudget, 'Total budget');
    if (b.error) errors.totalBudget = b.error;
    else if (b.value == null) {
      errors.totalBudget = 'Enter a vacation budget.';
    } else {
      budget = { totalBudget: b.value };
    }
  }

  const hasBlocking =
    Boolean(errors.sunscreen) ||
    Boolean(errors.water) ||
    Boolean(errors.beer) ||
    Boolean(errors.iceCream) ||
    Boolean(errors.lunch) ||
    Boolean(errors.facilityFee);

  if (hasBlocking) {
    return { errors, result: null };
  }

  if (main.prices == null && main.filledCount === 0 && !input.compareOpen) {
    return { errors, result: null };
  }

  try {
    const result = calculateBeachPriceIndexResult({
      currency: input.currency,
      prices: main.prices,
      filledCount: main.filledCount,
      complete: main.complete,
      compare,
      vacation: vacation && main.prices ? vacation : null,
      budget,
    });
    return { errors, result };
  } catch {
    errors.form = 'Unable to calculate with the current inputs.';
    return { errors, result: null };
  }
}
