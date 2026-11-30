/**
 * Pure period-products cost engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 *
 * Reusable replacement policy: purchases = ceil(horizonYears / lifespanYears)
 * when horizon > 0 and lifespan > 0. A replacement that would fall exactly at
 * the horizon boundary is NOT added as an extra buy beyond that count—i.e.
 * ownership through the horizon uses floor divisions of lifespan windows, and
 * the initial set covers [0, lifespan); replacements occur at lifespan,
 * 2·lifespan, … while strictly before horizonYears. Equivalent: purchases =
 * max(1, ceil(horizonYears / lifespanYears)) only when horizon > 0; when
 * horizon is an exact multiple of lifespan, the final replacement at t=horizon
 * is excluded → purchases = horizonYears / lifespanYears (exact), which equals
 * max(1, floor((horizonYears - epsilon) / lifespan) + 1).
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  PeriodProductsCostResult,
  ProductCategory,
  ProductCostBreakdown,
  ProductKind,
} from './types';
import { DAYS_PER_AVG_YEAR, PRODUCT_CATEGORY, PRODUCT_LABELS } from './types';

export function roundMoney(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function calculatePeriodsPerYear(cycleLengthDays: number): number {
  if (!Number.isFinite(cycleLengthDays) || cycleLengthDays <= 0) return NaN;
  return DAYS_PER_AVG_YEAR / cycleLengthDays;
}

export function calculateUnitCost(
  packagePrice: number,
  productsPerPackage: number
): number {
  if (
    !Number.isFinite(packagePrice) ||
    !Number.isFinite(productsPerPackage) ||
    productsPerPackage <= 0
  ) {
    return NaN;
  }
  return packagePrice / productsPerPackage;
}

export function calculateCostPerPeriod(
  unitCost: number,
  productsUsedPerPeriod: number
): number {
  if (
    !Number.isFinite(unitCost) ||
    !Number.isFinite(productsUsedPerPeriod) ||
    productsUsedPerPeriod < 0
  ) {
    return NaN;
  }
  return unitCost * productsUsedPerPeriod;
}

export function calculateAnnualCost(
  costPerPeriod: number,
  periodsPerYear: number
): number {
  if (!Number.isFinite(costPerPeriod) || !Number.isFinite(periodsPerYear)) {
    return NaN;
  }
  return costPerPeriod * periodsPerYear;
}

export function calculateMonthlyCost(annualCost: number): number {
  if (!Number.isFinite(annualCost)) return NaN;
  return annualCost / 12;
}

export function calculateTotalCost(annualCost: number, years: number): number {
  if (!Number.isFinite(annualCost) || !Number.isFinite(years) || years < 0) {
    return NaN;
  }
  return annualCost * years;
}

/** Finite geometric series: C0 * Σ (1+r)^k for k=0..n-1 */
export function inflateSeries(baseAnnual: number, rate: number, years: number): number {
  if (!Number.isFinite(baseAnnual) || !Number.isFinite(rate) || !Number.isFinite(years)) {
    return NaN;
  }
  if (years <= 0) return 0;
  if (Math.abs(rate) < 1e-12) return baseAnnual * years;
  const whole = Math.floor(years);
  const frac = years - whole;
  let sum = 0;
  for (let k = 0; k < whole; k++) {
    sum += baseAnnual * (1 + rate) ** k;
  }
  if (frac > 0) {
    sum += baseAnnual * (1 + rate) ** whole * frac;
  }
  return sum;
}

/**
 * Purchases over [0, horizon): initial at t=0, then at lifespan, 2·lifespan, …
 * while strictly before horizon. Exact multiples do NOT buy again at the end.
 */
export function countReusablePurchases(
  horizonYears: number,
  lifespanYears: number
): number {
  if (
    !Number.isFinite(horizonYears) ||
    !Number.isFinite(lifespanYears) ||
    lifespanYears <= 0
  ) {
    return 0;
  }
  if (horizonYears <= 0) return 0;
  return Math.max(1, Math.ceil(horizonYears / lifespanYears - 1e-12));
}

export function calculatePercentageSavings(
  higherCost: number,
  lowerCost: number
): number {
  if (!Number.isFinite(higherCost) || !Number.isFinite(lowerCost) || higherCost <= 0) {
    return NaN;
  }
  return ((higherCost - lowerCost) / higherCost) * 100;
}

