import { buildQuaternionResult, parseNumber } from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  needsAxisAngleInputs,
  needsSecondQuaternion,
  needsVectorInputs,
  type QqFieldErrors,
  type QuaternionInput,
  type QuaternionResult,
} from './types';

function parseField(
  raw: string,
  label: string,
  required: boolean,
): { value: number | null; error?: string } {
  if (!raw.trim()) {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: 0 };
  }
  const n = parseNumber(raw);
  if (n == null) return { value: null, error: `Enter a valid number for ${label}.` };
  return { value: n };
}

export function evaluateQuaternion(input: QuaternionInput): {
  errors: QqFieldErrors;
  result: QuaternionResult | null;
  incomplete: boolean;
} {
  const errors: QqFieldErrors = {};
  const op = input.operation;
  const precision = Math.min(12, Math.max(0, Math.round(input.precision) || 4));

  const needQ2 = needsSecondQuaternion(op);
  const needAA = needsAxisAngleInputs(op);
  const needV = needsVectorInputs(op);

  // For from-axis-angle, q1 fields not required
  const needQ1 = !needAA;

  if (needQ1) {
    const a = parseField(input.a, 'a', true);
    const b = parseField(input.b, 'b', true);
    const c = parseField(input.c, 'c', true);
    const d = parseField(input.d, 'd', true);
    if (a.error) errors.a = a.error;
    if (b.error) errors.b = b.error;
    if (c.error) errors.c = c.error;
    if (d.error) errors.d = d.error;

    // incomplete if all blank
    if (
      !input.a.trim() &&
      !input.b.trim() &&
      !input.c.trim() &&
      !input.d.trim()
    ) {
      return { errors: {}, result: null, incomplete: true };
    }

    if (errors.a || errors.b || errors.c || errors.d) {
      return { errors, result: null, incomplete: true };
    }

    let e = 0;
    let f = 0;
    let g = 0;
    let h = 0;
    if (needQ2) {
      const ep = parseField(input.e, 'e', true);
      const fp = parseField(input.f, 'f', true);
      const gp = parseField(input.g, 'g', true);
      const hp = parseField(input.h, 'h', true);
      if (ep.error) errors.e = ep.error;
      if (fp.error) errors.f = fp.error;
      if (gp.error) errors.g = gp.error;
      if (hp.error) errors.h = hp.error;
      if (errors.e || errors.f || errors.g || errors.h) {
        return { errors, result: null, incomplete: true };
      }
      e = ep.value!;
      f = fp.value!;
      g = gp.value!;
      h = hp.value!;
    }

    let vx = 0;
    let vy = 0;
    let vz = 0;
    if (needV) {
      const xp = parseField(input.vx, 'vx', true);
      const yp = parseField(input.vy, 'vy', true);
      const zp = parseField(input.vz, 'vz', true);
      if (xp.error) errors.vx = xp.error;
      if (yp.error) errors.vy = yp.error;
      if (zp.error) errors.vz = zp.error;
      if (errors.vx || errors.vy || errors.vz) {
        return { errors, result: null, incomplete: true };
      }
      vx = xp.value!;
      vy = yp.value!;
      vz = zp.value!;
    }

    const built = buildQuaternionResult({
      operation: op,
      q1: { a: a.value!, b: b.value!, c: c.value!, d: d.value! },
      q2: { a: e, b: f, c: g, d: h },
      angle: 0,
      angleUnit: input.angleUnit,
      ax: 0,
      ay: 0,
      az: 0,
      vx,
      vy,
      vz,
      precision,
    });

    if ('error' in built) {
      return { errors: { form: built.error }, result: null, incomplete: false };
    }
    return { errors: {}, result: built, incomplete: false };
  }

  // from-axis-angle
  const ang = parseField(input.angle, 'angle', true);
  const ax = parseField(input.ax, 'axis x', true);
  const ay = parseField(input.ay, 'axis y', true);
  const az = parseField(input.az, 'axis z', true);
  if (
    !input.angle.trim() &&
    !input.ax.trim() &&
    !input.ay.trim() &&
    !input.az.trim()
  ) {
    return { errors: {}, result: null, incomplete: true };
  }
  if (ang.error) errors.angle = ang.error;
  if (ax.error) errors.ax = ax.error;
  if (ay.error) errors.ay = ay.error;
  if (az.error) errors.az = az.error;
  if (errors.angle || errors.ax || errors.ay || errors.az) {
    return { errors, result: null, incomplete: true };
  }

  const built = buildQuaternionResult({
    operation: op,
    q1: { a: 1, b: 0, c: 0, d: 0 },
    q2: { a: 0, b: 0, c: 0, d: 0 },
    angle: ang.value!,
    angleUnit: input.angleUnit,
    ax: ax.value!,
    ay: ay.value!,
    az: az.value!,
    vx: 0,
    vy: 0,
    vz: 0,
    precision,
  });

  if ('error' in built) {
    return { errors: { form: built.error }, result: null, incomplete: false };
  }
  return { errors: {}, result: built, incomplete: false };
}

export function resetQuaternionCalculator(): QuaternionInput {
  return createDefaultInput();
}

export function clearQuaternionCalculator(): QuaternionInput {
  return createBlankInput();
}
