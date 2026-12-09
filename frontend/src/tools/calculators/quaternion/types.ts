/**
 * Quaternion Calculator — q = a + bi + cj + dk operations.
 */

export type QuaternionOperation =
  | 'add'
  | 'subtract'
  | 'multiply'
  | 'divide'
  | 'conjugate'
  | 'magnitude'
  | 'normalize'
  | 'inverse'
  | 'dot'
  | 'to-axis-angle'
  | 'from-axis-angle'
  | 'rotate';

export const BINARY_OPS: readonly QuaternionOperation[] = [
  'add',
  'subtract',
  'multiply',
  'divide',
  'dot',
] as const;

export const UNARY_OPS: readonly QuaternionOperation[] = [
  'conjugate',
  'magnitude',
  'normalize',
  'inverse',
  'to-axis-angle',
] as const;

export const SPECIAL_OPS: readonly QuaternionOperation[] = [
  'from-axis-angle',
  'rotate',
] as const;

export const OPERATION_LABELS: Record<QuaternionOperation, string> = {
  add: 'Addition',
  subtract: 'Subtraction',
  multiply: 'Multiplication',
  divide: 'Division (q₁ q₂⁻¹)',
  conjugate: 'Conjugate',
  magnitude: 'Magnitude (Norm)',
  normalize: 'Normalization',
  inverse: 'Inverse',
  dot: 'Dot product',
  'to-axis-angle': 'Quaternion → axis-angle',
  'from-axis-angle': 'Axis-angle → quaternion',
  rotate: 'Rotate a 3D vector',
};

export function needsSecondQuaternion(op: QuaternionOperation): boolean {
  return (BINARY_OPS as readonly string[]).includes(op);
}

export function needsAxisAngleInputs(op: QuaternionOperation): boolean {
  return op === 'from-axis-angle';
}

export function needsVectorInputs(op: QuaternionOperation): boolean {
  return op === 'rotate';
}

export type AngleUnit = 'degrees' | 'radians';

export const MODEL_NOTE =
  'Enter q₁ = a+bi+cj+dk (and q₂ when needed). Multiplication is noncommutative. Division uses the right quotient q₁ q₂⁻¹.';

export const DISCLAIMER =
  'Educational quaternion helper for arithmetic and 3D rotations. Floating-point snap is used; unit quaternions q and −q represent the same rotation.';

export interface Quaternion {
  a: number;
  b: number;
  c: number;
  d: number;
}

export interface QuaternionInput {
  operation: QuaternionOperation;
  a: string;
  b: string;
  c: string;
  d: string;
  e: string;
  f: string;
  g: string;
  h: string;
  // axis-angle
  angle: string;
  ax: string;
  ay: string;
  az: string;
  angleUnit: AngleUnit;
  // vector
  vx: string;
  vy: string;
  vz: string;
  precision: number;
}

export interface QuaternionResult {
  operation: QuaternionOperation;
  operationLabel: string;
  primaryResult: string;
  resultKind: 'quaternion' | 'scalar' | 'axis-angle' | 'vector';
  quaternion: Quaternion | null;
  scalar: number | null;
  axis: readonly [number, number, number] | null;
  angleRad: number | null;
  angleDeg: number | null;
  vector: readonly [number, number, number] | null;
  magnitude: number | null;
  magnitudeSq: number | null;
  conjugateFormatted: string | null;
  inverseFormatted: string | null;
  normalizedFormatted: string | null;
  q1Formatted: string;
  q2Formatted: string | null;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
  // viz helpers
  vizVector: readonly [number, number, number] | null;
  vizRotated: readonly [number, number, number] | null;
  vizAxis: readonly [number, number, number] | null;
}

export type QqFieldErrors = {
  form?: string;
  a?: string;
  b?: string;
  c?: string;
  d?: string;
  e?: string;
  f?: string;
  g?: string;
  h?: string;
  angle?: string;
  ax?: string;
  ay?: string;
  az?: string;
  vx?: string;
  vy?: string;
  vz?: string;
};

export function createDefaultInput(): QuaternionInput {
  return {
    operation: 'multiply',
    a: '1',
    b: '0',
    c: '0',
    d: '0',
    e: '0',
    f: '1',
    g: '0',
    h: '0',
    angle: '90',
    ax: '0',
    ay: '0',
    az: '1',
    angleUnit: 'degrees',
    vx: '1',
    vy: '0',
    vz: '0',
    precision: 4,
  };
}

export function createBlankInput(): QuaternionInput {
  return {
    ...createDefaultInput(),
    a: '',
    b: '',
    c: '',
    d: '',
    e: '',
    f: '',
    g: '',
    h: '',
    angle: '',
    ax: '',
    ay: '',
    az: '',
    vx: '',
    vy: '',
    vz: '',
  };
}
