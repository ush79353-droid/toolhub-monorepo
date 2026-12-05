/**
 * Beauty Products — pure engine (no React / I/O).
 * Mass and volume stay separate unless density is supplied (not modeled here).
 */

import { addDaysToIsoDate } from '@/tools/calculators/edd/calculation';

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';

import {
  DISCLAIMER,
  G_PER_KG,
  G_PER_OZ,
  ML_PER_L,
  ML_PER_US_FL_OZ,
  MODEL_NOTE,
  WEEKS_PER_YEAR,
  type BeautyProductSideResult,
  type BeautyProductsInput,
  type BeautyProductsResult,
  type ProductTypeId,
  type QuantityDimension,
  type QuantityUnit,
} from './types';

export function unitDimension(unit: QuantityUnit): QuantityDimension {
  return unit === 'mL' || unit === 'L' || unit === 'fl_oz' ? 'volume' : 'mass';
}

export function unitsCompatible(a: QuantityUnit, b: QuantityUnit): boolean {
  return unitDimension(a) === unitDimension(b);
}

/** Convert to mL (volume) or g (mass). */
export function toCanonical(amount: number, unit: QuantityUnit): number {
  switch (unit) {
    case 'mL':
      return amount;
    case 'L':
      return amount * ML_PER_L;
    case 'fl_oz':
      return amount * ML_PER_US_FL_OZ;
    case 'g':
      return amount;
    case 'kg':
      return amount * G_PER_KG;
    case 'oz':
      return amount * G_PER_OZ;
  }
}

export function fromCanonical(amount: number, unit: QuantityUnit): number {
  switch (unit) {
    case 'mL':
      return amount;
    case 'L':
      return amount / ML_PER_L;
    case 'fl_oz':
      return amount / ML_PER_US_FL_OZ;
    case 'g':
      return amount;
    case 'kg':
      return amount / G_PER_KG;
    case 'oz':
      return amount / G_PER_OZ;
  }
}

export function canonicalLabel(unit: QuantityUnit): string {
  return unitDimension(unit) === 'volume' ? 'mL' : 'g';
}

export function calculateUsableQuantity(
  totalCanonical: number,
  usablePercent: number
): number {
  return totalCanonical * (usablePercent / 100);
}

export function calculateTheoreticalApplications(
  usableCanonical: number,
  perAppCanonical: number
): number {
  if (!(perAppCanonical > 0)) return Number.NaN;
  return usableCanonical / perAppCanonical;
}

export function calculateCompleteApplications(theoretical: number): number {
  if (!(theoretical > 0) || !Number.isFinite(theoretical)) return 0;
  return Math.floor(theoretical);
}

export function calculateRemainingAfterComplete(
  usableCanonical: number,
  perAppCanonical: number,
  complete: number
): number {
  return Math.max(0, usableCanonical - complete * perAppCanonical);
}

export function calculateAverageDailyApplications(
  appsPerUsageDay: number,
  usageDaysPerWeek: number
): number | null {
  if (!(appsPerUsageDay >= 0) || !(usageDaysPerWeek >= 0)) return null;
  if (usageDaysPerWeek === 0 || appsPerUsageDay === 0) return 0;
  return appsPerUsageDay * (usageDaysPerWeek / 7);
}

export function calculateProductLifespanDays(
  theoreticalApps: number,
  appsPerCalendarDay: number | null
): number | null {
  if (appsPerCalendarDay === null) return null;
  if (appsPerCalendarDay === 0) return null;
  if (!(theoreticalApps > 0) || !Number.isFinite(theoreticalApps)) return null;
  return theoreticalApps / appsPerCalendarDay;
}

export function calculateCostPerApplication(
  price: number,
  theoreticalApps: number
): number | null {
  if (!(theoreticalApps > 0) || !Number.isFinite(theoreticalApps)) return null;
  if (!(price >= 0) || !Number.isFinite(price)) return null;
  return price / theoreticalApps;
}

function parseNum(raw: string): number {
  return Number(String(raw).trim().replace(/,/g, ''));
}

