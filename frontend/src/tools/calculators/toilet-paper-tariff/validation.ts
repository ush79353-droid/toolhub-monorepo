import { calculateToiletPaperTariff } from './calculation';
import {
  type ToiletPaperTariffFieldErrors,
  type ToiletPaperTariffInput,
  type ToiletPaperTariffResult,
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

function parsePercent(
  raw: string,
  label: string,
  max = 500
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, true);
  if (base.error || base.value === null) return base;
  if (base.value > max) {
    return { value: null, error: `${label} cannot exceed ${max}%.` };
  }
  return base;
}

export function evaluateToiletPaperTariff(input: ToiletPaperTariffInput): {
  errors: ToiletPaperTariffFieldErrors;
  result: ToiletPaperTariffResult | null;
} {
  const errors: ToiletPaperTariffFieldErrors = {};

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
      if (d.value > 36500) errors.daysToCalculate = 'Days value is too large.';
      else days = d.value;
    }
  }

  const fullRolls = parseNonNeg(
    input.availableFullRolls,
    'full rolls available',
    input.mode === 'supply-duration'
  );
  if (fullRolls.error) errors.availableFullRolls = fullRolls.error;

  const packsStock = parseNonNeg(
    input.availableUnopenedPacks,
    'unopened packs',
    false
  );
  if (packsStock.error) errors.availableUnopenedPacks = packsStock.error;

  if (input.mode === 'supply-duration') {
    const stock = (fullRolls.value ?? 0) + (packsStock.value ?? 0);
    if (stock <= 0 && !errors.availableFullRolls) {
      errors.availableFullRolls =
        'Enter at least some full rolls or unopened packs.';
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

  let baseline = 12;
  let customs = 8;
  let tariffRate = 10;
  let passThrough = 75;
  let extraCharges = 0;
  let salesTax = 0;

  if (input.includeTariff) {
    const b = parseNonNeg(input.baselinePricePerPack, 'baseline pack price', true);
    if (b.error) errors.baselinePricePerPack = b.error;
    else if (b.value != null) baseline = b.value;

    if (!input.useRetailAsCustomsProxy) {
      const c = parseNonNeg(
        input.customsValuePerPack,
        'customs value per pack',
        true
      );
      if (c.error) errors.customsValuePerPack = c.error;
      else if (c.value != null) customs = c.value;
    }

    const tr = parsePercent(input.tariffRatePercent, 'tariff rate', 500);
    if (tr.error) errors.tariffRatePercent = tr.error;
    else if (tr.value != null) tariffRate = tr.value;

    const pt = parsePercent(
      input.tariffPassThroughPercent,
      'pass-through percentage',
      100
    );
    if (pt.error) errors.tariffPassThroughPercent = pt.error;
    else if (pt.value != null) passThrough = pt.value;

    const ch = parseNonNeg(
      input.additionalImportChargesPerPack,
      'additional import charges',
      false
    );
    if (ch.error) errors.additionalImportChargesPerPack = ch.error;
    else if (ch.value != null) extraCharges = ch.value;

    const tax = parsePercent(input.salesTaxRatePercent, 'sales tax rate', 100);
    if (tax.error) errors.salesTaxRatePercent = tax.error;
    else if (tax.value != null) salesTax = tax.value;
  }

  let usPrice = 12;
  let usRpp = 18;
  let usSheets = 200;
  let caPrice = 16;
  let caRpp = 18;
  let caSheets = 200;
  let cadPerUsd = 1.35;
  if (input.includeUsCanadaCompare) {
    const ups = [
      parseNonNeg(input.usPricePerPack, 'US pack price', true),
      parsePositiveInt(input.usRollsPerPack, 'US rolls per pack'),
      parsePositive(input.usSheetsPerRoll, 'US sheets per roll'),
      parseNonNeg(input.caPricePerPack, 'Canada pack price', true),
      parsePositiveInt(input.caRollsPerPack, 'Canada rolls per pack'),
      parsePositive(input.caSheetsPerRoll, 'Canada sheets per roll'),
      parsePositive(input.cadPerUsd, 'CAD per USD exchange rate'),
    ] as const;
    const keys = [
      'usPricePerPack',
      'usRollsPerPack',
      'usSheetsPerRoll',
      'caPricePerPack',
      'caRollsPerPack',
      'caSheetsPerRoll',
      'cadPerUsd',
    ] as const;
    ups.forEach((p, i) => {
      if (p.error) errors[keys[i]] = p.error;
    });
    if (ups.every((p) => p.value != null)) {
      usPrice = ups[0].value!;
      usRpp = ups[1].value!;
      usSheets = ups[2].value!;
      caPrice = ups[3].value!;
      caRpp = ups[4].value!;
      caSheets = ups[5].value!;
      cadPerUsd = ups[6].value!;
    }
  }

  let domesticPrice = 11;
  let domesticRpp = 18;
  let domesticSheets = 200;
  if (input.includeDomesticCompare) {
    const dP = parseNonNeg(
      input.domesticPricePerPack,
      'domestic pack price',
      true
    );
    if (dP.error) errors.domesticPricePerPack = dP.error;
    else if (dP.value != null) domesticPrice = dP.value;
    const dR = parsePositiveInt(
      input.domesticRollsPerPack,
      'domestic rolls per pack'
    );
    if (dR.error) errors.domesticRollsPerPack = dR.error;
    else if (dR.value != null) domesticRpp = dR.value;
    const dS = parsePositive(
      input.domesticSheetsPerRoll,
      'domestic sheets per roll'
    );
    if (dS.error) errors.domesticSheetsPerRoll = dS.error;
    else if (dS.value != null) domesticSheets = dS.value;
  }

  let altTariff = 25;
  let altPass = 50;
  if (input.includeScenarios) {
    const aT = parsePercent(input.altTariffRatePercent, 'alt tariff rate', 500);
    if (aT.error) errors.altTariffRatePercent = aT.error;
    else if (aT.value != null) altTariff = aT.value;
    const aP = parsePercent(
      input.altPassThroughPercent,
      'alt pass-through',
      100
    );
    if (aP.error) errors.altPassThroughPercent = aP.error;
    else if (aP.value != null) altPass = aP.value;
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
    const result = calculateToiletPaperTariff({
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
      availableUnopenedPacks: packsStock.value ?? 0,
      safetyStockFraction: (safety.value ?? 0) / 100,
      startDate: input.startDate,
      includeTariff: input.includeTariff,
      baselinePricePerPack: baseline,
      customsValuePerPack: customs,
      useRetailAsCustomsProxy: input.useRetailAsCustomsProxy,
      tariffRatePercent: tariffRate,
      tariffPassThroughPercent: passThrough,
      additionalImportChargesPerPack: extraCharges,
      salesTaxRatePercent: salesTax,
      currency: input.currency,
      includeUsCanadaCompare: input.includeUsCanadaCompare,
      usPricePerPack: usPrice,
      usRollsPerPack: usRpp,
      usSheetsPerRoll: usSheets,
      caPricePerPack: caPrice,
      caRollsPerPack: caRpp,
      caSheetsPerRoll: caSheets,
      cadPerUsd,
      includeDomesticCompare: input.includeDomesticCompare,
      domesticPricePerPack: domesticPrice,
      domesticRollsPerPack: domesticRpp,
      domesticSheetsPerRoll: domesticSheets,
      includeScenarios: input.includeScenarios,
      altTariffRatePercent: altTariff,
      altPassThroughPercent: altPass,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
