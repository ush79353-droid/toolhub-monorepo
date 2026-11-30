/**
 * Pure unit-price engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  AreaUnit,
  DiscountType,
  ItemUnit,
  LengthUnit,
  MeasureKind,
  MeasureUnit,
  ProductBreakdown,
  ProductOptionInput,
  TaxMode,
  UnitPriceResult,
  VolumeUnit,
  WeightUnit,
} from './types';
import { compareTargets } from './types';

export function roundN(n: number, digits = 8): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/** Convert quantity to category base: kg, L, m, m², or piece. */
export function toBase(
  amount: number,
  unit: MeasureUnit,
  kind: MeasureKind
): number {
  if (!Number.isFinite(amount) || amount < 0) return NaN;
  switch (kind) {
    case 'weight':
      return weightToKg(amount, unit as WeightUnit);
    case 'volume':
      return volumeToL(amount, unit as VolumeUnit);
    case 'length':
      return lengthToM(amount, unit as LengthUnit);
    case 'area':
      return areaToM2(amount, unit as AreaUnit);
    case 'item':
      return itemToPiece(amount, unit as ItemUnit);
  }
}

export function weightToKg(amount: number, unit: WeightUnit): number {
  switch (unit) {
    case 'mg':
      return amount / 1e6;
    case 'g':
      return amount / 1000;
    case 'kg':
      return amount;
    case 't':
      return amount * 1000;
    case 'oz':
      return (amount * 28.349523125) / 1000;
    case 'lb':
      return amount * 0.45359237;
    default:
      return NaN;
  }
}

export function volumeToL(amount: number, unit: VolumeUnit): number {
  switch (unit) {
    case 'ml':
    case 'cm3':
      return amount / 1000;
    case 'l':
      return amount;
    case 'us_floz':
      return amount * 0.0295735295625;
    case 'us_pt':
      return amount * 0.473176473;
    case 'us_qt':
      return amount * 0.946352946;
    case 'us_gal':
      return amount * 3.785411784;
    case 'imp_gal':
      return amount * 4.54609;
    default:
      return NaN;
  }
}

export function lengthToM(amount: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return amount / 1000;
    case 'cm':
      return amount / 100;
    case 'm':
      return amount;
    case 'km':
      return amount * 1000;
    case 'in':
      return amount * 0.0254;
    case 'ft':
      return amount * 0.3048;
    case 'yd':
      return amount * 0.9144;
    case 'mi':
      return amount * 1609.344;
    default:
      return NaN;
  }
}

export function areaToM2(amount: number, unit: AreaUnit): number {
  switch (unit) {
    case 'cm2':
      return amount / 1e4;
    case 'm2':
      return amount;
    case 'km2':
      return amount * 1e6;
    case 'in2':
      return amount * 0.00064516;
    case 'ft2':
      return amount * 0.09290304;
    case 'yd2':
      return amount * 0.83612736;
    case 'acre':
      return amount * 4046.8564224;
    case 'ha':
      return amount * 10000;
    default:
      return NaN;
  }
}

export function itemToPiece(amount: number, unit: ItemUnit): number {
  switch (unit) {
    case 'piece':
    case 'item':
    case 'unit':
      return amount;
    case 'pair':
      return amount * 2;
    case 'dozen':
      return amount * 12;
    case 'hundred':
      return amount * 100;
    case 'thousand':
      return amount * 1000;
    default:
      return NaN;
  }
}

export function unitPrice(totalPrice: number, totalQtyBase: number): number {
  if (
    !Number.isFinite(totalPrice) ||
    !Number.isFinite(totalQtyBase) ||
    totalQtyBase <= 0 ||
    totalPrice < 0
  ) {
    return NaN;
  }
  return totalPrice / totalQtyBase;
}

export function priceAtReference(
  cost: number,
  qtyBase: number,
  referenceBase: number
): number {
  const up = unitPrice(cost, qtyBase);
  if (!Number.isFinite(up) || !Number.isFinite(referenceBase)) return NaN;
  return up * referenceBase;
}

