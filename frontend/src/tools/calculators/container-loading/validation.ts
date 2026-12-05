import { generateContainerLoadingResult } from './calculation';
import {
  CONTAINER_PRESETS,
  type ClFieldErrors,
  type ContainerLoadingInput,
  type ContainerLoadingResult,
  type ContainerPreset,
  type LengthUnit,
  type WeightUnit,
} from './types';

function parsePos(
  raw: string,
  label: string,
  errors: ClFieldErrors,
  key: keyof ClFieldErrors,
  opts?: { allowZero?: boolean; integer?: boolean; max?: number; allowEmpty?: boolean }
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

export function evaluateContainerLoading(input: ContainerLoadingInput): {
  errors: ClFieldErrors;
  result: ContainerLoadingResult | null;
} {
  const errors: ClFieldErrors = {};

  if (!CONTAINER_PRESETS.some((c) => c.value === input.containerPreset)) {
    errors.form = 'Invalid container type.';
    return { errors, result: null };
  }

  const cL = parsePos(
    input.containerLength,
    'container length',
    errors,
    'containerLength'
  );
  const cW = parsePos(
    input.containerWidth,
    'container width',
    errors,
    'containerWidth'
  );
  const cH = parsePos(
    input.containerHeight,
    'container height',
    errors,
    'containerHeight'
  );

  let payloadKg: number | null = null;
  const payloadRaw = input.payloadKg.trim();
  if (payloadRaw !== '') {
    payloadKg = parsePos(
      input.payloadKg,
      'payload capacity (kg)',
      errors,
      'payloadKg',
      { allowZero: false, max: 1e8 }
    );
  }

  type Row = {
    id: string;
    name: string;
    length: number;
    width: number;
    height: number;
    lengthUnit: LengthUnit;
    weight: number;
    weightUnit: WeightUnit;
    quantity: number;
    lockOrientation: boolean;
    stackable: boolean;
    maxStackLayers: number | null;
  };

  const rows: Row[] = [];

  if (input.multiPackage) {
    if (input.packages.length === 0) {
      errors.packages = 'Add at least one package.';
      return { errors, result: null };
    }
    let failed = false;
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
      let maxLayers: number | null = null;
      if (p.maxStackLayers.trim() !== '') {
        maxLayers = parsePos(
          p.maxStackLayers,
          `${prefix} max stack layers`,
          errors,
          'maxStackLayers',
          { integer: true, max: 1000 }
        );
      }
      if (
        L == null ||
        W == null ||
        H == null ||
        wt == null ||
        qty == null ||
        (p.maxStackLayers.trim() !== '' && maxLayers == null)
      ) {
        failed = true;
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
        lockOrientation: p.lockOrientation,
        stackable: p.stackable,
        maxStackLayers: maxLayers,
      });
    }
    if (failed || rows.length !== input.packages.length) {
      return { errors, result: null };
    }
  } else {
    const L = parsePos(input.length, 'package length', errors, 'length');
    const W = parsePos(input.width, 'package width', errors, 'width');
    const H = parsePos(input.height, 'package height', errors, 'height');
    const wt = parsePos(input.weight, 'package weight', errors, 'weight', {
      allowZero: true,
    });
    const qty = parsePos(input.quantity, 'package quantity', errors, 'quantity', {
      integer: true,
      max: 1_000_000,
    });
    let maxLayers: number | null = null;
    if (input.maxStackLayers.trim() !== '') {
      maxLayers = parsePos(
        input.maxStackLayers,
        'max stack layers',
        errors,
        'maxStackLayers',
        { integer: true, max: 1000 }
      );
    }
    if (
      L != null &&
      W != null &&
      H != null &&
      wt != null &&
      qty != null &&
      (input.maxStackLayers.trim() === '' || maxLayers != null)
    ) {
      rows.push({
        id: 'single',
        name: 'Package',
        length: L,
        width: W,
        height: H,
        lengthUnit: input.lengthUnit,
        weight: wt,
        weightUnit: input.weightUnit,
        quantity: qty,
        lockOrientation: input.lockOrientation,
        stackable: input.stackable,
        maxStackLayers: maxLayers,
      });
    }
  }

  if (
    cL == null ||
    cW == null ||
    cH == null ||
    rows.length === 0 ||
    (payloadRaw !== '' && payloadKg == null) ||
    Object.keys(errors).length > 0
  ) {
    return { errors, result: null };
  }

  return {
    errors,
    result: generateContainerLoadingResult({
      containerPreset: input.containerPreset as ContainerPreset,
      containerLength: cL,
      containerWidth: cW,
      containerHeight: cH,
      containerLengthUnit: input.containerLengthUnit,
      payloadKg,
      packages: rows,
    }),
  };
}
