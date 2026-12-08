/**
 * Paper Weight — sheet mass from GSM × area × quantity.
 * Basis lb → GSM uses grade-specific documented factors.
 */

import {
  BASIS_GRADES,
  DISCLAIMER,
  GSM_CATEGORIES,
  MODEL_NOTE,
  PAPER_SIZES,
  type BasisGradeId,
  type GsmCategoryId,
  type PaperSizeId,
  type PaperWeightInput,
  type PaperWeightResult,
} from './types';
import {
  formatNum,
  formatWeight,
  gramsToUnit,
  toMeters,
  type LengthUnit,
  type WeightUnit,
} from './units';

export function calculatePaperArea(widthM: number, heightM: number): number {
  if (!(widthM > 0) || !(heightM > 0)) {
    throw new Error('Width and height must be positive.');
  }
  return widthM * heightM;
}

export function calculateSheetWeight(gsm: number, areaM2: number): number {
  if (!(gsm > 0)) throw new Error('GSM must be positive.');
  if (!(areaM2 > 0)) throw new Error('Area must be positive.');
  return gsm * areaM2;
}

export function calculateTotalPaperWeight(
  sheetWeightG: number,
  quantity: number,
): number {
  if (!(sheetWeightG >= 0)) throw new Error('Sheet weight must be ≥ 0.');
  if (!(quantity >= 1) || !Number.isInteger(quantity)) {
    throw new Error('Quantity must be a whole number ≥ 1.');
  }
  return sheetWeightG * quantity;
}

export function convertPaperWeight(
  grams: number,
  unit: WeightUnit,
): number {
  return gramsToUnit(grams, unit);
}

/**
 * Convert North American basis weight (lb / 500 sheets at parent size) → GSM.
 */
export function calculateBasisWeightToGSM(
  basisLb: number,
  gradeId: BasisGradeId,
): number {
  if (!(basisLb > 0)) throw new Error('Basis weight must be positive.');
  const grade = BASIS_GRADES.find((g) => g.id === gradeId);
  if (!grade) throw new Error('Unknown basis grade.');
  return basisLb * grade.factorToGsm;
}

export function resolveGsm(input: PaperWeightInput): {
  gsm: number;
  source: string;
} {
  if (input.method === 'customGsm' || input.gsmCategory === 'custom') {
    const n = Number(input.customGsm);
    if (!Number.isFinite(n) || !(n > 0)) {
      throw new Error('Enter a positive custom GSM.');
    }
    return { gsm: n, source: `Custom ${formatNum(n, 2)} g/m²` };
  }
  if (input.method === 'basis') {
    const lb = Number(input.basisLb);
    if (!Number.isFinite(lb) || !(lb > 0)) {
      throw new Error('Enter a positive basis weight (lb).');
    }
    const gsm = calculateBasisWeightToGSM(lb, input.basisGrade);
    const grade = BASIS_GRADES.find((g) => g.id === input.basisGrade)!;
    return {
      gsm,
      source: `${grade.label} ${formatNum(lb, 2)} lb → ≈ ${formatNum(gsm, 2)} g/m² (${grade.note})`,
    };
  }
  // GSM category presets
  const cat = GSM_CATEGORIES.find((c) => c.id === input.gsmCategory);
  if (!cat || cat.gsm == null) {
    throw new Error('Select a paper category or enter custom GSM.');
  }
  return { gsm: cat.gsm, source: `${cat.label} (${cat.gsm} g/m² preset)` };
}

export function resolveDimensions(input: PaperWeightInput): {
  widthM: number;
  heightM: number;
  label: string;
} {
  if (input.paperSize === 'Custom') {
    const w = Number(input.width);
    const h = Number(input.height);
    if (!Number.isFinite(w) || !(w > 0)) {
      throw new Error('Enter a positive width.');
    }
    if (!Number.isFinite(h) || !(h > 0)) {
      throw new Error('Enter a positive height.');
    }
    return {
      widthM: toMeters(w, input.dimUnit),
      heightM: toMeters(h, input.dimUnit),
      label: `Custom ${formatNum(w, 4)} × ${formatNum(h, 4)} ${input.dimUnit}`,
    };
  }
  const size = PAPER_SIZES.find((s) => s.id === input.paperSize);
  if (!size || size.id === 'Custom') {
    throw new Error('Select a paper size.');
  }
  return {
    widthM: toMeters(size.width, size.unit),
    heightM: toMeters(size.height, size.unit),
    label: size.label,
  };
}

