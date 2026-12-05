import { isValidIsoDate } from '@/tools/calculators/edd/calculation';

import {
  calculateCoronavirusMask,
  calculateMasksPerActiveDayFromHours,
  inclusiveDaysBetween,
  planningAmountToDays,
} from './calculation';
import {
  type CoronavirusMaskFieldErrors,
  type CoronavirusMaskInput,
  type CoronavirusMaskResult,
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

function parseNonNegInt(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, required);
  if (base.error || base.value === null) return base;
  if (!Number.isInteger(base.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return base;
}

export function evaluateCoronavirusMask(input: CoronavirusMaskInput): {
  errors: CoronavirusMaskFieldErrors;
  result: CoronavirusMaskResult | null;
} {
  const errors: CoronavirusMaskFieldErrors = {};

  const daysWeek = parseNonNeg(input.activeDaysPerWeek, 'active days per week', true);
  if (daysWeek.error) errors.activeDaysPerWeek = daysWeek.error;
  else if (daysWeek.value != null && daysWeek.value > 7) {
    errors.activeDaysPerWeek = 'Active days per week cannot exceed 7.';
  }

  let masksPerDay: number | null = null;
  if (input.masksPerDayMode === 'hours') {
    const wear = parseNonNeg(input.wearHoursPerDay, 'wear hours per day', true);
    const perMask = parseNonNeg(input.hoursPerMask, 'hours per mask', true);
    if (wear.error) errors.wearHoursPerDay = wear.error;
    if (perMask.error) errors.hoursPerMask = perMask.error;
    else if (perMask.value != null && !(perMask.value > 0)) {
      errors.hoursPerMask = 'Hours per mask must be greater than zero.';
    }
    if (
      !wear.error &&
      !perMask.error &&
      wear.value != null &&
      perMask.value != null &&
      perMask.value > 0
    ) {
      masksPerDay = calculateMasksPerActiveDayFromHours(wear.value, perMask.value);
    }
  } else {
    const m = parseNonNegInt(input.masksPerActiveDay, 'masks per active day', true);
    if (m.error) errors.masksPerActiveDay = m.error;
    else masksPerDay = m.value;
  }

  let planningDays: number | null = null;
  let isEstimateFromWeekly = true;

  if (input.useDateRange) {
    const start = input.startDate.trim();
    const end = input.endDate.trim();
    if (!isValidIsoDate(start)) errors.startDate = 'Enter a valid start date.';
    if (!isValidIsoDate(end)) errors.endDate = 'Enter a valid end date.';
    if (!errors.startDate && !errors.endDate) {
      try {
        planningDays = inclusiveDaysBetween(start, end);
        isEstimateFromWeekly = true; // still using days/week ratio unless exact weekday calendar
      } catch {
        errors.dates = 'End date must be on or after start date.';
      }
    }
  } else {
    const amt = parseNonNeg(input.planningAmount, 'planning period', true);
    if (amt.error) errors.planningAmount = amt.error;
    else if (amt.value != null && !(amt.value > 0)) {
      errors.planningAmount = 'Planning period must be greater than zero.';
    } else if (amt.value != null) {
      planningDays = planningAmountToDays(amt.value, input.planningUnit);
      isEstimateFromWeekly = true;
    }
  }

  const price = parseNonNeg(input.pricePerMask, 'price per mask', true);
  if (price.error) errors.pricePerMask = price.error;

  const inv = parseNonNegInt(input.existingInventory, 'existing inventory', true);
  if (inv.error) errors.existingInventory = inv.error;

  let masksPerBox = 50;
  let pricePerBox = 0;
  let existingBoxes = 0;
  if (input.bulkEnabled && input.usageModel === 'disposable') {
    const box = parseNonNegInt(input.masksPerBox, 'masks per box', true);
    if (box.error) errors.masksPerBox = box.error;
    else if (box.value != null && !(box.value > 0)) {
      errors.masksPerBox = 'Masks per box must be greater than zero.';
    } else if (box.value != null) masksPerBox = box.value;

    const pb = parseNonNeg(input.pricePerBox, 'price per box', true);
    if (pb.error) errors.pricePerBox = pb.error;
    else if (pb.value != null) pricePerBox = pb.value;

    const eb = parseNonNegInt(input.existingBoxes, 'existing boxes', true);
    if (eb.error) errors.existingBoxes = eb.error;
    else if (eb.value != null) existingBoxes = eb.value;
  }

  let peopleCount = 1;
  let simultaneous = 1;
  let cleanInterval = 1;
  let turnaround = 1;
  let spare = 0;
  let filterReplacements: number | null = null;
  let filterPrice: number | null = null;

  if (input.usageModel === 'reusable') {
    const people = parseNonNegInt(input.peopleCount, 'number of people', true);
    if (people.error) errors.peopleCount = people.error;
    else if (people.value != null && !(people.value > 0)) {
      errors.peopleCount = 'Number of people must be at least 1.';
    } else if (people.value != null) peopleCount = people.value;

    const sim = parseNonNegInt(
      input.simultaneousMasks,
      'masks needed simultaneously',
      true
    );
    if (sim.error) errors.simultaneousMasks = sim.error;
    else if (sim.value != null && !(sim.value > 0)) {
      errors.simultaneousMasks = 'Simultaneous masks must be at least 1.';
    } else if (sim.value != null) simultaneous = sim.value;

    const ci = parseNonNeg(
      input.cleaningIntervalDays,
      'cleaning interval (days)',
      true
    );
    if (ci.error) errors.cleaningIntervalDays = ci.error;
    else if (ci.value != null && !(ci.value > 0)) {
      errors.cleaningIntervalDays = 'Cleaning interval must be greater than zero.';
    } else if (ci.value != null) cleanInterval = ci.value;

    const td = parseNonNeg(
      input.cleaningTurnaroundDays,
      'cleaning turnaround (days)',
      true
    );
    if (td.error) errors.cleaningTurnaroundDays = td.error;
    else if (td.value != null) turnaround = td.value;

    const sp = parseNonNegInt(input.spareReserve, 'spare reserve', true);
    if (sp.error) errors.spareReserve = sp.error;
    else if (sp.value != null) spare = sp.value;

    if (input.filterReplacementsPeriod.trim() !== '') {
      const fr = parseNonNegInt(
        input.filterReplacementsPeriod,
        'filter replacements in period',
        true
      );
      if (fr.error) errors.filterReplacementsPeriod = fr.error;
      else filterReplacements = fr.value;

      const fp = parseNonNeg(input.filterPriceEach, 'filter price each', true);
      if (fp.error) errors.filterPriceEach = fp.error;
      else filterPrice = fp.value;
    }
  }

  let householdPeople = 1;
  if (input.householdEnabled && input.usageModel === 'disposable') {
    const hp = parseNonNegInt(input.householdPeople, 'household people', true);
    if (hp.error) errors.householdPeople = hp.error;
    else if (hp.value != null && !(hp.value > 0)) {
      errors.householdPeople = 'Household size must be at least 1.';
    } else if (hp.value != null) householdPeople = hp.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    masksPerDay == null ||
    daysWeek.value == null ||
    planningDays == null ||
    price.value == null ||
    inv.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = calculateCoronavirusMask({
      maskType: input.maskType,
      usageModel: input.usageModel,
      masksPerActiveDay: masksPerDay,
      activeDaysPerWeek: daysWeek.value,
      planningDays,
      isEstimateFromWeekly,
      pricePerMask: price.value,
      currency: input.currency,
      existingInventory: inv.value,
      bulkEnabled: input.bulkEnabled && input.usageModel === 'disposable',
      masksPerBox,
      pricePerBox,
      existingBoxes,
      householdEnabled: input.householdEnabled && input.usageModel === 'disposable',
      householdPeople,
      peopleCount,
      simultaneousMasks: simultaneous,
      cleaningIntervalDays: cleanInterval,
      cleaningTurnaroundDays: turnaround,
      spareReserve: spare,
      filterReplacements,
      filterPriceEach: filterPrice,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