function resolvePerAppMl(
  input: BeautyProductsInput,
  quantityPerApp: number,
  appUnit: QuantityUnit
): number {
  if (input.productType === 'perfume' && input.useSprayModel) {
    const sprays = parseNum(input.spraysPerApp);
    const ml = parseNum(input.mlPerSpray);
    if (Number.isFinite(sprays) && sprays > 0 && Number.isFinite(ml) && ml > 0) {
      return sprays * ml;
    }
  }
  return toCanonical(quantityPerApp, appUnit);
}

function minIsoDate(a: string | null, b: string | null): string | null {
  if (!a) return b;
  if (!b) return a;
  return a <= b ? a : b;
}

function addMonthsToIsoDate(iso: string, months: number): string | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || !Number.isFinite(months) || months < 0) {
    return null;
  }
  const [ys, ms, ds] = iso.split('-');
  const y = Number(ys);
  const m = Number(ms);
  const d = Number(ds);
  const total = m - 1 + Math.floor(months);
  const ny = y + Math.floor(total / 12);
  const nm = ((total % 12) + 12) % 12;
  const dim = new Date(Date.UTC(ny, nm + 1, 0)).getUTCDate();
  const nd = Math.min(d, dim);
  return `${ny}-${String(nm + 1).padStart(2, '0')}-${String(nd).padStart(2, '0')}`;
}

export function computeSide(params: {
  quantity: number;
  quantityUnit: QuantityUnit;
  usablePercent: number;
  price: number;
  quantityPerAppCanonical: number;
  appsPerUsageDay: number;
  usageDaysPerWeek: number;
  startDate: string;
}): BeautyProductSideResult {
  const {
    quantity,
    quantityUnit,
    usablePercent,
    price,
    quantityPerAppCanonical,
    appsPerUsageDay,
    usageDaysPerWeek,
    startDate,
  } = params;

  const totalCanon = toCanonical(quantity, quantityUnit);
  const usable = calculateUsableQuantity(totalCanon, usablePercent);
  const theoretical = calculateTheoreticalApplications(
    usable,
    quantityPerAppCanonical
  );
  const complete = calculateCompleteApplications(theoretical);
  const remaining = Number.isFinite(theoretical)
    ? calculateRemainingAfterComplete(usable, quantityPerAppCanonical, complete)
    : 0;
  const appsPerCal = calculateAverageDailyApplications(
    appsPerUsageDay,
    usageDaysPerWeek
  );
  const lifespan = calculateProductLifespanDays(theoretical, appsPerCal);
  const cpa = calculateCostPerApplication(price, theoretical);

  const weeklyApps = appsPerUsageDay * usageDaysPerWeek;
  const weeklyUsage = quantityPerAppCanonical * weeklyApps;
  const annualUsage = weeklyUsage * WEEKS_PER_YEAR;
  const monthlyUsage = annualUsage / 12;

  const weeklyCost =
    cpa !== null && Number.isFinite(cpa) ? cpa * weeklyApps : 0;
  const annualCost = weeklyCost * WEEKS_PER_YEAR;
  const monthlyCost = annualCost / 12;
  const costPerUsageDay =
    cpa !== null && appsPerUsageDay > 0 ? cpa * appsPerUsageDay : null;

  let annualContainerEquivalents: number | null = null;
  let wholeContainersYear: number | null = null;
  let wholeContainerCashCost: number | null = null;
  if (usable > 0 && Number.isFinite(annualUsage)) {
    annualContainerEquivalents = annualUsage / usable;
    wholeContainersYear = Math.ceil(annualContainerEquivalents - 1e-12);
    wholeContainerCashCost = wholeContainersYear * price;
  }

  let estimatedRunOutDate: string | null = null;
  let estimatedReplacementDate: string | null = null;
  if (
    lifespan !== null &&
    Number.isFinite(lifespan) &&
    lifespan >= 0 &&
    /^\d{4}-\d{2}-\d{2}$/.test(startDate)
  ) {
    const wholeDays = Math.floor(lifespan);
    estimatedRunOutDate = addDaysToIsoDate(startDate, wholeDays);
    // Next calendar day after final usable day (when a fresh product is needed).
    estimatedReplacementDate = addDaysToIsoDate(startDate, wholeDays + 1);
  }

  return {
    usableQuantity: usable,
    canonicalUnitLabel: canonicalLabel(quantityUnit),
    theoreticalApplications: theoretical,
    completeApplications: complete,
    remainingAfterComplete: remaining,
    appsPerCalendarDay: appsPerCal,
    estimatedCalendarLifespanDays: lifespan,
    costPerApplication: cpa,
    costPerUsageDay,
    weeklyCost,
    monthlyCost,
    annualCost,
    weeklyUsage,
    monthlyUsage,
    annualUsage,
    annualContainerEquivalents,
    wholeContainersYear,
    wholeContainerCashCost,
    estimatedRunOutDate,
    estimatedReplacementDate,
  };
}

