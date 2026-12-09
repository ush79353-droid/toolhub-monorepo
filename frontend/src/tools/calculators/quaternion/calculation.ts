/**
 * Quaternion arithmetic & rotations — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  OPERATION_LABELS,
  type AngleUnit,
  type Quaternion,
  type QuaternionOperation,
  type QuaternionResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, OPERATION_LABELS };

const SNAP = 1e12;
const EPS = 1e-12;

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function snap(n: number): number {
  if (!Number.isFinite(n)) return n;
  const v = Math.round(n * SNAP) / SNAP;
  return Object.is(v, -0) ? 0 : v;
}

export function formatNum(n: number, precision = 4): string {
  const v = snap(n);
  if (Object.is(v, -0) || Math.abs(v) < EPS) return '0';
  const neg = v < 0;
  const abs = Math.abs(v);
  let body: string;
  if (Number.isInteger(abs) || Math.abs(abs - Math.round(abs)) < 1e-10) {
    body = String(Math.round(abs));
  } else {
    body = abs.toFixed(precision).replace(/\.?0+$/, '') || '0';
  }
  return neg ? `−${body}` : body;
}

function term(coeff: number, unit: string, first: boolean, precision: number): string {
  if (Math.abs(coeff) < EPS) return '';
  const abs = Math.abs(coeff);
  let mid: string;
  if (!unit) mid = formatNum(abs, precision);
  else if (Math.abs(abs - 1) < EPS) mid = unit;
  else mid = `${formatNum(abs, precision)}${unit}`;
  if (first) return coeff < 0 ? `−${mid}` : mid;
  return coeff < 0 ? ` − ${mid}` : ` + ${mid}`;
}

export function formatQuaternion(q: Quaternion, precision = 4): string {
  const t0 = term(q.a, '', true, precision);
  const t1 = term(q.b, 'i', !t0, precision);
  const t2 = term(q.c, 'j', !(t0 || t1), precision);
  const t3 = term(q.d, 'k', !(t0 || t1 || t2), precision);
  return `${t0}${t1}${t2}${t3}` || '0';
}

export function isZero(q: Quaternion): boolean {
  return (
    Math.abs(q.a) < EPS &&
    Math.abs(q.b) < EPS &&
    Math.abs(q.c) < EPS &&
    Math.abs(q.d) < EPS
  );
}

export function addQuaternions(q1: Quaternion, q2: Quaternion): Quaternion {
  return {
    a: snap(q1.a + q2.a),
    b: snap(q1.b + q2.b),
    c: snap(q1.c + q2.c),
    d: snap(q1.d + q2.d),
  };
}

export function subtractQuaternions(q1: Quaternion, q2: Quaternion): Quaternion {
  return {
    a: snap(q1.a - q2.a),
    b: snap(q1.b - q2.b),
    c: snap(q1.c - q2.c),
    d: snap(q1.d - q2.d),
  };
}

export function multiplyQuaternions(q1: Quaternion, q2: Quaternion): Quaternion {
  const { a, b, c, d } = q1;
  const { a: e, b: f, c: g, d: h } = q2;
  return {
    a: snap(a * e - b * f - c * g - d * h),
    b: snap(a * f + b * e + c * h - d * g),
    c: snap(a * g - b * h + c * e + d * f),
    d: snap(a * h + b * g - c * f + d * e),
  };
}

export function conjugateQuaternion(q: Quaternion): Quaternion {
  return { a: q.a, b: snap(-q.b), c: snap(-q.c), d: snap(-q.d) };
}

export function magnitudeSq(q: Quaternion): number {
  return snap(q.a * q.a + q.b * q.b + q.c * q.c + q.d * q.d);
}

export function magnitude(q: Quaternion): number {
  return snap(Math.sqrt(magnitudeSq(q)));
}

export function normalizeQuaternion(q: Quaternion): Quaternion | null {
  const n = magnitude(q);
  if (n < EPS) return null;
  return {
    a: snap(q.a / n),
    b: snap(q.b / n),
    c: snap(q.c / n),
    d: snap(q.d / n),
  };
}

export function inverseQuaternion(q: Quaternion): Quaternion | null {
  const n2 = magnitudeSq(q);
  if (n2 < EPS) return null;
  const conj = conjugateQuaternion(q);
  return {
    a: snap(conj.a / n2),
    b: snap(conj.b / n2),
    c: snap(conj.c / n2),
    d: snap(conj.d / n2),
  };
}

export function divideQuaternions(
  q1: Quaternion,
  q2: Quaternion,
): Quaternion | null {
  const inv = inverseQuaternion(q2);
  if (!inv) return null;
  return multiplyQuaternions(q1, inv);
}

export function quaternionDotProduct(q1: Quaternion, q2: Quaternion): number {
  return snap(q1.a * q2.a + q1.b * q2.b + q1.c * q2.c + q1.d * q2.d);
}

export function toRadians(angle: number, unit: AngleUnit): number {
  return unit === 'degrees' ? (angle * Math.PI) / 180 : angle;
}

export function toDegrees(rad: number): number {
  return snap((rad * 180) / Math.PI);
}

export function axisAngleToQuaternion(
  angle: number,
  unit: AngleUnit,
  ax: number,
  ay: number,
  az: number,
): Quaternion | null {
  const len = Math.sqrt(ax * ax + ay * ay + az * az);
  const theta = toRadians(angle, unit);
  if (len < EPS) {
    if (Math.abs(theta) < EPS) return { a: 1, b: 0, c: 0, d: 0 };
    return null;
  }
  const u = ax / len;
  const v = ay / len;
  const w = az / len;
  const half = theta / 2;
  const s = Math.sin(half);
  return {
    a: snap(Math.cos(half)),
    b: snap(u * s),
    c: snap(v * s),
    d: snap(w * s),
  };
}

export function quaternionToAxisAngle(
  q: Quaternion,
): {
  angleRad: number;
  axis: [number, number, number];
  identity: boolean;
} | null {
  const n = normalizeQuaternion(q);
  if (!n) return null;
  let a = n.a;
  if (a > 1) a = 1;
  if (a < -1) a = -1;
  const angleRad = snap(2 * Math.acos(a));
  const s = Math.sqrt(Math.max(0, 1 - a * a));
  if (s < 1e-8 || Math.abs(angleRad) < EPS) {
    return { angleRad: 0, axis: [0, 0, 1], identity: true };
  }
  return {
    angleRad,
    axis: [snap(n.b / s), snap(n.c / s), snap(n.d / s)],
    identity: false,
  };
}

export function rotateVectorByQuaternion(
  q: Quaternion,
  vx: number,
  vy: number,
  vz: number,
): [number, number, number] | null {
  const n = normalizeQuaternion(q);
  if (!n) return null;
  const v: Quaternion = { a: 0, b: vx, c: vy, d: vz };
  const inv = inverseQuaternion(n)!;
  const r = multiplyQuaternions(multiplyQuaternions(n, v), inv);
  return [r.b, r.c, r.d];
}

export function buildQuaternionResult(args: {
  operation: QuaternionOperation;
  q1: Quaternion;
  q2: Quaternion;
  angle: number;
  angleUnit: AngleUnit;
  ax: number;
  ay: number;
  az: number;
  vx: number;
  vy: number;
  vz: number;
  precision: number;
}): QuaternionResult | { error: string } {
  const {
    operation,
    q1,
    q2,
    angle,
    angleUnit,
    ax,
    ay,
    az,
    vx,
    vy,
    vz,
    precision: p,
  } = args;
  const label = OPERATION_LABELS[operation];
  const q1Formatted = formatQuaternion(q1, p);
  const q2Formatted = formatQuaternion(q2, p);

  const base = {
    operation,
    operationLabel: label,
    q1Formatted,
    q2Formatted: null as string | null,
    magnitude: null as number | null,
    magnitudeSq: null as number | null,
    conjugateFormatted: null as string | null,
    inverseFormatted: null as string | null,
    normalizedFormatted: null as string | null,
    quaternion: null as Quaternion | null,
    scalar: null as number | null,
    axis: null as readonly [number, number, number] | null,
    angleRad: null as number | null,
    angleDeg: null as number | null,
    vector: null as readonly [number, number, number] | null,
    vizVector: null as readonly [number, number, number] | null,
    vizRotated: null as readonly [number, number, number] | null,
    vizAxis: null as readonly [number, number, number] | null,
  };

  if (operation === 'add') {
    const r = addQuaternions(q1, q2);
    return {
      ...base,
      q2Formatted,
      resultKind: 'quaternion',
      quaternion: r,
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q₁ = ${q1Formatted}`,
        `Step 2 — q₂ = ${q2Formatted}`,
        `Step 3 — Real: ${formatNum(q1.a, p)} + ${formatNum(q2.a, p)} = ${formatNum(r.a, p)}`,
        `Step 4 — i: ${formatNum(q1.b, p)} + ${formatNum(q2.b, p)} = ${formatNum(r.b, p)}`,
        `Step 5 — j: ${formatNum(q1.c, p)} + ${formatNum(q2.c, p)} = ${formatNum(r.c, p)}`,
        `Step 6 — k: ${formatNum(q1.d, p)} + ${formatNum(q2.d, p)} = ${formatNum(r.d, p)}`,
        `Step 7 — Result: ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q₁ + q₂ = ${formatQuaternion(r, p)}`],
      explanation: `${q1Formatted} + ${q2Formatted} = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'subtract') {
    const r = subtractQuaternions(q1, q2);
    return {
      ...base,
      q2Formatted,
      resultKind: 'quaternion',
      quaternion: r,
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q₁ = ${q1Formatted}`,
        `Step 2 — q₂ = ${q2Formatted}`,
        `Step 3 — Components: (a−e), (b−f), (c−g), (d−h)`,
        `Step 4 — Result: ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q₁ − q₂ = ${formatQuaternion(r, p)}`],
      explanation: `${q1Formatted} − ${q2Formatted} = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'multiply') {
    const r = multiplyQuaternions(q1, q2);
    return {
      ...base,
      q2Formatted,
      resultKind: 'quaternion',
      quaternion: r,
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q₁ = ${q1Formatted}`,
        `Step 2 — q₂ = ${q2Formatted}`,
        'Step 3 — Multiplication is noncommutative: q₁q₂ ≠ q₂q₁ in general',
        `Step 4 — Real = ae − bf − cg − dh = ${formatNum(r.a, p)}`,
        `Step 5 — i = af + be + ch − dg = ${formatNum(r.b, p)}`,
        `Step 6 — j = ag − bh + ce + df = ${formatNum(r.c, p)}`,
        `Step 7 — k = ah + bg − cf + de = ${formatNum(r.d, p)}`,
        `Step 8 — q₁q₂ = ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q₁ q₂ = ${formatQuaternion(r, p)}`],
      explanation: `(${q1Formatted})(${q2Formatted}) = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'divide') {
    if (isZero(q2)) {
      return { error: 'Division by the zero quaternion is undefined.' };
    }
    const r = divideQuaternions(q1, q2)!;
    return {
      ...base,
      q2Formatted,
      resultKind: 'quaternion',
      quaternion: r,
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — Right division: q₁/q₂ = q₁ q₂⁻¹`,
        `Step 2 — q₂⁻¹ = conjugate(q₂)/|q₂|²`,
        `Step 3 — Result: ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q₁ q₂⁻¹ = ${formatQuaternion(r, p)}`],
      explanation: `${q1Formatted} / ${q2Formatted} = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'conjugate') {
    const r = conjugateQuaternion(q1);
    return {
      ...base,
      resultKind: 'quaternion',
      quaternion: r,
      conjugateFormatted: formatQuaternion(r, p),
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q = ${q1Formatted}`,
        'Step 2 — Conjugate: reverse signs of i, j, k',
        `Step 3 — q̄ = ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q̄ = ${formatQuaternion(r, p)}`],
      explanation: `conjugate(${q1Formatted}) = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'magnitude') {
    const n2 = magnitudeSq(q1);
    const n = magnitude(q1);
    return {
      ...base,
      resultKind: 'scalar',
      scalar: n,
      magnitude: n,
      magnitudeSq: n2,
      primaryResult: `|q| = ${formatNum(n, p)}`,
      steps: [
        `Step 1 — q = ${q1Formatted}`,
        `Step 2 — |q|² = a²+b²+c²+d² = ${formatNum(n2, p)}`,
        `Step 3 — |q| = √(|q|²) = ${formatNum(n, p)}`,
      ],
      secondaryLines: [
        `|q| = ${formatNum(n, p)}`,
        `|q|² = ${formatNum(n2, p)}`,
      ],
      explanation: `|${q1Formatted}| = ${formatNum(n, p)}`,
      vizVector: [q1.b, q1.c, q1.d],
    };
  }

  if (operation === 'normalize') {
    const r = normalizeQuaternion(q1);
    if (!r) return { error: 'Cannot normalize the zero quaternion.' };
    const n = magnitude(r);
    return {
      ...base,
      resultKind: 'quaternion',
      quaternion: r,
      normalizedFormatted: formatQuaternion(r, p),
      magnitude: n,
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q = ${q1Formatted}`,
        `Step 2 — |q| = ${formatNum(magnitude(q1), p)}`,
        `Step 3 — q_unit = q/|q| = ${formatQuaternion(r, p)}`,
        `Step 4 — Verify |q_unit| ≈ ${formatNum(n, p)}`,
      ],
      secondaryLines: [`unit = ${formatQuaternion(r, p)}`],
      explanation: `normalize(${q1Formatted}) = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'inverse') {
    const r = inverseQuaternion(q1);
    if (!r) return { error: 'The zero quaternion has no multiplicative inverse.' };
    return {
      ...base,
      resultKind: 'quaternion',
      quaternion: r,
      inverseFormatted: formatQuaternion(r, p),
      primaryResult: formatQuaternion(r, p),
      steps: [
        `Step 1 — q = ${q1Formatted}`,
        `Step 2 — q⁻¹ = q̄ / |q|²`,
        `Step 3 — Result: ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q⁻¹ = ${formatQuaternion(r, p)}`],
      explanation: `inverse(${q1Formatted}) = ${formatQuaternion(r, p)}`,
      vizVector: [r.b, r.c, r.d],
    };
  }

  if (operation === 'dot') {
    const s = quaternionDotProduct(q1, q2);
    return {
      ...base,
      q2Formatted,
      resultKind: 'scalar',
      scalar: s,
      primaryResult: formatNum(s, p),
      steps: [
        `Step 1 — q₁ · q₂ = ae + bf + cg + dh`,
        `Step 2 — Dot product = ${formatNum(s, p)}`,
      ],
      secondaryLines: [`q₁ · q₂ = ${formatNum(s, p)}`],
      explanation: `(${q1Formatted}) · (${q2Formatted}) = ${formatNum(s, p)}`,
      vizVector: [q1.b, q1.c, q1.d],
    };
  }

  if (operation === 'to-axis-angle') {
    const aa = quaternionToAxisAngle(q1);
    if (!aa) return { error: 'Cannot convert the zero quaternion to axis-angle.' };
    const deg = toDegrees(aa.angleRad);
    return {
      ...base,
      resultKind: 'axis-angle',
      angleRad: aa.angleRad,
      angleDeg: deg,
      axis: aa.axis,
      primaryResult: aa.identity
        ? 'Identity rotation (axis undefined; shown as (0,0,1))'
        : `θ = ${formatNum(deg, p)}°, axis = (${formatNum(aa.axis[0], p)}, ${formatNum(aa.axis[1], p)}, ${formatNum(aa.axis[2], p)})`,
      steps: [
        `Step 1 — Normalize q = ${q1Formatted}`,
        `Step 2 — θ = 2 arccos(a) = ${formatNum(deg, p)}°`,
        aa.identity
          ? 'Step 3 — Near-identity: axis arbitrary'
          : `Step 3 — Axis = (b,c,d)/sin(θ/2) = (${formatNum(aa.axis[0], p)}, ${formatNum(aa.axis[1], p)}, ${formatNum(aa.axis[2], p)})`,
      ],
      secondaryLines: [
        `θ = ${formatNum(deg, p)}°`,
        `axis = (${formatNum(aa.axis[0], p)}, ${formatNum(aa.axis[1], p)}, ${formatNum(aa.axis[2], p)})`,
      ],
      explanation: `axis-angle of ${q1Formatted}`,
      vizAxis: aa.axis,
      vizVector: [q1.b, q1.c, q1.d],
    };
  }

  if (operation === 'from-axis-angle') {
    const r = axisAngleToQuaternion(angle, angleUnit, ax, ay, az);
    if (!r) {
      return {
        error:
          'Axis length cannot be zero for a nonzero rotation. Enter a nonzero axis.',
      };
    }
    return {
      ...base,
      resultKind: 'quaternion',
      quaternion: r,
      primaryResult: formatQuaternion(r, p),
      angleRad: toRadians(angle, angleUnit),
      angleDeg: angleUnit === 'degrees' ? angle : toDegrees(toRadians(angle, angleUnit)),
      axis: (() => {
        const len = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
        return [snap(ax / len), snap(ay / len), snap(az / len)] as [
          number,
          number,
          number,
        ];
      })(),
      steps: [
        `Step 1 — Angle θ = ${formatNum(angle, p)} ${angleUnit}`,
        `Step 2 — Normalize axis (${formatNum(ax, p)}, ${formatNum(ay, p)}, ${formatNum(az, p)})`,
        `Step 3 — q = (cos(θ/2), u sin(θ/2), v sin(θ/2), w sin(θ/2))`,
        `Step 4 — Result: ${formatQuaternion(r, p)}`,
      ],
      secondaryLines: [`q = ${formatQuaternion(r, p)}`],
      explanation: `axis-angle → ${formatQuaternion(r, p)}`,
      vizAxis: [
        snap(ax / (Math.sqrt(ax * ax + ay * ay + az * az) || 1)),
        snap(ay / (Math.sqrt(ax * ax + ay * ay + az * az) || 1)),
        snap(az / (Math.sqrt(ax * ax + ay * ay + az * az) || 1)),
      ],
      vizVector: [r.b, r.c, r.d],
    };
  }

  // rotate
  if (isZero(q1)) {
    return { error: 'Cannot rotate with the zero quaternion.' };
  }
  const rotated = rotateVectorByQuaternion(q1, vx, vy, vz);
  if (!rotated) return { error: 'Cannot rotate with the zero quaternion.' };
  const aa = quaternionToAxisAngle(q1);
  return {
    ...base,
    resultKind: 'vector',
    vector: rotated,
    primaryResult: `(${formatNum(rotated[0], p)}, ${formatNum(rotated[1], p)}, ${formatNum(rotated[2], p)})`,
    steps: [
      `Step 1 — Unit quaternion from q = ${q1Formatted}`,
      `Step 2 — Pure quaternion v = ${formatNum(vx, p)}i + ${formatNum(vy, p)}j + ${formatNum(vz, p)}k`,
      'Step 3 — v′ = q v q⁻¹',
      `Step 4 — Rotated vector = (${formatNum(rotated[0], p)}, ${formatNum(rotated[1], p)}, ${formatNum(rotated[2], p)})`,
    ],
    secondaryLines: [
      `v = (${formatNum(vx, p)}, ${formatNum(vy, p)}, ${formatNum(vz, p)})`,
      `v′ = (${formatNum(rotated[0], p)}, ${formatNum(rotated[1], p)}, ${formatNum(rotated[2], p)})`,
    ],
    explanation: `Rotated vector (${formatNum(rotated[0], p)}, ${formatNum(rotated[1], p)}, ${formatNum(rotated[2], p)})`,
    vizVector: [vx, vy, vz],
    vizRotated: rotated,
    vizAxis: aa?.axis ?? null,
  };
}

export function formatResultSummary(
  result: QuaternionResult,
  pageUrl: string,
): string {
  return [
    result.primaryResult,
    ...result.secondaryLines,
    ...result.steps,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
