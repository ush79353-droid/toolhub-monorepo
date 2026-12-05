import { generateCbmResult } from './calculation';
import {
  CONTAINERS,
  SHIPPING_TYPES,
  type CbmFieldErrors,
  type CbmInput,
  type CbmResult,
  type ContainerType,
  type LengthUnit,
  type ShippingType,
  type WeightUnit,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: CbmFieldErrors,
  key: keyof CbmFieldErrors,
  opts?: { allowZero?: boolean; integer?: boolean; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (opts?.integer && !Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[key] = opts?.allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateCbm(input: CbmInput): {
  errors: CbmFieldErrors;
  result: CbmResult | null;
} {
  const errors: CbmFieldErrors = {};

  if (!SHIPPING_TYPES.some((s) => s.value === input.shippingType)) {
    errors.form = 'Invalid shipping type.';
    return { errors, result: null };
  }
  if (!CONTAINERS.some((c) => c.value === input.containerType)) {
    errors.form = 'Invalid container type.';
    return { errors, result: null };
  }

  const rows: {
    id: string;
    name: string;
    length: number;
    width: number;
    height: number;
    lengthUnit: LengthUnit;
    weight: number;
    weightUnit: WeightUnit;
    quantity: number;
  }[] = [];

  if (input.multiPackage) {
    if (input.packages.length === 0) {
      errors.packages = 'Add at least one package row.';
      return { errors, result: null };
    }
    let rowFailed = false;
    for (let i = 0; i < input.packages.length; i++) {
      const p = input.packages[i]!;
      const prefix = `Package ${i + 1}`;
      const L = parsePos(p.length, `${prefix} length`, errors, 'length');
      const W = parsePos(p.width, `${prefix} width`, errors, 'width');
      const H = parsePos(p.height, `${prefix} height`, errors, 'height');
      const wt = parsePos(p.weight, `${prefix} weight`, errors, 'weight', {
        allowZero: true,
      });
      const qty = parsePos(
        p.quantity,
        `${prefix} quantity`,
        errors,
        'quantity',
        { integer: true, max: 1_000_000 }
      );
      if (L == null || W == null || H == null || wt == null || qty == null) {
        rowFailed = true;
        continue;
      }
      rows.push({
        id: p.id,
        name: p.name.trim() || `Package ${i + 1}`,
        length: L,
        width: W,
        height: H,
        lengthUnit: p.lengthUnit,
        weight: wt,
        weightUnit: p.weightUnit,
        quantity: qty,
      });
    }
    if (rowFailed || rows.length !== input.packages.length) {
      return { errors, result: null };
    }
  } else {
    const L = parsePos(input.length, 'length', errors, 'length');
    const W = parsePos(input.width, 'width', errors, 'width');
    const H = parsePos(input.height, 'height', errors, 'height');
    const wt = parsePos(input.weight, 'weight per box', errors, 'weight', {
      allowZero: true,
    });
    const qty = parsePos(input.quantity, 'quantity', errors, 'quantity', {
      integer: true,
      max: 1_000_000,
    });
    if (L != null && W != null && H != null && wt != null && qty != null) {
      rows.push({
        id: 'single',
        name: 'Carton',
        length: L,
        width: W,
        height: H,
        lengthUnit: input.lengthUnit,
        weight: wt,
        weightUnit: input.weightUnit,
        quantity: qty,
      });
    }
  }

  let divisor: number | null = null;
  const divRaw = input.volumetricDivisor.trim();
  if (divRaw !== '') {
    divisor = parsePos(
      input.volumetricDivisor,
      'volumetric divisor',
      errors,
      'volumetricDivisor',
      { allowZero: false, max: 1e9 }
    );
  }

  const containerCount = parsePos(
    input.containerCount,
    'number of containers',
    errors,
    'containerCount',
    { integer: true, max: 10_000 }
  );

  if (
    rows.length === 0 ||
    containerCount == null ||
    (divRaw !== '' && divisor == null) ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateCbmResult({
      packages: rows,
      shippingType: input.shippingType as ShippingType,
      volumetricDivisor: divisor,
      containerType: input.containerType as ContainerType,
      containerCount,
    }),
  };
}
