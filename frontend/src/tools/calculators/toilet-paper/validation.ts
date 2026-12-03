import { calculateToiletPaper } from './calculation';
import {
  type ToiletPaperFieldErrors,
  type ToiletPaperInput,
  type ToiletPaperResult,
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

export function evaluateToiletPaper(input: ToiletPaperInput): {
  errors: ToiletPaperFieldErrors;
  result: ToiletPaperResult | null;
} {
  const errors: ToiletPaperFieldErrors = {};

  const people = parsePositiveInt(input.people, 'number of people', 100_000);
  if (people.error) errors.people = people.error;

  let customSheets = 0;
  let customRolls = 0;
  if (input.usageLevel === 'custom') {
    if (input.customUsageKind === 'sheets-per-day') {
      const s = parsePositive(
        input.customSheetsPerPersonPerDay,
        'sheets per person per day'
      );
      if (s.error) errors.customSheetsPerPersonPerDay = s.error;
      else if (s.value != null) customSheets = s.value;
    } else {
      const r = parsePositive(
        input.customRollsPerPersonPerMonth,
        'rolls per person per month'
      );
      if (r.error) errors.customRollsPerPersonPerMonth = r.error;
      else if (r.value != null) customRolls = r.value;
    }
  }

  const sheetsPerRoll = parsePositive(input.sheetsPerRoll, 'sheets per roll');
  if (sheetsPerRoll.error) errors.sheetsPerRoll = sheetsPerRoll.error;

  const rollsPerPack = parsePositiveInt(input.rollsPerPack, 'rolls per pack');
  if (rollsPerPack.error) errors.rollsPerPack = rollsPerPack.error;

  let days = 14;
  if (input.mode === 'rolls-needed') {
    const d = parsePositive(input.daysToCalculate, 'days to calculate');
    if (d.error) errors.daysToCalculate = d.error;
    else if (d.value != null) {
      if (d.value > 36500) {
        errors.daysToCalculate = 'Days value is too large.';
      } else days = d.value;
    }
  }

  const fullRolls = parseNonNeg(
    input.availableFullRolls,
    'full rolls available',
    input.mode === 'supply-duration'
  );
  if (fullRolls.error) errors.availableFullRolls = fullRolls.error;

  const partialRolls = parseNonNeg(
    input.availablePartialRolls,
    'partial rolls',
    false
  );
  if (partialRolls.error) errors.availablePartialRolls = partialRolls.error;

  let partialFraction = 0.5;
  if ((partialRolls.value ?? 0) > 0 || input.partialRollRemainingPercent.trim()) {
    const pct = parseNonNeg(
      input.partialRollRemainingPercent,
      'partial roll remaining %',
      (partialRolls.value ?? 0) > 0
    );
    if (pct.error) errors.partialRollRemainingPercent = pct.error;
    else if (pct.value != null) {
      if (pct.value > 100) {
        errors.partialRollRemainingPercent =
          'Remaining percentage cannot exceed 100%.';
      } else partialFraction = pct.value / 100;
    }
  }

  const packs = parseNonNeg(
    input.availableUnopenedPacks,
    'unopened packs',
    false
  );
  if (packs.error) errors.availableUnopenedPacks = packs.error;

  if (input.mode === 'supply-duration') {
    const totalStock =
      (fullRolls.value ?? 0) +
      (partialRolls.value ?? 0) +
      (packs.value ?? 0);
    if (totalStock <= 0 && !errors.availableFullRolls) {
      errors.availableFullRolls =
        'Enter at least some full rolls, partial rolls, or unopened packs.';
    }
  }

  const safety = parseNonNeg(
    input.safetyStockPercent,
    'safety stock percentage',
    false
  );
  if (safety.error) errors.safetyStockPercent = safety.error;
  else if (safety.value != null && safety.value > 500) {
    errors.safetyStockPercent = 'Safety stock percentage is too large.';
  }

  let pricePerPack = 0;
  if (input.includeCost) {
    const price = parseNonNeg(input.pricePerPack, 'price per pack', true);
    if (price.error) errors.pricePerPack = price.error;
    else if (price.value != null) pricePerPack = price.value;
  }

  let productA = {
    sheetsPerRoll: 200,
    rollsPerPack: 12,
    pricePerPack: 15,
  };
  let productB = { ...productA };
  if (input.includeCompare) {
    const aS = parsePositive(
      input.productASheetsPerRoll,
      'product A sheets per roll'
    );
    if (aS.error) errors.productASheetsPerRoll = aS.error;
    const aR = parsePositiveInt(
      input.productARollsPerPack,
      'product A rolls per pack'
    );
    if (aR.error) errors.productARollsPerPack = aR.error;
    const aP = parseNonNeg(
      input.productAPricePerPack,
      'product A price',
      true
    );
    if (aP.error) errors.productAPricePerPack = aP.error;

    const bS = parsePositive(
      input.productBSheetsPerRoll,
      'product B sheets per roll'
    );
    if (bS.error) errors.productBSheetsPerRoll = bS.error;
    const bR = parsePositiveInt(
      input.productBRollsPerPack,
      'product B rolls per pack'
    );
    if (bR.error) errors.productBRollsPerPack = bR.error;
    const bP = parseNonNeg(
      input.productBPricePerPack,
      'product B price',
      true
    );
    if (bP.error) errors.productBPricePerPack = bP.error;

    if (
      aS.value != null &&
      aR.value != null &&
      aP.value != null &&
      bS.value != null &&
      bR.value != null &&
      bP.value != null
    ) {
      productA = {
        sheetsPerRoll: aS.value,
        rollsPerPack: aR.value,
        pricePerPack: aP.value,
      };
      productB = {
        sheetsPerRoll: bS.value,
        rollsPerPack: bR.value,
        pricePerPack: bP.value,
      };
    }
  }

  let massPerSheet = 0.45;
  let waterFactor = 0;
  let woodFactor = 0;
  if (input.includeEnvironment) {
    const m = parsePositive(input.massPerSheetGrams, 'mass per sheet (g)');
    if (m.error) errors.massPerSheetGrams = m.error;
    else if (m.value != null) massPerSheet = m.value;

    const w = parseNonNeg(
      input.waterLitersPerGramPaper,
      'water liters per gram',
      false
    );
    if (w.error) errors.waterLitersPerGramPaper = w.error;
    else if (w.value != null) waterFactor = w.value;

    const wood = parseNonNeg(
      input.woodKgPerGramPaper,
      'wood kg per gram',
      false
    );
    if (wood.error) errors.woodKgPerGramPaper = wood.error;
    else if (wood.value != null) woodFactor = wood.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    people.value == null ||
    sheetsPerRoll.value == null ||
    rollsPerPack.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = calculateToiletPaper({
      mode: input.mode,
      people: people.value,
      usageLevel: input.usageLevel,
      customUsageKind: input.customUsageKind,
      customSheetsPerPersonPerDay: customSheets,
      customRollsPerPersonPerMonth: customRolls,
      daysToCalculate: days,
      sheetsPerRoll: sheetsPerRoll.value,
      rollsPerPack: rollsPerPack.value,
      availableFullRolls: fullRolls.value ?? 0,
      availablePartialRolls: partialRolls.value ?? 0,
      partialRollRemainingFraction: partialFraction,
      availableUnopenedPacks: packs.value ?? 0,
      safetyStockFraction: (safety.value ?? 0) / 100,
      startDate: input.startDate,
      includeCost: input.includeCost,
      pricePerPack,
      currency: input.currency,
      includeCompare: input.includeCompare,
      productA,
      productB,
      includeEnvironment: input.includeEnvironment,
      massPerSheetGrams: massPerSheet,
      waterLitersPerGramPaper: waterFactor,
      woodKgPerGramPaper: woodFactor,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
