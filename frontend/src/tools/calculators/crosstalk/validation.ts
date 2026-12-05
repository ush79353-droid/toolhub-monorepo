import { generateCrosstalkResult } from './calculation';
import type {
  CrosstalkInput,
  CrosstalkResult,
  XtFieldErrors,
} from './types';

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Please enter ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  if (!(n > 0)) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

/** Source voltage may be any finite number (including 0); reject NaN/∞ only. */
function parseVoltage(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: 'Please enter source voltage.' };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: 'Please enter a valid numeric source voltage.' };
  }
  return { value: n };
}

export function evaluateCrosstalk(input: CrosstalkInput): {
  errors: XtFieldErrors;
  result: CrosstalkResult | null;
} {
  const errors: XtFieldErrors = {};

  const empty =
    !input.riseTimeNs.trim() &&
    !input.sourceVoltageV.trim() &&
    !input.parallelLengthCm.trim() &&
    !input.substrateHeightUm.trim() &&
    !input.traceSpacingUm.trim() &&
    !input.dielectricEr.trim();
  if (empty) return { errors, result: null };

  const tr = parsePositive(input.riseTimeNs, 'source rise time');
  if (tr.value == null) errors.riseTimeNs = tr.error;

  const vs = parseVoltage(input.sourceVoltageV);
  if (vs.value == null) errors.sourceVoltageV = vs.error;

  const L = parsePositive(input.parallelLengthCm, 'parallel route length');
  if (L.value == null) errors.parallelLengthCm = L.error;

  const h = parsePositive(input.substrateHeightUm, 'substrate height');
  if (h.value == null) errors.substrateHeightUm = h.error;

  const s = parsePositive(input.traceSpacingUm, 'trace spacing');
  if (s.value == null) errors.traceSpacingUm = s.error;

  const er = parsePositive(input.dielectricEr, 'substrate dielectric');
  if (er.value == null) errors.dielectricEr = er.error;

  if (
    errors.riseTimeNs ||
    errors.sourceVoltageV ||
    errors.parallelLengthCm ||
    errors.substrateHeightUm ||
    errors.traceSpacingUm ||
    errors.dielectricEr
  ) {
    return { errors, result: null };
  }

  const result = generateCrosstalkResult({
    conductorType: input.conductorType,
    riseTimeNs: tr.value!,
    sourceVoltageV: vs.value!,
    parallelLengthCm: L.value!,
    substrateHeightUm: h.value!,
    traceSpacingUm: s.value!,
    dielectricEr: er.value!,
  });

  if (
    !Number.isFinite(result.couplingCoefficient) ||
    !Number.isFinite(result.coupledVoltageV)
  ) {
    errors.form = 'Unable to calculate with the given inputs.';
    return { errors, result: null };
  }

  return { errors, result };
}
