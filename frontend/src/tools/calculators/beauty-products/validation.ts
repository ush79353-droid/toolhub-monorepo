import { isValidIsoDate } from '@/tools/calculators/edd/calculation';

import {
  calculateBeautyProducts,
  toCanonical,
  unitsCompatible,
} from './calculation';
import {
  type BeautyFieldErrors,
  type BeautyProductsInput,
  type BeautyProductsResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, true);
  if (base.error || base.value === null) return base;
  if (!(base.value > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return base;
}

export function evaluateBeautyProducts(input: BeautyProductsInput): {
  errors: BeautyFieldErrors;
  result: BeautyProductsResult | null;
} {
  const errors: BeautyFieldErrors = {};

  const qty = parsePositive(input.quantity, 'product quantity');
  if (qty.error) errors.quantity = qty.error;

  const usable = parseNonNeg(input.usablePercent, 'usable product %', true);
  if (usable.error) errors.usablePercent = usable.error;
  else if (usable.value != null && (usable.value < 0 || usable.value > 100)) {
    errors.usablePercent = 'Usable product must be between 0% and 100%.';
  }

  const price = parseNonNeg(input.price, 'product price', true);
  if (price.error) errors.price = price.error;

  if (!unitsCompatible(input.quantityUnit, input.appUnit)) {
    errors.units =
      'Product quantity and per-application units must share the same dimension (volume or mass). Mass↔volume needs density (not modeled here).';
  }

  let perAppCanon: number | null = null;
  if (input.productType === 'perfume' && input.useSprayModel) {
    const sprays = parsePositive(input.spraysPerApp, 'sprays per application');
    const ml = parsePositive(input.mlPerSpray, 'mL per spray');
    if (sprays.error) errors.spraysPerApp = sprays.error;
    if (ml.error) errors.mlPerSpray = ml.error;
    if (
      !sprays.error &&
      !ml.error &&
      sprays.value != null &&
      ml.value != null
    ) {
      perAppCanon = sprays.value * ml.value;
      if (input.quantityUnit !== 'mL' && input.quantityUnit !== 'L' && input.quantityUnit !== 'fl_oz') {
        errors.units =
          'Spray model assumes volume (mL). Switch product quantity to a volume unit.';
      }
    }
  } else {
    const perApp = parsePositive(
      input.quantityPerApp,
      'product per application'
    );
    if (perApp.error) errors.quantityPerApp = perApp.error;
    else if (perApp.value != null) {
      perAppCanon = toCanonical(perApp.value, input.appUnit);
    }
  }

  const apps = parseNonNeg(
    input.appsPerUsageDay,
    'applications per usage day',
    true
  );
  if (apps.error) errors.appsPerUsageDay = apps.error;

  const days = parseNonNeg(input.usageDaysPerWeek, 'usage days per week', true);
  if (days.error) errors.usageDaysPerWeek = days.error;
  else if (days.value != null && days.value > 7) {
    errors.usageDaysPerWeek = 'Usage days per week cannot exceed 7.';
  }

  const start = input.startDate.trim();
  if (start !== '' && !isValidIsoDate(start)) {
    errors.startDate = 'Enter a valid start date.';
  }

  let bQty: number | null = null;
  let bUsable: number | null = null;
  let bPrice: number | null = null;
  let bPerApp: number | null = null;
  let bApps: number | null = null;
  let bDays: number | null = null;

  if (input.compareEnabled) {
    if (!unitsCompatible(input.bQuantityUnit, input.bAppUnit)) {
      errors.bUnits =
        'Product B quantity and per-application units must match dimension.';
    }
    const q = parsePositive(input.bQuantity, 'Product B quantity');
    if (q.error) errors.bQuantity = q.error;
    else bQty = q.value;

    const u = parseNonNeg(input.bUsablePercent, 'Product B usable %', true);
    if (u.error) errors.bUsablePercent = u.error;
    else if (u.value != null && u.value > 100) {
      errors.bUsablePercent = 'Product B usable % cannot exceed 100.';
    } else bUsable = u.value;

    const p = parseNonNeg(input.bPrice, 'Product B price', true);
    if (p.error) errors.bPrice = p.error;
    else bPrice = p.value;

    const pa = parsePositive(input.bQuantityPerApp, 'Product B per application');
    if (pa.error) errors.bQuantityPerApp = pa.error;
    else if (pa.value != null) {
      bPerApp = toCanonical(pa.value, input.bAppUnit);
    }

    const a = parseNonNeg(input.bAppsPerUsageDay, 'Product B apps/day', true);
    if (a.error) errors.bAppsPerUsageDay = a.error;
    else bApps = a.value;

    const d = parseNonNeg(input.bUsageDaysPerWeek, 'Product B days/week', true);
    if (d.error) errors.bUsageDaysPerWeek = d.error;
    else if (d.value != null && d.value > 7) {
      errors.bUsageDaysPerWeek = 'Product B usage days cannot exceed 7.';
    } else bDays = d.value;
  }

  const open = input.openingDate.trim();
  if (open !== '' && !isValidIsoDate(open)) {
    errors.openingDate = 'Enter a valid opening date.';
  }
  const exp = input.expirationDate.trim();
  if (exp !== '' && !isValidIsoDate(exp)) {
    errors.expirationDate = 'Enter a valid expiration date.';
  }
  let paoMonths: number | null = null;
  if (input.paoMonths.trim() !== '') {
    const pao = parseNonNeg(input.paoMonths, 'period after opening (months)', true);
    if (pao.error) errors.paoMonths = pao.error;
    else paoMonths = pao.value;
  }
  if (input.paoMonths.trim() !== '' && open === '') {
    errors.openingDate = 'Add an opening date when using period-after-opening.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    qty.value == null ||
    usable.value == null ||
    price.value == null ||
    perAppCanon == null ||
    apps.value == null ||
    days.value == null
  ) {
    return { errors, result: null };
  }

  if (input.compareEnabled) {
    if (
      bQty == null ||
      bUsable == null ||
      bPrice == null ||
      bPerApp == null ||
      bApps == null ||
      bDays == null
    ) {
      return { errors, result: null };
    }
  }

  try {
    const result = calculateBeautyProducts({
      productType: input.productType,
      currency: input.currency,
      quantity: qty.value,
      quantityUnit: input.quantityUnit,
      usablePercent: usable.value,
      price: price.value,
      quantityPerAppCanonical: perAppCanon,
      appsPerUsageDay: apps.value,
      usageDaysPerWeek: days.value,
      startDate: start,
      compareEnabled: input.compareEnabled,
      bQuantity: bQty ?? 0,
      bQuantityUnit: input.bQuantityUnit,
      bUsablePercent: bUsable ?? 100,
      bPrice: bPrice ?? 0,
      bQuantityPerAppCanonical: bPerApp ?? 0,
      bAppsPerUsageDay: bApps ?? 0,
      bUsageDaysPerWeek: bDays ?? 0,
      openingDate: open,
      paoMonths,
      expirationDate: exp,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
