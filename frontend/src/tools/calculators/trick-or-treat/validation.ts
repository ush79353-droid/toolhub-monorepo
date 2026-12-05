import {
  calculateAverageCandyVolume,
  calculateCylindricalContainerVolume,
  calculateRectangularContainerVolume,
  generateContainerResult,
  generateNeedResult,
  generateTrickOrTreatResult,
  resolveCandyDimsCm,
  toCm,
  toCm3,
} from './calculation';
import type {
  TrickOrTreatInput,
  TrickOrTreatResult,
  TotFieldErrors,
} from './types';

function parseNonNegInt(
  raw: string,
  label: string,
  errors: TotFieldErrors,
  key: keyof TotFieldErrors,
  opts?: { allowEmpty?: boolean; min?: number }
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts?.allowEmpty) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  if (!/^\d+$/.test(t)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  const n = Number(t);
  const min = opts?.min ?? 0;
  if (n < min) {
    errors[key] = `${label} must be ≥ ${min}.`;
    return null;
  }
  return n;
}

function parsePosNum(
  raw: string,
  label: string,
  errors: TotFieldErrors,
  key: keyof TotFieldErrors,
  opts?: { allowEmpty?: boolean; allowZero?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (opts?.allowEmpty) return null;
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateTrickOrTreat(input: TrickOrTreatInput): {
  errors: TotFieldErrors;
  result: TrickOrTreatResult | null;
} {
  const errors: TotFieldErrors = {};

  if (input.mode === 'need') {
    const visitors = parseNonNegInt(
      input.visitors,
      'visitor count',
      errors,
      'visitors'
    );
    const piecesPerChild = parseNonNegInt(
      input.piecesPerChild,
      'pieces per child',
      errors,
      'piecesPerChild',
      { min: 1 }
    );
    const reservePercent = parsePosNum(
      input.reservePercent,
      'reserve %',
      errors,
      'reservePercent',
      { allowZero: true, max: 100 }
    );
    const budgetPerChild = parsePosNum(
      input.budgetPerChild,
      'budget per child',
      errors,
      'budgetPerChild',
      { allowZero: true }
    );
    const packPrice = parsePosNum(
      input.packPrice,
      'pack price',
      errors,
      'packPrice',
      { allowZero: true }
    );
    const piecesPerPack = parseNonNegInt(
      input.piecesPerPack,
      'pieces per pack',
      errors,
      'piecesPerPack',
      { min: 1 }
    );

    if (
      visitors == null ||
      piecesPerChild == null ||
      reservePercent == null ||
      budgetPerChild == null ||
      packPrice == null ||
      piecesPerPack == null ||
      Object.keys(errors).length > 0
    ) {
      return { errors, result: null };
    }

    const need = generateNeedResult({
      visitors,
      decoration: input.decoration,
      weather: input.weather,
      piecesPerChild,
      candyType: input.candyType,
      reservePercent,
      budgetPerChild,
      packPrice,
      piecesPerPack,
      currency: input.currency.trim() || 'USD',
    });

    return {
      errors,
      result: generateTrickOrTreatResult({
        mode: 'need',
        need,
        container: null,
      }),
    };
  }

  // Container mode
  let volumeCm3: number | null = null;
  if (input.containerShape === 'direct') {
    const v = parsePosNum(
      input.directVolume,
      'container volume',
      errors,
      'directVolume'
    );
    if (v != null) volumeCm3 = toCm3(v, input.volumeUnit);
  } else if (input.containerShape === 'rect') {
    const L = parsePosNum(input.length, 'length', errors, 'length');
    const W = parsePosNum(input.width, 'width', errors, 'width');
    const H = parsePosNum(input.height, 'height', errors, 'height');
    if (L != null && W != null && H != null) {
      volumeCm3 = calculateRectangularContainerVolume(
        toCm(L, input.lengthUnit),
        toCm(W, input.lengthUnit),
        toCm(H, input.lengthUnit)
      );
    }
  } else {
    const D = parsePosNum(input.diameter, 'diameter', errors, 'diameter');
    const H = parsePosNum(input.height, 'height', errors, 'height');
    if (D != null && H != null) {
      volumeCm3 = calculateCylindricalContainerVolume(
        toCm(D, input.lengthUnit) / 2,
        toCm(H, input.lengthUnit)
      );
    }
  }

  let candyL = 0;
  let candyW = 0;
  let candyH = 0;
  if (input.candySize === 'custom') {
    const L = parsePosNum(input.candyL, 'candy length', errors, 'candyL');
    const W = parsePosNum(input.candyW, 'candy width', errors, 'candyW');
    const H = parsePosNum(input.candyH, 'candy height', errors, 'candyH');
    if (L != null && W != null && H != null) {
      candyL = toCm(L, input.lengthUnit);
      candyW = toCm(W, input.lengthUnit);
      candyH = toCm(H, input.lengthUnit);
    }
  } else {
    const dims = resolveCandyDimsCm(input.candySize, 0, 0, 0);
    candyL = dims[0];
    candyW = dims[1];
    candyH = dims[2];
  }

  const packingPercent = parsePosNum(
    input.packingPercent,
    'packing %',
    errors,
    'packingPercent',
    { max: 100 }
  );
  const measuredCount = parseNonNegInt(
    input.measuredCount,
    'measured count',
    errors,
    'measuredCount',
    { allowEmpty: true }
  );
  const servePieces = parseNonNegInt(
    input.servePiecesPerChild,
    'pieces per child',
    errors,
    'servePiecesPerChild',
    { min: 1 }
  );

  if (
    volumeCm3 == null ||
    packingPercent == null ||
    servePieces == null ||
    candyL <= 0 ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  try {
    const candyVolumeCm3 = calculateAverageCandyVolume(candyL, candyW, candyH);
    const container = generateContainerResult({
      containerType: input.containerType,
      containerShape: input.containerShape,
      volumeCm3,
      candyVolumeCm3,
      packingPercent,
      measuredCount,
      servePiecesPerChild: servePieces,
    });
    return {
      errors,
      result: generateTrickOrTreatResult({
        mode: 'container',
        need: null,
        container,
      }),
    };
  } catch (e) {
    errors.form = e instanceof Error ? e.message : 'Calculation failed.';
    return { errors, result: null };
  }
}