export function findBreakEvenYears(
  seriesA: { year: number; cost: number }[],
  seriesB: { year: number; cost: number }[]
): number | null {
  if (seriesA.length === 0 || seriesB.length !== seriesA.length) return null;
  let prevDiff = seriesA[0].cost - seriesB[0].cost;
  for (let i = 1; i < seriesA.length; i++) {
    const diff = seriesA[i].cost - seriesB[i].cost;
    if (prevDiff === 0) return seriesA[i - 1].year;
    if (prevDiff * diff <= 0) {
      const y0 = seriesA[i - 1].year;
      const y1 = seriesA[i].year;
      const d0 = prevDiff;
      const d1 = diff;
      if (d1 === d0) return y1;
      return roundN(y0 + ((y1 - y0) * (-d0)) / (d1 - d0), 4);
    }
    prevDiff = diff;
  }
  return null;
}

function applyPriceModifiers(
  price: number,
  taxPercent: number,
  discountPercent: number
): number {
  const afterDiscount = price * (1 - discountPercent / 100);
  return afterDiscount * (1 + taxPercent / 100);
}

export function resolveCategory(
  product: ProductKind,
  customCategory: ProductCategory
): ProductCategory {
  return product === 'custom' ? customCategory : PRODUCT_CATEGORY[product];
}

export function productLabel(
  product: ProductKind,
  customName: string
): string {
  if (product === 'custom' && customName.trim()) return customName.trim();
  return PRODUCT_LABELS[product];
}

export function calculateDisposableHorizonCost(opts: {
  annualBase: number;
  years: number;
  inflationRate: number;
}): number {
  return inflateSeries(opts.annualBase, opts.inflationRate, opts.years);
}

export function calculateReusableHorizonCost(opts: {
  initialSetCost: number;
  lifespanYears: number;
  maintenanceAnnual: number;
  emergencyAnnual: number;
  backupAnnual: number;
  years: number;
  inflationRate: number;
}): {
  purchases: number;
  purchaseCash: number;
  maintenanceTotal: number;
  otherTotal: number;
  total: number;
} {
  const purchases = countReusablePurchases(opts.years, opts.lifespanYears);
  let purchaseCash = 0;
  for (let i = 0; i < purchases; i++) {
    const t = i * opts.lifespanYears;
    const factor = (1 + opts.inflationRate) ** t;
    purchaseCash += opts.initialSetCost * factor;
  }
  const maintenanceTotal = inflateSeries(
    opts.maintenanceAnnual,
    opts.inflationRate,
    opts.years
  );
  const otherTotal = inflateSeries(
    opts.emergencyAnnual + opts.backupAnnual,
    opts.inflationRate,
    opts.years
  );
  return {
    purchases,
    purchaseCash,
    maintenanceTotal,
    otherTotal,
    total: purchaseCash + maintenanceTotal + otherTotal,
  };
}

function buildCumulativeDisposable(
  annualBase: number,
  years: number,
  inflationRate: number
): { year: number; cost: number }[] {
  const points: { year: number; cost: number }[] = [];
  const n = Math.max(1, Math.ceil(years));
  for (let y = 1; y <= n; y++) {
    const span = Math.min(y, years);
    points.push({
      year: y,
      cost: roundMoney(
        calculateDisposableHorizonCost({
          annualBase,
          years: span,
          inflationRate,
        })
      ),
    });
  }
  return points;
}

function buildCumulativeReusable(
  opts: {
    initialSetCost: number;
    lifespanYears: number;
    maintenanceAnnual: number;
    emergencyAnnual: number;
    backupAnnual: number;
    inflationRate: number;
  },
  years: number
): { year: number; cost: number }[] {
  const points: { year: number; cost: number }[] = [];
  const n = Math.max(1, Math.ceil(years));
  for (let y = 1; y <= n; y++) {
    const span = Math.min(y, years);
    const r = calculateReusableHorizonCost({ ...opts, years: span });
    points.push({ year: y, cost: roundMoney(r.total) });
  }
  return points;
}