export function sheetWeightForGsmA4(gsm: number): number {
  const area = calculatePaperArea(
    toMeters(210, 'mm'),
    toMeters(297, 'mm'),
  );
  return calculateSheetWeight(gsm, area);
}

export function calculatePaperWeight(
  input: PaperWeightInput,
): PaperWeightResult {
  const { gsm, source } = resolveGsm(input);
  const dims = resolveDimensions(input);
  const qty = Number(input.quantity);
  if (!Number.isFinite(qty) || !Number.isInteger(qty) || !(qty >= 1)) {
    throw new Error('Quantity must be a whole number ≥ 1.');
  }

  const areaM2 = calculatePaperArea(dims.widthM, dims.heightM);
  const sheetWeightG = calculateSheetWeight(gsm, areaM2);
  const totalWeightG = calculateTotalPaperWeight(sheetWeightG, qty);
  const outputUnit = input.outputUnit;

  const formulaBreakdown = [
    `Area = ${formatNum(dims.widthM, 6)} m × ${formatNum(dims.heightM, 6)} m = ${formatNum(areaM2, 6)} m²`,
    `Sheet = ${formatNum(gsm, 4)} g/m² × ${formatNum(areaM2, 6)} m² = ${formatNum(sheetWeightG, 6)} g`,
    `Total = ${formatNum(sheetWeightG, 6)} g × ${qty} = ${formatNum(totalWeightG, 6)} g`,
    `Output (${outputUnit}): ${formatWeight(totalWeightG, outputUnit)}`,
  ].join('\n');

  const summaryText = [
    'Paper Weight Calculator — Omega Calculators',
    `GSM: ${formatNum(gsm, 4)} g/m² — ${source}`,
    `Size: ${dims.label}`,
    `Quantity: ${qty}`,
    `Weight per sheet: ${formatWeight(sheetWeightG, outputUnit)}`,
    `Total weight: ${formatWeight(totalWeightG, outputUnit)}`,
    `Total (kg): ${formatNum(gramsToUnit(totalWeightG, 'kg'), 6)} kg`,
    '',
    formulaBreakdown,
    MODEL_NOTE,
    DISCLAIMER,
  ].join('\n');

  return {
    gsm,
    gsmSource: source,
    paperSizeLabel: dims.label,
    widthM: dims.widthM,
    heightM: dims.heightM,
    areaM2,
    quantity: qty,
    sheetWeightG,
    totalWeightG,
    outputUnit,
    sheetWeightFormatted: formatWeight(sheetWeightG, outputUnit),
    totalWeightFormatted: formatWeight(totalWeightG, outputUnit),
    totalKgFormatted: `${formatNum(gramsToUnit(totalWeightG, 'kg'), 6)} kg`,
    formulaBreakdown,
    summaryText,
  };
}

/** Apply standard size dimensions into input width/height/unit. */
export function applyPaperSize(
  input: PaperWeightInput,
  sizeId: PaperSizeId,
): PaperWeightInput {
  if (sizeId === 'Custom') {
    return { ...input, paperSize: 'Custom' };
  }
  const size = PAPER_SIZES.find((s) => s.id === sizeId);
  if (!size) return input;
  return {
    ...input,
    paperSize: sizeId,
    width: String(size.width),
    height: String(size.height),
    dimUnit: size.unit,
  };
}

export function applyGsmCategory(
  input: PaperWeightInput,
  categoryId: GsmCategoryId,
): PaperWeightInput {
  const cat = GSM_CATEGORIES.find((c) => c.id === categoryId);
  return {
    ...input,
    gsmCategory: categoryId,
    customGsm:
      cat?.gsm != null ? String(cat.gsm) : input.customGsm || '80',
    method:
      categoryId === 'custom'
        ? 'customGsm'
        : input.method === 'basis'
          ? 'basis'
          : 'gsm',
  };
}

export type { LengthUnit, WeightUnit };