export interface BeautyProductsCalcParams {
  productType: ProductTypeId;
  currency: SupportedCurrency;
  quantity: number;
  quantityUnit: QuantityUnit;
  usablePercent: number;
  price: number;
  quantityPerAppCanonical: number;
  appsPerUsageDay: number;
  usageDaysPerWeek: number;
  startDate: string;
  compareEnabled: boolean;
  bQuantity: number;
  bQuantityUnit: QuantityUnit;
  bUsablePercent: number;
  bPrice: number;
  bQuantityPerAppCanonical: number;
  bAppsPerUsageDay: number;
  bUsageDaysPerWeek: number;
  openingDate: string;
  paoMonths: number | null;
  expirationDate: string;
}

export function calculateBeautyProducts(
  params: BeautyProductsCalcParams
): BeautyProductsResult {
  const primary = computeSide({
    quantity: params.quantity,
    quantityUnit: params.quantityUnit,
    usablePercent: params.usablePercent,
    price: params.price,
    quantityPerAppCanonical: params.quantityPerAppCanonical,
    appsPerUsageDay: params.appsPerUsageDay,
    usageDaysPerWeek: params.usageDaysPerWeek,
    startDate: params.startDate,
  });

  let compare: BeautyProductSideResult | null = null;
  if (params.compareEnabled) {
    compare = computeSide({
      quantity: params.bQuantity,
      quantityUnit: params.bQuantityUnit,
      usablePercent: params.bUsablePercent,
      price: params.bPrice,
      quantityPerAppCanonical: params.bQuantityPerAppCanonical,
      appsPerUsageDay: params.bAppsPerUsageDay,
      usageDaysPerWeek: params.bUsageDaysPerWeek,
      startDate: params.startDate,
    });
  }

  let cheaperPerApp: BeautyProductsResult['cheaperPerApp'] = null;
  let costDiffPerApp: number | null = null;
  if (
    compare &&
    primary.costPerApplication !== null &&
    compare.costPerApplication !== null
  ) {
    const ranked = compareBeautyProducts(primary, compare);
    cheaperPerApp = ranked.cheaper;
    costDiffPerApp = ranked.diff;
  }

  let shelfLimitDate: string | null = null;
  if (
    /^\d{4}-\d{2}-\d{2}$/.test(params.openingDate) &&
    params.paoMonths !== null &&
    params.paoMonths >= 0
  ) {
    shelfLimitDate = addMonthsToIsoDate(params.openingDate, params.paoMonths);
  }
  if (/^\d{4}-\d{2}-\d{2}$/.test(params.expirationDate)) {
    shelfLimitDate = minIsoDate(shelfLimitDate, params.expirationDate);
  }

  const consumptionReplace = primary.estimatedReplacementDate;
  const earlierConstraintDate = minIsoDate(shelfLimitDate, consumptionReplace);
  let earlierConstraintLabel: string | null = null;
  if (earlierConstraintDate) {
    if (
      shelfLimitDate &&
      consumptionReplace &&
      shelfLimitDate === consumptionReplace
    ) {
      earlierConstraintLabel = 'Shelf life and consumption align';
    } else if (shelfLimitDate && earlierConstraintDate === shelfLimitDate) {
      earlierConstraintLabel = 'Shelf-life / PAO limit arrives first';
    } else if (consumptionReplace) {
      earlierConstraintLabel = 'Consumption run-out arrives first';
    }
  }

  const recommendations: string[] = [];
  if (primary.appsPerCalendarDay === 0) {
    recommendations.push(
      'Usage days or applications are zero — no consumption schedule; lifespan is undefined.'
    );
  }
  if (params.usablePercent < 100) {
    recommendations.push(
      `${params.usablePercent}% usable models leftover in packaging; raise the percentage if you empty more of the container.`
    );
  }
  if (params.productType === 'mascara') {
    recommendations.push(
      'Mascara: replace on hygiene timelines even if product remains — consumption math is not a safety schedule.'
    );
  }
  if (params.productType === 'sunscreen') {
    recommendations.push(
      'Sunscreen: use enough for stated SPF coverage; do not shrink application volume solely to stretch the bottle.'
    );
  }
  if (
    primary.wholeContainersYear !== null &&
    primary.annualCost > 0 &&
    primary.wholeContainerCashCost !== null
  ) {
    recommendations.push(
      `Amortized annual use ≈ ${primary.annualCost.toFixed(2)}; buying whole containers yearly may cash out near ${primary.wholeContainerCashCost.toFixed(2)} (${primary.wholeContainersYear} pack${primary.wholeContainersYear === 1 ? '' : 's'}).`
    );
  }
  if (cheaperPerApp === 'B') {
    recommendations.push(
      'Product B has a lower cost per application under the entered assumptions — quality is separate.'
    );
  } else if (cheaperPerApp === 'A') {
    recommendations.push(
      'Product A has a lower cost per application under the entered assumptions — quality is separate.'
    );
  }
  if (earlierConstraintLabel) {
    recommendations.push(`${earlierConstraintLabel}.`);
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Tune usable %, per-application amount, and weekly days to match how you actually use the product.'
    );
  }

  return {
    primary,
    compare,
    cheaperPerApp,
    costDiffPerApp,
    shelfLimitDate,
    earlierConstraintDate,
    earlierConstraintLabel,
    recommendations: recommendations.slice(0, 6),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
    currency: params.currency,
  };
}

