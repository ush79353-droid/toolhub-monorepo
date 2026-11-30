/**
 * How Many Tables — input validation (pure).
 */

import { isSupportedCurrency } from '@/tools/shared/currency';
import { calculateHowManyTables } from './calculation';
import type {
  HowManyTablesFieldErrors,
  HowManyTablesInput,
  HowManyTablesResult,
} from './types';
import { MAX_TABLE_GROUPS } from './types';

const MAX_DIM = 1_000_000;
const MAX_GUESTS = 1_000_000;
const MAX_MONEY = 1_000_000_000;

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

function requirePositive(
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
  if (n === 0) return `${label} must be greater than zero.`;
  if (n > MAX_DIM) return `${label} is too large.`;
  return undefined;
}

function requireNonNeg(
  raw: string,
  label: string,
  allowEmpty: boolean,
  max = MAX_DIM
): string | undefined {
  if (trim(raw) === '') {
    return allowEmpty ? undefined : `${label} is required.`;
  }
  const n = parseNumber(raw);
  if (n === null) return `${label} must be a valid number.`;
  if (n < 0) return `${label} cannot be negative.`;
  if (n > max) return `${label} is too large.`;
  return undefined;
}

export function validateTableInputs(input: HowManyTablesInput): {
  ok: boolean;
  errors: HowManyTablesFieldErrors;
} {
  const errors: HowManyTablesFieldErrors = {};

  if (!isSupportedCurrency(input.currency)) {
    errors.form = 'Unsupported currency.';
  }

  // Space / comfort
  if (input.comfort === 'custom') {
    const e = requirePositive(input.spacePerPerson, 'Space per person', false);
    if (e) errors.spacePerPerson = e;
  }

  const needsDims =
    input.mode === 'seating-capacity' || input.mode === 'tables-needed';

  if (needsDims) {
    if (input.shape === 'rectangular') {
      const le = requirePositive(input.length, 'Table length', false);
      if (le) errors.length = le;
      const we = requirePositive(input.width, 'Table width', false);
      if (we) errors.width = we;
    } else {
      const de = requirePositive(input.diameter, 'Table diameter', false);
      if (de) errors.diameter = de;
    }
    if (
      input.shape === 'rectangular' &&
      (input.sideConfig === 'long-and-ends' ||
        (input.sideConfig === 'custom' && input.accessibleEnds !== '0'))
    ) {
      const se = requirePositive(input.seatsPerEnd, 'Seats per end', false);
      if (se) errors.seatsPerEnd = se;
    }
  }

  if (input.mode === 'tables-needed') {
    if (input.useGuestBreakdown) {
      const a = requireNonNeg(input.adults, 'Adults', false, MAX_GUESTS);
      if (a) errors.adults = a;
      const c = requireNonNeg(input.children, 'Children', false, MAX_GUESTS);
      if (c) errors.children = c;
      const s = requireNonNeg(input.staff, 'Staff', false, MAX_GUESTS);
      if (s) errors.staff = s;
    } else {
      const g = requireNonNeg(input.guests, 'Guests', false, MAX_GUESTS);
      if (g) errors.guests = g;
    }
    const r = requireNonNeg(
      input.reservedSeatsPerTable,
      'Reserved seats',
      true,
      100
    );
    if (r) errors.reservedSeatsPerTable = r;
    const av = requireNonNeg(
      input.availableTables,
      'Available tables',
      true,
      MAX_GUESTS
    );
    if (av) errors.availableTables = av;

    // Zero capacity after validation of dims will be caught via form after calc
  }

  if (input.mode === 'required-table-size') {
    const rs = requirePositive(input.requiredSeats, 'Required seats', false);
    if (rs) {
      // Allow integer seats
      const n = parseNumber(input.requiredSeats);
      if (n !== null && n > 0 && !Number.isInteger(n)) {
        errors.requiredSeats = 'Required seats must be a whole number.';
      } else if (n !== null && Number.isInteger(n) && n > 0) {
        // ok — clear false positive from requirePositive if any
      } else {
        errors.requiredSeats = rs;
      }
    } else {
      const n = parseNumber(input.requiredSeats);
      if (n !== null && !Number.isInteger(n)) {
        errors.requiredSeats = 'Required seats must be a whole number.';
      }
    }
    if (
      input.shape === 'rectangular' &&
      (input.sideConfig === 'long-and-ends' ||
        (input.sideConfig === 'custom' && input.accessibleEnds !== '0'))
    ) {
      const se = requireNonNeg(input.seatsPerEnd, 'Seats per end', false, 20);
      if (se) errors.seatsPerEnd = se;
    }
  }

  if (input.mode === 'mixed-tables') {
    if (input.tableGroups.length === 0) {
      errors.form = 'Add at least one table group.';
    }
    if (input.tableGroups.length > MAX_TABLE_GROUPS) {
      errors.form = `At most ${MAX_TABLE_GROUPS} table groups.`;
    }
    const groupErrors: NonNullable<HowManyTablesFieldErrors['groups']> = {};
    for (const g of input.tableGroups) {
      const ge: Partial<Record<'quantity' | 'seatsPerTable' | 'label', string>> =
        {};
      if (!trim(g.label)) ge.label = 'Label is required.';
      const q = parseNumber(g.quantity);
      if (trim(g.quantity) === '' || q === null || !Number.isInteger(q)) {
        ge.quantity = 'Quantity must be a whole number.';
      } else if (q < 1) ge.quantity = 'Quantity must be at least 1.';
      else if (q > MAX_GUESTS) ge.quantity = 'Quantity is too large.';
      const s = parseNumber(g.seatsPerTable);
      if (trim(g.seatsPerTable) === '' || s === null || !Number.isInteger(s)) {
        ge.seatsPerTable = 'Seats per table must be a whole number.';
      } else if (s < 1) ge.seatsPerTable = 'Seats per table must be at least 1.';
      else if (s > 500) ge.seatsPerTable = 'Seats per table is too large.';
      if (Object.keys(ge).length) groupErrors[g.id] = ge;
    }
    if (Object.keys(groupErrors).length) errors.groups = groupErrors;

    if (input.useGuestBreakdown) {
      const a = requireNonNeg(input.adults, 'Adults', true, MAX_GUESTS);
      if (a) errors.adults = a;
      const c = requireNonNeg(input.children, 'Children', true, MAX_GUESTS);
      if (c) errors.children = c;
      const s = requireNonNeg(input.staff, 'Staff', true, MAX_GUESTS);
      if (s) errors.staff = s;
    } else if (trim(input.guests) !== '') {
      const g = requireNonNeg(input.guests, 'Guests', true, MAX_GUESTS);
      if (g) errors.guests = g;
    }
  }

  if (input.showRental) {
    const ct = requireNonNeg(input.costPerTable, 'Cost per table', false, MAX_MONEY);
    if (ct) errors.costPerTable = ct;
    const cc = requireNonNeg(input.costPerChair, 'Cost per chair', false, MAX_MONEY);
    if (cc) errors.costPerChair = cc;
    for (const [key, label, raw] of [
      ['setupFee', 'Setup fee', input.setupFee],
      ['deliveryFee', 'Delivery fee', input.deliveryFee],
    ] as const) {
      const e = requireNonNeg(raw, label, true, MAX_MONEY);
      if (e) (errors as Record<string, string>)[key] = e;
    }
    if (input.rentalDiscountType !== 'none') {
      if (input.rentalDiscountType === 'percentage') {
        const p = parseNumber(input.rentalDiscountValue);
        if (p === null || p < 0 || p > 100) {
          errors.rentalDiscountValue = 'Discount percent must be 0–100.';
        }
      } else {
        const e = requireNonNeg(
          input.rentalDiscountValue,
          'Discount',
          false,
          MAX_MONEY
        );
        if (e) errors.rentalDiscountValue = e;
      }
    }
    if (trim(input.rentalTaxPercent) !== '') {
      const t = parseNumber(input.rentalTaxPercent);
      if (t === null || t < 0 || t > 100) {
        errors.rentalTaxPercent = 'Tax rate must be 0–100%.';
      }
    }
  }

  if (input.showVenue) {
    const c = requireNonNeg(input.clearance, 'Clearance', false, MAX_DIM);
    if (c) errors.clearance = c;
    if (trim(input.venueArea) !== '') {
      const v = requirePositive(input.venueArea, 'Venue area', false);
      if (v) errors.venueArea = v;
    }
  }

  // Zero seats / tables needed capacity check after dims valid
  if (
    !errors.length &&
    !errors.width &&
    !errors.diameter &&
    !errors.spacePerPerson &&
    input.mode === 'tables-needed'
  ) {
    // Will compute in evaluate — soft form message if capacity 0
  }

  const ok = !hasHowManyTablesErrors(errors);
  return { ok, errors };
}

export function hasHowManyTablesErrors(
  errors: HowManyTablesFieldErrors
): boolean {
  if (errors.form) return true;
  if (errors.groups && Object.keys(errors.groups).length) return true;
  return Object.keys(errors).some(
    (k) => k !== 'groups' && !!(errors as Record<string, unknown>)[k]
  );
}

export function evaluateHowManyTables(input: HowManyTablesInput): {
  errors: HowManyTablesFieldErrors;
  result: HowManyTablesResult | null;
} {
  const { errors, ok } = validateTableInputs(input);
  if (!ok) {
    return { errors, result: null };
  }

  const result = calculateHowManyTables(input);

  if (
    input.mode === 'tables-needed' &&
    result.breakdown.seatsPerTable <= 0
  ) {
    return {
      errors: {
        ...errors,
        form: 'Table capacity is zero — increase dimensions or reduce space per person.',
      },
      result: null,
    };
  }

  if (
    input.mode === 'seating-capacity' &&
    result.breakdown.seatsPerTable <= 0
  ) {
    return {
      errors: {
        ...errors,
        form: 'No seats fit with the current dimensions and spacing.',
      },
      result: null,
    };
  }

  return { errors, result };
}
