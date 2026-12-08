import { buildShapeResult } from './calculation';
import {
  createBlankFields,
  createDefaultFields,
  type ShapeFieldErrors,
  type ShapeFields,
  type ShapeId,
  type ShapeResult,
} from './types';
import { normalizeLengthToMeters } from './units';

function isFilled(raw: string): boolean {
  return raw.trim() !== '';
}

function parsePositive(
  raw: string,
  msg: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) return { ok: false, error: msg };
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || !(n > 0)) return { ok: false, error: msg };
  return { ok: true, value: n };
}

function parseQuantity(
  raw: string,
): { ok: true; value: number } | { ok: false; error: string } {
  if (!isFilled(raw)) {
    return { ok: false, error: 'Please enter a valid quantity.' };
  }
  const n = Number(raw.trim());
  if (!Number.isInteger(n) || !(n > 0)) {
    return { ok: false, error: 'Please enter a valid quantity.' };
  }
  return { ok: true, value: n };
}

export function evaluateShape(
  shape: ShapeId,
  fields: ShapeFields,
): {
  errors: ShapeFieldErrors;
  result: ShapeResult | null;
} {
  const errors: ShapeFieldErrors = {};
  const u = fields.lengthUnit;
  const need = (key: keyof ShapeFields, msg: string) => {
    const p = parsePositive(String(fields[key]), msg);
    if (!p.ok) errors[key] = p.error;
    return p;
  };

  const qty = parseQuantity(fields.quantity);
  if (!qty.ok) errors.quantity = qty.error;

  if (isFilled(fields.price)) {
    const price = Number(fields.price.trim());
    if (!Number.isFinite(price) || price < 0) {
      errors.price = 'Please enter a valid price.';
    }
  }

  switch (shape) {
    case 'rectangle':
      need('length', 'Please enter a valid length.');
      need('width', 'Please enter a valid width.');
      break;
    case 'rectangleBorder': {
      need('length', 'Please enter a valid length.');
      need('width', 'Please enter a valid width.');
      need('border', 'Please enter a valid border width.');
      if (!errors.length && !errors.width && !errors.border) {
        const L = normalizeLengthToMeters(Number(fields.length), u);
        const W = normalizeLengthToMeters(Number(fields.width), u);
        const B = normalizeLengthToMeters(Number(fields.border), u);
        if (!(L > 2 * B) || !(W > 2 * B)) {
          errors.border =
            'Border width is too large for the outer dimensions.';
        }
      }
      break;
    }
    case 'circle':
      need('diameter', 'Please enter a valid diameter.');
      break;
    case 'ring': {
      need('outerDiameter', 'Please enter a valid outer diameter.');
      need('border', 'Please enter a valid border width.');
      if (!errors.outerDiameter && !errors.border) {
        const R =
          normalizeLengthToMeters(Number(fields.outerDiameter), u) / 2;
        const B = normalizeLengthToMeters(Number(fields.border), u);
        if (!(B > 0) || !(B < R)) {
          errors.border =
            'Border width must be greater than 0 and less than the outer radius.';
        }
      }
      break;
    }
    case 'triangleEdges': {
      need('edgeA', 'Please enter a valid edge length.');
      need('edgeB', 'Please enter a valid edge length.');
      need('edgeC', 'Please enter a valid edge length.');
      if (!errors.edgeA && !errors.edgeB && !errors.edgeC) {
        const a = normalizeLengthToMeters(Number(fields.edgeA), u);
        const b = normalizeLengthToMeters(Number(fields.edgeB), u);
        const c = normalizeLengthToMeters(Number(fields.edgeC), u);
        if (!(a + b > c) || !(a + c > b) || !(b + c > a)) {
          errors.form = 'Edges do not satisfy the triangle inequality.';
        }
      }
      break;
    }
    case 'triangleBase':
      need('base', 'Please enter a valid base.');
      need('height', 'Please enter a valid height.');
      break;
    case 'trapezoid':
      need('base1', 'Please enter a valid base.');
      need('base2', 'Please enter a valid base.');
      need('height', 'Please enter a valid height.');
      break;
    case 'sector': {
      need('radius', 'Please enter a valid radius.');
      const ang = parsePositive(fields.angle, 'Please enter a valid angle.');
      if (!ang.ok) errors.angle = ang.error;
      else if (fields.angleUnit === 'deg' && ang.value > 360) {
        errors.angle = 'Angle must not exceed 360 degrees.';
      } else if (
        fields.angleUnit === 'rad' &&
        ang.value > 2 * Math.PI + 1e-12
      ) {
        errors.angle = 'Angle must not exceed 2π radians.';
      }
      break;
    }
    case 'parallelogram':
      need('base', 'Please enter a valid base.');
      need('height', 'Please enter a valid height.');
      break;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors: {}, result: buildShapeResult(shape, fields) };
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to calculate area.';
    return { errors: { form: message }, result: null };
  }
}

export function resetShape(shape: ShapeId): ShapeFields {
  return createDefaultFields(shape);
}

export function clearShape(shape: ShapeId): ShapeFields {
  return createBlankFields(shape);
}