export function compareBeautyProducts(
  a: BeautyProductSideResult,
  b: BeautyProductSideResult
): { cheaper: 'A' | 'B' | 'tie'; diff: number } {
  const ca = a.costPerApplication;
  const cb = b.costPerApplication;
  if (ca === null || cb === null) {
    return { cheaper: 'tie', diff: 0 };
  }
  const diff = Math.abs(ca - cb);
  if (diff < 1e-9) return { cheaper: 'tie', diff: 0 };
  return { cheaper: ca < cb ? 'A' : 'B', diff };
}

export function resolvePrimaryPerAppCanonical(
  input: BeautyProductsInput,
  quantityPerApp: number
): number {
  return resolvePerAppMl(input, quantityPerApp, input.appUnit);
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  return formatCurrencyValue(amount, currency);
}

export function formatQty(amount: number, unitLabel: string): string {
  const n =
    Math.abs(amount) >= 100
      ? amount.toFixed(1)
      : Math.abs(amount) >= 10
        ? amount.toFixed(2)
        : amount.toFixed(3);
  return `${n.replace(/\.?0+$/, '') || '0'} ${unitLabel}`;
}

export function formatResultSummary(
  result: BeautyProductsResult,
  pageUrl: string
): string {
  const p = result.primary;
  const c = result.currency;
  const lines = [
    'Beauty Products Calculator — Omega Calculators',
    `Usable: ${formatQty(p.usableQuantity, p.canonicalUnitLabel)}`,
    `Applications: ${p.completeApplications} complete (theoretical ${Number.isFinite(p.theoreticalApplications) ? p.theoreticalApplications.toFixed(2) : '—'})`,
    p.estimatedCalendarLifespanDays != null
      ? `Est. lifespan: ${p.estimatedCalendarLifespanDays.toFixed(1)} calendar days`
      : 'Est. lifespan: n/a (no usage schedule)',
    p.costPerApplication != null
      ? `Cost / application: ${formatMoney(p.costPerApplication, c)}`
      : 'Cost / application: n/a',
    `Monthly amortized: ${formatMoney(p.monthlyCost, c)} · Annual amortized: ${formatMoney(p.annualCost, c)}`,
  ];
  if (p.estimatedRunOutDate) {
    lines.push(
      `Est. final usable day: ${p.estimatedRunOutDate} · replacement day: ${p.estimatedReplacementDate ?? '—'}`
    );
  }
  if (result.compare && result.cheaperPerApp) {
    lines.push(
      `Comparison: lower cost/app → Product ${result.cheaperPerApp === 'tie' ? 'tie' : result.cheaperPerApp}`
    );
  }
  lines.push(result.modelNote, result.disclaimer, pageUrl);
  return lines.join('\n');
}
