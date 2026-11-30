/**
 * House Cleaning Cost Calculator — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateHouseCleaning } from './calculation';
import type {
  HouseCleaningFieldErrors,
  HouseCleaningInput,
  HouseCleaningResult,
} from './types';
import { MAX_EXTRAS, MAX_ROOMS } from './types';

const MAX_MONEY = 1_000_000_000;
const MAX_HOURS = 10_000;
const MAX_AREA = 10_000_000;
const MAX_QTY = 10_000;
const MAX_PERCENT = 100;

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function requireNonNegMoney(
  raw: string,
  label: string,
  allowEmpty: boolean
): string | undefined {
  if (trim(raw) === '') {
    return allowEmpty ? undefined : `${label} is required.`;
  }
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  if (n > MAX_MONEY) return `${label} is too large.`;
  return undefined;
}

function requireNonNegOptional(
  raw: string,
  label: string
): string | undefined {
  if (trim(raw) === '') return undefined;
  return requireNonNegMoney(raw, label, false);
}

export function validateHouseCleaningInput(input: HouseCleaningInput): {
  ok: boolean;
  errors: HouseCleaningFieldErrors;
} {
  const errors: HouseCleaningFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  if (input.mode === 'hourly') {
    const rateErr = requireNonNegMoney(input.hourlyRate, 'Hourly rate', false);
    if (rateErr) errors.hourlyRate = rateErr;

    if (trim(input.hours) === '') {
      errors.hours = 'Working hours are required.';
    } else {
      const h = parseNumber(input.hours);
      if (h === null) errors.hours = 'Working hours must be a valid number.';
      else if (h < 0) errors.hours = 'Working hours cannot be negative.';
      else if (h > MAX_HOURS) errors.hours = 'Working hours are too large.';
    }

    if (trim(input.cleaners) === '') {
      errors.cleaners = 'Number of cleaners is required.';
    } else {
      const c = parseNumber(input.cleaners);
      if (c === null || !Number.isInteger(c)) {
        errors.cleaners = 'Cleaners must be a whole number.';
      } else if (c < 1) {
        errors.cleaners = 'At least one cleaner is required for hourly pricing.';
      } else if (c > 500) {
        errors.cleaners = 'Number of cleaners is too large.';
      }
    }
  }

  if (input.mode === 'area') {
    if (trim(input.area) === '') {
      errors.area = 'Property area is required.';
    } else {
      const a = parseNumber(input.area);
      if (a === null) errors.area = 'Area must be a valid number.';
      else if (a < 0) errors.area = 'Area cannot be negative.';
      else if (a === 0) errors.area = 'Area must be greater than zero.';
      else if (a > MAX_AREA) errors.area = 'Area is too large.';
    }

    const rateErr = requireNonNegMoney(
      input.areaRate,
      'Price per unit area',
      false
    );
    if (rateErr) errors.areaRate = rateErr;
  }

  if (input.mode === 'rooms') {
    if (input.rooms.length === 0) {
      errors.form = 'Add at least one room for room-based pricing.';
    }
    if (input.rooms.length > MAX_ROOMS) {
      errors.form = `At most ${MAX_ROOMS} rooms.`;
    }
    const roomErrors: NonNullable<HouseCleaningFieldErrors['rooms']> = {};
    const names = new Set<string>();
    for (const room of input.rooms) {
      const re: Partial<
        Record<'name' | 'quantity' | 'pricePerRoom', string>
      > = {};
      const name = trim(room.name);
      if (!name) re.name = 'Room name is required.';
      else {
        const key = name.toLowerCase();
        if (names.has(key)) re.name = 'Duplicate room name.';
        names.add(key);
      }
      if (trim(room.quantity) === '') {
        re.quantity = 'Quantity is required.';
      } else {
        const q = parseNumber(room.quantity);
        if (q === null || !Number.isInteger(q)) {
          re.quantity = 'Quantity must be a whole number.';
        } else if (q < 1) re.quantity = 'Quantity must be at least 1.';
        else if (q > MAX_QTY) re.quantity = 'Quantity is too large.';
      }
      const pErr = requireNonNegMoney(
        room.pricePerRoom,
        'Price per room',
        false
      );
      if (pErr) re.pricePerRoom = pErr;
      if (Object.keys(re).length) roomErrors[room.id] = re;
    }
    if (Object.keys(roomErrors).length) errors.rooms = roomErrors;
  }

  if (input.extras.length > MAX_EXTRAS) {
    errors.form = `At most ${MAX_EXTRAS} extra services.`;
  }
  const extraErrors: NonNullable<HouseCleaningFieldErrors['extras']> = {};
  for (const extra of input.extras) {
    const ee: Partial<Record<'name' | 'quantity' | 'unitPrice', string>> = {};
    if (!trim(extra.name)) ee.name = 'Service name is required.';
    if (trim(extra.quantity) === '') {
      ee.quantity = 'Quantity is required.';
    } else {
      const q = parseNumber(extra.quantity);
      if (q === null || !Number.isInteger(q)) {
        ee.quantity = 'Quantity must be a whole number.';
      } else if (q < 1) ee.quantity = 'Quantity must be at least 1.';
      else if (q > MAX_QTY) ee.quantity = 'Quantity is too large.';
    }
    const pErr = requireNonNegMoney(extra.unitPrice, 'Unit price', false);
    if (pErr) ee.unitPrice = pErr;
    if (Object.keys(ee).length) extraErrors[extra.id] = ee;
  }
  if (Object.keys(extraErrors).length) errors.extras = extraErrors;

  if (input.serviceSurchargeType !== 'none') {
    if (input.serviceSurchargeType === 'percentage') {
      const p = parseNumber(input.serviceSurchargeValue);
      if (trim(input.serviceSurchargeValue) === '' || p === null) {
        errors.serviceSurchargeValue = 'Enter a surcharge percentage.';
      } else if (p < 0 || p > MAX_PERCENT) {
        errors.serviceSurchargeValue = 'Surcharge percent must be 0–100.';
      }
    } else {
      const e = requireNonNegMoney(
        input.serviceSurchargeValue,
        'Service surcharge',
        false
      );
      if (e) errors.serviceSurchargeValue = e;
    }
  }

  if (!input.suppliesIncluded) {
    const m = requireNonNegOptional(input.materialsCost, 'Materials cost');
    if (m) errors.materialsCost = m;
    const eq = requireNonNegOptional(input.equipmentCost, 'Equipment cost');
    if (eq) errors.equipmentCost = eq;
  }

  const feeFields: {
    key: keyof HouseCleaningFieldErrors;
    raw: string;
    label: string;
  }[] = [
    { key: 'travelFee', raw: input.travelFee, label: 'Travel fee' },
    { key: 'parkingFee', raw: input.parkingFee, label: 'Parking fee' },
    {
      key: 'serviceCallFee',
      raw: input.serviceCallFee,
      label: 'Service call fee',
    },
    {
      key: 'minimumBooking',
      raw: input.minimumBooking,
      label: 'Minimum booking fee',
    },
    { key: 'otherFees', raw: input.otherFees, label: 'Other fees' },
  ];
  for (const f of feeFields) {
    const e = requireNonNegOptional(f.raw, f.label);
    if (e) (errors as Record<string, string>)[f.key] = e;
  }

  if (input.discountType !== 'none') {
    if (input.discountType === 'percentage') {
      const p = parseNumber(input.discountValue);
      if (trim(input.discountValue) === '' || p === null) {
        errors.discountValue = 'Enter a discount percentage.';
      } else if (p < 0 || p > MAX_PERCENT) {
        errors.discountValue = 'Discount percent must be 0–100.';
      }
    } else {
      const e = requireNonNegMoney(input.discountValue, 'Fixed discount', false);
      if (e) errors.discountValue = e;
      // Cap vs subtotal is applied in engine; reject only absurd values here.
    }
  }

  if (trim(input.taxPercent) !== '') {
    const t = parseNumber(input.taxPercent);
    if (t === null) errors.taxPercent = 'Tax rate must be a valid number.';
    else if (t < 0) errors.taxPercent = 'Tax rate cannot be negative.';
    else if (t > MAX_PERCENT) errors.taxPercent = 'Tax rate must be 0–100%.';
  }

  if (input.frequency === 'custom') {
    if (trim(input.customVisitsPerYear) === '') {
      errors.customVisitsPerYear = 'Enter visits per year.';
    } else {
      const v = parseNumber(input.customVisitsPerYear);
      if (v === null || !Number.isInteger(v)) {
        errors.customVisitsPerYear = 'Visits must be a whole number.';
      } else if (v < 1) {
        errors.customVisitsPerYear = 'Visits must be at least 1.';
      } else if (v > 366) {
        errors.customVisitsPerYear = 'Visits per year is too large.';
      }
    }
  }

  if (input.showBudget) {
    const e = requireNonNegMoney(input.cleaningBudget, 'Cleaning budget', false);
    if (e) errors.cleaningBudget = e;
  }

  if (input.showCompare) {
    const h = requireNonNegMoney(
      input.compareHourly,
      'Hourly estimate',
      false
    );
    if (h) errors.compareHourly = h;
    const a = requireNonNegMoney(input.compareArea, 'Area estimate', false);
    if (a) errors.compareArea = a;
    const r = requireNonNegMoney(input.compareRooms, 'Rooms estimate', false);
    if (r) errors.compareRooms = r;
  }

  const ok = !hasHouseCleaningErrors(errors);
  return { ok, errors };
}

export function hasHouseCleaningErrors(
  errors: HouseCleaningFieldErrors
): boolean {
  if (errors.form) return true;
  if (errors.rooms && Object.keys(errors.rooms).length) return true;
  if (errors.extras && Object.keys(errors.extras).length) return true;
  return Object.keys(errors).some(
    (k) =>
      k !== 'rooms' &&
      k !== 'extras' &&
      !!(errors as Record<string, unknown>)[k]
  );
}

export function evaluateHouseCleaning(input: HouseCleaningInput): {
  errors: HouseCleaningFieldErrors;
  result: HouseCleaningResult | null;
} {
  const { errors, ok } = validateHouseCleaningInput(input);
  if (!ok) {
    return { errors, result: null };
  }
  return { errors, result: calculateHouseCleaning(input) };
}
