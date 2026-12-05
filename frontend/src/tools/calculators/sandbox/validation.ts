import {
  areaToIn2,
  generateSandboxResult,
  inchesToLength,
  lengthToInches,
} from './calculation';
import {
  getRecommendedDepthInches,
  type LengthUnit,
  type SandboxFieldErrors,
  type SandboxInput,
  type SandboxResult,
} from './types';

const MAX = 1e7;

function parsePositive(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

function requirePositive(
  raw: string,
  blankMsg: string,
  zeroMsg: string
): { value: number | null; error?: string } {
  const p = parsePositive(raw);
  if (p.blank) return { value: null, error: blankMsg };
  if (p.invalid || p.value == null) {
    return { value: null, error: 'Please enter a valid number.' };
  }
  if (!(p.value > 0)) return { value: null, error: zeroMsg };
  if (p.value > MAX) return { value: null, error: 'Value is too large.' };
  return { value: p.value };
}

export function depthForAgeBand(
  ageBand: SandboxInput['ageBand'],
  depthUnit: LengthUnit,
  currentDepth: string,
  custom: boolean
): string {
  if (custom || ageBand === 'custom') return currentDepth;
  const inches = getRecommendedDepthInches(ageBand);
  if (inches == null) return currentDepth;
  return String(
    Math.round(inchesToLength(inches, depthUnit) * 10000) / 10000
  );
}

export function evaluateSandbox(input: SandboxInput): {
  errors: SandboxFieldErrors;
  result: SandboxResult | null;
} {
  const errors: SandboxFieldErrors = {};

  const depth = requirePositive(
    input.depth,
    'Please enter the side depth.',
    'Depth must be greater than zero.'
  );
  if (depth.error) errors.depth = depth.error;

  let radiusIn = 0;
  let lengthIn = 0;
  let widthIn = 0;
  let sideIn = 0;
  let areaIn2 = 0;

  if (input.shape === 'round') {
    const r = requirePositive(
      input.radius,
      'Please enter the radius.',
      'Radius must be greater than zero.'
    );
    if (r.error) errors.radius = r.error;
    else radiusIn = lengthToInches(r.value!, input.dimUnit);
  } else if (input.shape === 'rect') {
    const L = requirePositive(
      input.length,
      'Please enter the length.',
      'Length must be greater than zero.'
    );
    const W = requirePositive(
      input.width,
      'Please enter the width.',
      'Width must be greater than zero.'
    );
    if (L.error) errors.length = L.error;
    if (W.error) errors.width = W.error;
    if (L.value != null) lengthIn = lengthToInches(L.value, input.dimUnit);
    if (W.value != null) widthIn = lengthToInches(W.value, input.dimUnit);
  } else if (input.shape === 'pentagon' || input.shape === 'hexagon') {
    const s = requirePositive(
      input.side,
      'Please enter the side length.',
      'Side length must be greater than zero.'
    );
    if (s.error) errors.side = s.error;
    else sideIn = lengthToInches(s.value!, input.dimUnit);
  } else {
    const a = requirePositive(
      input.area,
      'Please enter the base area.',
      'Base area must be greater than zero.'
    );
    if (a.error) errors.area = a.error;
    else areaIn2 = areaToIn2(a.value!, input.areaUnit);
  }

  const density = requirePositive(
    input.densityLbPerIn3,
    'Please enter sand density.',
    'Density must be greater than zero.'
  );
  if (density.error) errors.densityLbPerIn3 = density.error;

  const bag = requirePositive(
    input.bagWeightLb,
    'Please enter bag weight.',
    'Bag weight must be greater than zero.'
  );
  if (bag.error) errors.bagWeightLb = bag.error;

  if (Object.keys(errors).length > 0 || depth.value == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: generateSandboxResult({
        shape: input.shape,
        ageBand: input.ageBand,
        depthInches: lengthToInches(depth.value, input.depthUnit),
        depthUnit: input.depthUnit,
        radiusIn,
        lengthIn,
        widthIn,
        sideIn,
        areaIn2,
        densityLbPerIn3: density.value!,
        bagWeightLb: bag.value!,
        volumeUnit: input.volumeUnit,
        weightUnit: input.weightUnit,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate sandbox sand requirements.' },
      result: null,
    };
  }
}