export function applyDiscount(
  listPrice: number,
  type: DiscountType,
  discountValue: number,
  coupon: number,
  packages: number,
  bogoBuy: number,
  bogoGet: number
): { afterDiscount: number; effectivePackagesPaid: number } {
  if (!Number.isFinite(listPrice) || listPrice < 0) {
    return { afterDiscount: NaN, effectivePackagesPaid: packages };
  }
  let price = listPrice;
  let paidPackages = packages;

  switch (type) {
    case 'none':
      break;
    case 'percent': {
      const d = Math.min(100, Math.max(0, discountValue));
      price = listPrice * (1 - d / 100);
      break;
    }
    case 'fixed':
    case 'coupon': {
      const d = Math.max(0, discountValue + (type === 'coupon' ? 0 : 0));
      const cut = type === 'coupon' ? Math.max(0, coupon) : Math.max(0, discountValue);
      price = Math.max(0, listPrice - (type === 'coupon' ? cut : d));
      break;
    }
    case 'bogo': {
      // Buy X get Y free: for complete groups, pay for X out of every X+Y packages
      const buy = Math.max(1, Math.floor(bogoBuy));
      const get = Math.max(0, Math.floor(bogoGet));
      const group = buy + get;
      if (group <= 0 || packages <= 0) break;
      const fullGroups = Math.floor(packages / group);
      const remainder = packages % group;
      paidPackages = fullGroups * buy + Math.min(remainder, buy);
      const perPkg = listPrice / packages;
      price = perPkg * paidPackages;
      break;
    }
    default:
      break;
  }
  return { afterDiscount: price, effectivePackagesPaid: paidPackages };
}

export function applyTax(
  afterDiscount: number,
  mode: TaxMode,
  taxPercent: number
): number {
  if (!Number.isFinite(afterDiscount) || afterDiscount < 0) return NaN;
  if (mode === 'none' || mode === 'included') return afterDiscount;
  if (mode === 'excluded') {
    const t = Math.max(0, taxPercent);
    return afterDiscount * (1 + t / 100);
  }
  return afterDiscount;
}

export function extractPreTax(
  taxInclusive: number,
  taxPercent: number
): number {
  if (!Number.isFinite(taxInclusive) || taxPercent <= -100) return NaN;
  return taxInclusive / (1 + taxPercent / 100);
}

export function buildProduct(
  opt: {
    name: string;
    quantity: number;
    unit: MeasureUnit;
    price: number;
    packages: number;
    discountType: DiscountType;
    discountValue: number;
    bogoBuy: number;
    bogoGet: number;
    coupon: number;
    taxMode: TaxMode;
    taxPercent: number;
    shipping: number;
    otherFees: number;
  },
  kind: MeasureKind,
  referenceBase: number
): ProductBreakdown {
  const qtyBase = toBase(opt.quantity, opt.unit, kind);
  const totalQty = qtyBase * opt.packages;
  const listPrice = opt.price; // total for all packages as entered
  const { afterDiscount } = applyDiscount(
    listPrice,
    opt.discountType,
    opt.discountValue,
    opt.coupon,
    opt.packages,
    opt.bogoBuy,
    opt.bogoGet
  );
  const afterTax = applyTax(afterDiscount, opt.taxMode, opt.taxPercent);
  const effectiveCost =
    afterTax + Math.max(0, opt.shipping) + Math.max(0, opt.otherFees);
  const up = unitPrice(effectiveCost, totalQty);
  return {
    name: opt.name,
    quantityBase: qtyBase,
    packages: opt.packages,
    totalQuantityBase: totalQty,
    listPrice,
    afterDiscount,
    afterTax,
    effectiveCost,
    unitPriceBase: up,
    pricePerReference: priceAtReference(
      effectiveCost,
      totalQty,
      referenceBase
    ),
  };
}

const TIE_TOL = 1e-9;

export function compareProducts(
  a: ProductBreakdown,
  b: ProductBreakdown
): {
  cheaper: 'A' | 'B' | 'tie';
  absoluteDiff: number;
  percentSavings: number;
} {
  const ua = a.unitPriceBase;
  const ub = b.unitPriceBase;
  if (!Number.isFinite(ua) || !Number.isFinite(ub)) {
    return { cheaper: 'tie', absoluteDiff: NaN, percentSavings: NaN };
  }
  if (Math.abs(ua - ub) <= TIE_TOL * Math.max(1, ua, ub)) {
    return { cheaper: 'tie', absoluteDiff: 0, percentSavings: 0 };
  }
  if (ua < ub) {
    return {
      cheaper: 'A',
      absoluteDiff: ub - ua,
      percentSavings: ((ub - ua) / ub) * 100,
    };
  }
  return {
    cheaper: 'B',
    absoluteDiff: ua - ub,
    percentSavings: ((ua - ub) / ua) * 100,
  };
}

