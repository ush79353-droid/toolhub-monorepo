import {
  convertToothpasteCapacityToMl,
  convertToothpastePortionToMl,
  calculateToothpaste,
  periodToDays,
  portionMlFromPreset,
} from './calculation';
import {
  type ToothpasteFieldErrors,
  type ToothpasteInput,
  type ToothpasteResult,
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
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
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

function parsePositiveInt(
  raw: string,
  label: string,
  max = 1_000_000
): { value: number | null; error?: string } {
  const base = parsePositive(raw, label);
  if (base.error || base.value === null) return base;
  if (!Number.isInteger(base.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  if (base.value > max) {
    return { value: null, error: `${label} is too large.` };
  }
  return base;
}

export function evaluateToothpaste(input: ToothpasteInput): {
  errors: ToothpasteFieldErrors;
  result: ToothpasteResult | null;
} {
  const errors: ToothpasteFieldErrors = {};

  const capacity = parsePositive(input.capacity, 'toothpaste capacity');
  if (capacity.error) errors.capacity = capacity.error;

  const needsDensity =
    input.capacityUnit === 'g' ||
    input.capacityUnit === 'oz' ||
    input.portionUnit === 'g' ||
    input.portionUnit === 'mg';

  let density = 1.3;
  if (needsDensity) {
    const d = parsePositive(input.densityGPerMl, 'toothpaste density (g/mL)');
    if (d.error) errors.densityGPerMl = d.error;
    else if (d.value != null) density = d.value;
  } else {
    const d = parseNonNeg(input.densityGPerMl, 'toothpaste density (g/mL)', false);
    if (d.error) errors.densityGPerMl = d.error;
    else if (d.value != null && d.value > 0) density = d.value;
  }

  const wastage = parseNonNeg(input.wastagePercent, 'wastage percentage', true);
  if (wastage.error) errors.wastagePercent = wastage.error;
  else if (wastage.value != null && wastage.value > 100) {
    errors.wastagePercent = 'Wastage cannot exceed 100%.';
  }

  let portionCustom = 0.25;
  if (input.portionPreset === 'custom') {
    const p = parsePositive(
      input.toothpastePerBrushing,
      'toothpaste per brushing'
    );
    if (p.error) errors.toothpastePerBrushing = p.error;
    else if (p.value != null) {
      try {
        portionCustom = convertToothpastePortionToMl(
          p.value,
          input.portionUnit,
          density
        );
      } catch {
        errors.densityGPerMl = 'Enter a valid density for mass portions.';
      }
    }
  }

  const brushes = parsePositive(
    input.dailyBrushesPerPerson,
    'daily brushes per person'
  );
  if (brushes.error) errors.dailyBrushesPerPerson = brushes.error;

  const people = parsePositiveInt(input.people, 'people in household', 100_000);
  if (people.error) errors.people = people.error;

  const periodAmount = parsePositive(
    input.calculationAmount,
    'calculation period'
  );
  if (periodAmount.error) errors.calculationAmount = periodAmount.error;

  let price = 5;
  if (input.includeCost) {
    const pr = parseNonNeg(input.toothpastePrice, 'toothpaste price', true);
    if (pr.error) errors.toothpastePrice = pr.error;
    else if (pr.value != null) price = pr.value;
  }

  let productA = {
    name: 'Product A',
    capacityMl: 100,
    price: 5,
    wastagePercent: 10,
  };
  let productB = {
    name: 'Product B',
    capacityMl: 150,
    price: 6.5,
    wastagePercent: 10,
  };
  if (input.includeCompare) {
    const aC = parsePositive(input.productACapacityMl, 'product A capacity');
    if (aC.error) errors.productACapacityMl = aC.error;
    const aP = parseNonNeg(input.productAPrice, 'product A price', true);
    if (aP.error) errors.productAPrice = aP.error;
    const aW = parseNonNeg(input.productAWastagePercent, 'product A wastage', true);
    if (aW.error) errors.productAWastagePercent = aW.error;
    else if (aW.value != null && aW.value > 100) {
      errors.productAWastagePercent = 'Wastage cannot exceed 100%.';
    }

    const bC = parsePositive(input.productBCapacityMl, 'product B capacity');
    if (bC.error) errors.productBCapacityMl = bC.error;
    const bP = parseNonNeg(input.productBPrice, 'product B price', true);
    if (bP.error) errors.productBPrice = bP.error;
    const bW = parseNonNeg(input.productBWastagePercent, 'product B wastage', true);
    if (bW.error) errors.productBWastagePercent = bW.error;
    else if (bW.value != null && bW.value > 100) {
      errors.productBWastagePercent = 'Wastage cannot exceed 100%.';
    }

    if (
      aC.value != null &&
      aP.value != null &&
      aW.value != null &&
      bC.value != null &&
      bP.value != null &&
      bW.value != null
    ) {
      productA = {
        name: input.productAName.trim() || 'Product A',
        capacityMl: aC.value,
        price: aP.value,
        wastagePercent: aW.value,
      };
      productB = {
        name: input.productBName.trim() || 'Product B',
        capacityMl: bC.value,
        price: bP.value,
        wastagePercent: bW.value,
      };
    }
  }

  let improvedWastage = 5;
  if (input.includeWastageSavings) {
    const iw = parseNonNeg(
      input.improvedWastagePercent,
      'improved wastage',
      true
    );
    if (iw.error) errors.improvedWastagePercent = iw.error;
    else if (iw.value != null && iw.value > 100) {
      errors.improvedWastagePercent = 'Wastage cannot exceed 100%.';
    } else if (iw.value != null) improvedWastage = iw.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    capacity.value == null ||
    wastage.value == null ||
    brushes.value == null ||
    people.value == null ||
    periodAmount.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const capacityMl = convertToothpasteCapacityToMl(
      capacity.value,
      input.capacityUnit,
      density
    );
    const portionMl = portionMlFromPreset(input.portionPreset, portionCustom);
    const periodDays = periodToDays(
      periodAmount.value,
      input.calculationUnit
    );

    const result = calculateToothpaste({
      capacityMl,
      wastagePercent: wastage.value,
      portionMl,
      brushesPerPerson: brushes.value,
      people: people.value,
      periodDays,
      includeCost: input.includeCost,
      price,
      currency: input.currency,
      startDate: input.startDate,
      includeCompare: input.includeCompare,
      productA,
      productB,
      includeWastageSavings: input.includeWastageSavings,
      improvedWastagePercent: improvedWastage,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