export function calculateProductCost(input: {
  label: string;
  category: ProductCategory;
  cycleLengthDays: number;
  unitsPerPeriod: number;
  extraUnitsPerPeriod: number;
  wastePercent: number;
  unitsPerPackage: number;
  packagePrice: number;
  quantity: number;
  unitPrice: number;
  lifespanYears: number;
  maintenanceAnnual: number;
  emergencyAnnual: number;
  backupUnitsPerPeriod: number;
  backupUnitCost: number;
  taxPercent: number;
  discountPercent: number;
  inflationRate: number;
  horizonYears: number;
}): ProductCostBreakdown {
  const periodsPerYear = calculatePeriodsPerYear(input.cycleLengthDays);
  const packagePrice = applyPriceModifiers(
    input.packagePrice,
    input.taxPercent,
    input.discountPercent
  );
  const unitPrice = applyPriceModifiers(
    input.unitPrice,
    input.taxPercent,
    input.discountPercent
  );
  const backupUnitCost = applyPriceModifiers(
    input.backupUnitCost,
    input.taxPercent,
    input.discountPercent
  );

  const backupAnnual =
    input.backupUnitsPerPeriod > 0 && backupUnitCost >= 0
      ? input.backupUnitsPerPeriod * backupUnitCost * periodsPerYear
      : 0;

  if (input.category === 'disposable') {
    const used =
      (input.unitsPerPeriod + input.extraUnitsPerPeriod) *
      (1 + input.wastePercent / 100);
    const unitCost = calculateUnitCost(packagePrice, input.unitsPerPackage);
    const costPerPeriod = calculateCostPerPeriod(unitCost, used);
    const productAnnual = calculateAnnualCost(costPerPeriod, periodsPerYear);
    const annualBase =
      productAnnual + input.emergencyAnnual + backupAnnual;
    const monthlyCost = calculateMonthlyCost(annualBase);
    const five = calculateDisposableHorizonCost({
      annualBase,
      years: 5,
      inflationRate: input.inflationRate,
    });
    const ten = calculateDisposableHorizonCost({
      annualBase,
      years: 10,
      inflationRate: input.inflationRate,
    });
    const horizon = calculateDisposableHorizonCost({
      annualBase,
      years: input.horizonYears,
      inflationRate: input.inflationRate,
    });
    return {
      label: input.label,
      category: 'disposable',
      unitCost: roundMoney(unitCost),
      costPerPeriod: roundMoney(costPerPeriod),
      periodsPerYear: roundN(periodsPerYear, 6),
      monthlyCost: roundMoney(monthlyCost),
      annualCost: roundMoney(annualBase),
      initialCash: 0,
      annualizedPurchase: 0,
      maintenanceAnnual: 0,
      emergencyAnnual: roundMoney(input.emergencyAnnual),
      backupAnnual: roundMoney(backupAnnual),
      horizonYears: input.horizonYears,
      horizonCost: roundMoney(horizon),
      fiveYearCost: roundMoney(five),
      tenYearCost: roundMoney(ten),
      purchasesInHorizon: 0,
      chartCumulative: buildCumulativeDisposable(
        annualBase,
        input.horizonYears,
        input.inflationRate
      ),
      chartBreakdown: [
        { label: 'Products', value: roundMoney(productAnnual) },
        { label: 'Emergency', value: roundMoney(input.emergencyAnnual) },
        { label: 'Backup', value: roundMoney(backupAnnual) },
      ].filter((r) => r.value > 0),
    };
  }

  const initialSetCost = input.quantity * unitPrice;
  const annualizedPurchase =
    input.lifespanYears > 0 ? initialSetCost / input.lifespanYears : NaN;
  const annualBase =
    (Number.isFinite(annualizedPurchase) ? annualizedPurchase : 0) +
    input.maintenanceAnnual +
    input.emergencyAnnual +
    backupAnnual;
  const costPerPeriod =
    Number.isFinite(periodsPerYear) && periodsPerYear > 0
      ? annualBase / periodsPerYear
      : NaN;
  const horizonDetail = calculateReusableHorizonCost({
    initialSetCost,
    lifespanYears: input.lifespanYears,
    maintenanceAnnual: input.maintenanceAnnual,
    emergencyAnnual: input.emergencyAnnual,
    backupAnnual,
    years: input.horizonYears,
    inflationRate: input.inflationRate,
  });
  const fiveDetail = calculateReusableHorizonCost({
    initialSetCost,
    lifespanYears: input.lifespanYears,
    maintenanceAnnual: input.maintenanceAnnual,
    emergencyAnnual: input.emergencyAnnual,
    backupAnnual,
    years: 5,
    inflationRate: input.inflationRate,
  });
  const tenDetail = calculateReusableHorizonCost({
    initialSetCost,
    lifespanYears: input.lifespanYears,
    maintenanceAnnual: input.maintenanceAnnual,
    emergencyAnnual: input.emergencyAnnual,
    backupAnnual,
    years: 10,
    inflationRate: input.inflationRate,
  });

  return {
    label: input.label,
    category: 'reusable',
    unitCost: roundMoney(unitPrice),
    costPerPeriod: roundMoney(costPerPeriod),
    periodsPerYear: roundN(periodsPerYear, 6),
    monthlyCost: roundMoney(calculateMonthlyCost(annualBase)),
    annualCost: roundMoney(annualBase),
    initialCash: roundMoney(initialSetCost),
    annualizedPurchase: roundMoney(annualizedPurchase),
    maintenanceAnnual: roundMoney(input.maintenanceAnnual),
    emergencyAnnual: roundMoney(input.emergencyAnnual),
    backupAnnual: roundMoney(backupAnnual),
    horizonYears: input.horizonYears,
    horizonCost: roundMoney(horizonDetail.total),
    fiveYearCost: roundMoney(fiveDetail.total),
    tenYearCost: roundMoney(tenDetail.total),
    purchasesInHorizon: horizonDetail.purchases,
    chartCumulative: buildCumulativeReusable(
      {
        initialSetCost,
        lifespanYears: input.lifespanYears,
        maintenanceAnnual: input.maintenanceAnnual,
        emergencyAnnual: input.emergencyAnnual,
        backupAnnual,
        inflationRate: input.inflationRate,
      },
      input.horizonYears
    ),
    chartBreakdown: [
      { label: 'Annualized purchase', value: roundMoney(annualizedPurchase) },
      { label: 'Maintenance', value: roundMoney(input.maintenanceAnnual) },
      { label: 'Emergency', value: roundMoney(input.emergencyAnnual) },
      { label: 'Backup', value: roundMoney(backupAnnual) },
    ].filter((r) => r.value > 0),
  };
}