export function calculateUnitPrice(input: {
  currency: UnitPriceResult['currency'];
  kind: MeasureKind;
  compareTargetId: string;
  desiredQtyBase: number | null;
  optionA: Parameters<typeof buildProduct>[0];
  optionB: Parameters<typeof buildProduct>[0];
}): UnitPriceResult {
  const warnings = [
    'Example defaults are not live market prices.',
    'Currency is denomination-only (no FX). Both options must use the same currency.',
    'Discount then tax (if excluded), then shipping/fees — documented order.',
  ];
  const formulaSteps: string[] = [];

  const targets = compareTargets(input.kind);
  const target =
    targets.find((t) => t.id === input.compareTargetId) ?? targets[0];
  const referenceBase = target.baseAmount;

  const optionA = buildProduct(input.optionA, input.kind, referenceBase);
  const optionB = buildProduct(input.optionB, input.kind, referenceBase);

  formulaSteps.push(
    `A: cost ${roundN(optionA.effectiveCost, 4)} / qty ${roundN(optionA.totalQuantityBase, 6)} base = ${roundN(optionA.unitPriceBase, 6)}`
  );
  formulaSteps.push(
    `B: cost ${roundN(optionB.effectiveCost, 4)} / qty ${roundN(optionB.totalQuantityBase, 6)} base = ${roundN(optionB.unitPriceBase, 6)}`
  );

  const cmp = compareProducts(optionA, optionB);
  formulaSteps.push(
    cmp.cheaper === 'tie'
      ? 'Unit prices equal within tolerance.'
      : `Cheaper: Option ${cmp.cheaper}; savings ${roundN(cmp.percentSavings, 4)}%`
  );

  let savingsOnDesired: number | null = null;
  if (
    input.desiredQtyBase != null &&
    input.desiredQtyBase > 0 &&
    cmp.cheaper !== 'tie' &&
    Number.isFinite(cmp.absoluteDiff)
  ) {
    savingsOnDesired = cmp.absoluteDiff * input.desiredQtyBase;
  }

  const money = (v: number) => formatCurrencyValue(v, input.currency);
  const cheaperLabel =
    cmp.cheaper === 'tie'
      ? 'Both options have the same unit price.'
      : `Cheaper option: ${cmp.cheaper === 'A' ? optionA.name || 'Option A' : optionB.name || 'Option B'}`;

  return {
    currency: input.currency,
    kind: input.kind,
    compareLabel: target.label,
    referenceBase,
    optionA,
    optionB,
    cheaper: cmp.cheaper,
    absoluteDiff: cmp.absoluteDiff,
    percentSavings: cmp.percentSavings,
    savingsOnDesired,
    chart: [
      {
        label: optionA.name || 'Option A',
        value: roundN(optionA.pricePerReference, 4),
      },
      {
        label: optionB.name || 'Option B',
        value: roundN(optionB.pricePerReference, 4),
      },
    ],
    explanation: `${cheaperLabel} A ${money(optionA.pricePerReference)} ${target.label.toLowerCase()}; B ${money(optionB.pricePerReference)} ${target.label.toLowerCase()}.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: UnitPriceResult,
  pageUrl: string
): string {
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  return [
    'Unit Price Calculator | Omega Calculators',
    '',
    result.explanation,
    `Compare: ${result.compareLabel}`,
    `Option A: ${money(result.optionA.pricePerReference)} · base UP ${money(result.optionA.unitPriceBase)}`,
    `Option B: ${money(result.optionB.pricePerReference)} · base UP ${money(result.optionB.unitPriceBase)}`,
    result.cheaper === 'tie'
      ? 'Same unit price'
      : `Savings ${money(result.absoluteDiff)}/base unit (${roundN(result.percentSavings, 2)}%)`,
    result.savingsOnDesired != null
      ? `Savings on desired qty: ${money(result.savingsOnDesired)}`
      : '',
    '',
    'Denomination-only currency — no FX conversion.',
    '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}

export function parseProductOption(
  raw: ProductOptionInput
): Parameters<typeof buildProduct>[0] {
  const n = (s: string, fb = 0) => {
    const t = s.trim();
    if (t === '') return fb;
    const v = Number(t);
    return Number.isFinite(v) ? v : NaN;
  };
  return {
    name: raw.name.trim(),
    quantity: n(raw.quantity),
    unit: raw.unit,
    price: n(raw.price),
    packages: n(raw.packages, 1),
    discountType: raw.discountType,
    discountValue: n(raw.discountValue),
    bogoBuy: n(raw.bogoBuy, 1),
    bogoGet: n(raw.bogoGet, 1),
    coupon: n(raw.coupon),
    taxMode: raw.taxMode,
    taxPercent: n(raw.taxPercent),
    shipping: n(raw.shipping),
    otherFees: n(raw.otherFees),
  };
}
