import { generateCableImpedanceResult } from './calculation';
import type {
  CableImpedanceInput,
  CableImpedanceResult,
  CiFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Please enter a valid ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter valid numeric values.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

export function evaluateCableImpedance(input: CableImpedanceInput): {
  errors: CiFieldErrors;
  result: CableImpedanceResult | null;
} {
  const errors: CiFieldErrors = {};

  const d = parsePositive(
    input.conductorDiameter,
    input.cableType === 'coaxial'
      ? 'conductor diameter'
      : 'conductor diameter'
  );
  if (d.value == null) errors.conductorDiameter = d.error;

  const er = parsePositive(
    input.relativePermittivity,
    'dielectric permittivity'
  );
  if (er.value == null) {
    errors.relativePermittivity =
      er.error ?? 'Dielectric permittivity must be greater than zero.';
  }

  let shield = 0;
  let spacing = 0;

  if (input.cableType === 'coaxial') {
    const D = parsePositive(
      input.shieldInnerDiameter,
      'outer shield diameter'
    );
    if (D.value == null) {
      errors.shieldInnerDiameter = D.error;
    } else if (d.value != null && !(D.value > d.value)) {
      errors.shieldInnerDiameter =
        'Outer shield diameter must be greater than inner conductor diameter.';
    } else {
      shield = D.value;
    }
  } else {
    const s = parsePositive(input.centerSpacing, 'conductor spacing');
    if (s.value == null) {
      errors.centerSpacing = s.error;
    } else if (d.value != null && !(s.value > d.value)) {
      errors.centerSpacing =
        'Conductor spacing must be greater than conductor diameter.';
    } else {
      spacing = s.value;
    }
  }

  let lengthM: number | null = null;
  if (input.cableLength.trim() !== '') {
    const L = parsePositive(input.cableLength, 'cable length');
    if (L.value == null) {
      errors.cableLength = L.error;
    } else {
      lengthM = L.value;
    }
  }

  if (
    errors.conductorDiameter ||
    errors.relativePermittivity ||
    errors.shieldInnerDiameter ||
    errors.centerSpacing ||
    errors.cableLength
  ) {
    return { errors, result: null };
  }

  const result = generateCableImpedanceResult({
    cableType: input.cableType,
    conductorDiameterMm: d.value!,
    shieldInnerDiameterMm: shield,
    centerSpacingMm: spacing,
    er: er.value!,
    cableLengthM: lengthM,
  });

  if (
    !Number.isFinite(result.impedanceOhm) ||
    !Number.isFinite(result.capacitancePfPerM)
  ) {
    errors.form = 'Unable to calculate with the given geometry.';
    return { errors, result: null };
  }

  return { errors, result };
}
