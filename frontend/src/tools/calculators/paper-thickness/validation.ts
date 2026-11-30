/**
 * Paper Thickness — validation + evaluate.
 */

import {
  caliperToMm,
  computePaperThickness,
  sheetToMm,
  stackToMm,
} from './calculation';
import type {
  PaperThicknessFieldErrors,
  PaperThicknessInput,
  PaperThicknessResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parsePos(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function parsePosInt(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  return Number.isSafeInteger(n) ? n : null;
}

export function validatePaperThicknessInputs(input: PaperThicknessInput): {
  ok: boolean;
  errors: PaperThicknessFieldErrors;
} {
  const errors: PaperThicknessFieldErrors = {};

  if (input.mode === 'sheetThickness') {
    const s = parsePos(input.stackValue);
    if (s === null || s <= 0) {
      errors.stackValue =
        'Please enter a valid stack thickness greater than zero.';
    }
    const n = parsePosInt(input.sheets);
    if (n === null || n <= 0) {
      errors.sheets =
        'The number of sheets must be a positive whole number.';
    }
  } else if (input.mode === 'stackThickness') {
    const t = parsePos(input.sheetValue);
    if (t === null || t <= 0) {
      errors.sheetValue = 'Paper thickness must be greater than zero.';
    }
    const n = parsePosInt(input.sheets);
    if (n === null || n <= 0) {
      errors.sheets =
        'The number of sheets must be a positive whole number.';
    }
  } else if (input.mode === 'sheetCount') {
    const s = parsePos(input.stackValue);
    if (s === null || s <= 0) {
      errors.stackValue =
        'Please enter a valid stack thickness greater than zero.';
    }
    const t = parsePos(input.sheetValue);
    if (t === null || t <= 0) {
      errors.sheetValue = 'Paper thickness must be greater than zero.';
    }
  } else {
    const c = parsePos(input.caliperValue);
    if (c === null || c < 0) {
      errors.caliperValue = 'Enter a nonnegative caliper or thickness value.';
    }
  }

  if (input.showGsm) {
    const g = parsePos(input.gsm);
    const d = parsePos(input.density);
    if (g === null || g <= 0) errors.gsm = 'GSM must be greater than zero.';
    if (d === null || d <= 0) {
      errors.density = 'Apparent density must be greater than zero.';
    }
  }

  if (input.showReam) {
    const r = parsePosInt(input.reams);
    const spr = parsePosInt(input.sheetsPerReam);
    const sm = parsePos(input.reamSheetMm);
    if (r === null || r < 0) errors.reams = 'Reams must be a nonnegative integer.';
    if (spr === null || spr <= 0) {
      errors.sheetsPerReam = 'Sheets per ream must be a positive integer.';
    }
    if (sm === null || sm <= 0) {
      errors.reamSheetMm = 'Ream sheet thickness must be greater than zero.';
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluatePaperThickness(input: PaperThicknessInput): {
  errors: PaperThicknessFieldErrors;
  result: PaperThicknessResult | null;
} {
  const { ok, errors } = validatePaperThicknessInputs(input);
  if (!ok) return { errors, result: null };

  try {
    const gsm =
      input.showGsm ? parsePos(input.gsm)! : null;
    const density = input.showGsm ? parsePos(input.density)! : null;
    const ream = input.showReam
      ? {
          reams: parsePosInt(input.reams)!,
          sheetsPerReam: parsePosInt(input.sheetsPerReam)!,
          sheetMm: parsePos(input.reamSheetMm)!,
        }
      : null;

    let result: PaperThicknessResult;

    if (input.mode === 'caliperConvert') {
      result = computePaperThickness({
        mode: 'caliperConvert',
        caliperMm: caliperToMm(
          parsePos(input.caliperValue)!,
          input.caliperUnit
        ),
        gsm,
        density,
        ream,
      });
    } else if (input.mode === 'sheetThickness') {
      result = computePaperThickness({
        mode: 'sheetThickness',
        stackMm: stackToMm(parsePos(input.stackValue)!, input.stackUnit),
        sheets: parsePosInt(input.sheets)!,
        gsm,
        density,
        ream,
      });
    } else if (input.mode === 'stackThickness') {
      result = computePaperThickness({
        mode: 'stackThickness',
        sheetMm: sheetToMm(parsePos(input.sheetValue)!, input.sheetUnit),
        sheets: parsePosInt(input.sheets)!,
        gsm,
        density,
        ream,
      });
    } else {
      result = computePaperThickness({
        mode: 'sheetCount',
        stackMm: stackToMm(parsePos(input.stackValue)!, input.stackUnit),
        sheetMm: sheetToMm(parsePos(input.sheetValue)!, input.sheetUnit),
        gsm,
        density,
        ream,
      });
    }

    return { errors: {}, result };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