export function calculatePeriodProductsCost(input: {
  currency: PeriodProductsCostResult['currency'];
  primary: ProductCostBreakdown;
  secondary: ProductCostBreakdown | null;
}): PeriodProductsCostResult {
  const warnings = [
    'Estimates are for budgeting only—not medical advice or cycle prediction.',
    'Prices are interpreted in the selected currency denomination (no FX conversion).',
    'Long-term totals are projections from your assumptions, not a prediction of future cycles.',
  ];
  const formulaSteps = [
    `Periods/year = ${DAYS_PER_AVG_YEAR} / cycle days = ${input.primary.periodsPerYear}`,
    input.primary.category === 'disposable'
      ? `Cost/period = unit cost × units used = ${input.primary.costPerPeriod}`
      : `Initial cash = qty × unit price = ${input.primary.initialCash}; annualized = initial / lifespan = ${input.primary.annualizedPurchase}`,
    `Annual ≈ ${input.primary.annualCost}; horizon (${input.primary.horizonYears} y) ≈ ${input.primary.horizonCost}`,
  ];

  let comparison: PeriodProductsCostResult['comparison'] = null;
  if (input.secondary) {
    const a = input.primary.horizonCost;
    const b = input.secondary.horizonCost;
    const higher = Math.max(a, b);
    const lower = Math.min(a, b);
    const savingsHorizon = higher - lower;
    const savingsPercent = calculatePercentageSavings(higher, lower);
    const breakEvenYears = findBreakEvenYears(
      input.primary.chartCumulative,
      input.secondary.chartCumulative
    );
    comparison = {
      savingsHorizon: roundMoney(savingsHorizon),
      savingsPercent: Number.isFinite(savingsPercent)
        ? roundN(savingsPercent, 4)
        : null,
      breakEvenYears,
      chartAnnual: [
        { label: input.primary.label, value: input.primary.annualCost },
        { label: input.secondary.label, value: input.secondary.annualCost },
      ],
      chartCumulativeA: input.primary.chartCumulative,
      chartCumulativeB: input.secondary.chartCumulative,
    };
    formulaSteps.push(
      `Horizon savings ≈ ${roundMoney(savingsHorizon)} (${comparison.savingsPercent ?? 'n/a'}%)`
    );
  }

  const explanation = input.secondary
    ? `${input.primary.label}: ~${formatCurrencyValue(input.primary.annualCost, input.currency)}/year; ${input.secondary.label}: ~${formatCurrencyValue(input.secondary.annualCost, input.currency)}/year over your assumptions.`
    : `${input.primary.label}: about ${formatCurrencyValue(input.primary.costPerPeriod, input.currency)} per period and ${formatCurrencyValue(input.primary.annualCost, input.currency)} per year.`;

  return {
    currency: input.currency,
    primary: input.primary,
    secondary: input.secondary,
    comparison,
    explanation,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: PeriodProductsCostResult,
  pageUrl: string
): string {
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  const p = result.primary;
  const lines = [
    'Period Products Cost Calculator | Omega Calculators',
    '',
    result.explanation,
    `Product: ${p.label}`,
    `Cycle: ${roundN(DAYS_PER_AVG_YEAR / p.periodsPerYear, 2)} days · ~${p.periodsPerYear} periods/year`,
    `Per period: ${money(p.costPerPeriod)}`,
    `Monthly avg: ${money(p.monthlyCost)}`,
    `Annual: ${money(p.annualCost)}`,
    `${p.horizonYears}-year: ${money(p.horizonCost)}`,
  ];
  if (result.secondary && result.comparison) {
    lines.push(
      `Compare: ${result.secondary.label}`,
      `Horizon savings: ${money(result.comparison.savingsHorizon)}`,
      result.comparison.breakEvenYears != null
        ? `Break-even ≈ ${result.comparison.breakEvenYears} years`
        : 'No break-even in selected horizon'
    );
  }
  lines.push('', pageUrl);
  return lines.join('\n');
}
