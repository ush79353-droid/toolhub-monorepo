import {
  DISCLAIMER,
  MODEL_NOTE,
  NEAR_PARALLEL_CROSS,
  PARALLEL_CROSS_EPS,
  type MinecraftEndPortalResult,
  type Observation,
} from './types';

const DEG = Math.PI / 180;

/** Normalize degrees to [0, 360). */
export function normalizeAngle(deg: number): number {
  if (!Number.isFinite(deg)) return NaN;
  let a = deg % 360;
  if (a < 0) a += 360;
  return a;
}

/** Unit direction in XZ: 0° → +X, 90° → +Z. */
export function calculateObservationRay(
  x: number,
  z: number,
  angleDeg: number
): Observation {
  const a = normalizeAngle(angleDeg) * DEG;
  return {
    x,
    z,
    angleDeg: normalizeAngle(angleDeg),
    dx: Math.cos(a),
    dz: Math.sin(a),
  };
}

/** 2D cross product xz components: ax*bz − az*bx. */
export function cross2(
  ax: number,
  az: number,
  bx: number,
  bz: number
): number {
  return ax * bz - az * bx;
}

export function calculateDistance(
  x1: number,
  z1: number,
  x2: number,
  z2: number
): number {
  const dx = x2 - x1;
  const dz = z2 - z1;
  return Math.hypot(dx, dz);
}

/** Bearing in calculator degrees from (x1,z1) toward (x2,z2). */
export function calculateDirection(
  x1: number,
  z1: number,
  x2: number,
  z2: number
): number {
  return normalizeAngle((Math.atan2(z2 - z1, x2 - x1) / Math.PI) * 180);
}

export interface RayIntersection {
  x: number;
  z: number;
  t: number;
  u: number;
  cross: number;
}

/**
 * Solve P1 + t D1 = P2 + u D2.
 * Requires forward rays: t > 0 and u > 0.
 */
export function calculateRayIntersection(
  a: Observation,
  b: Observation
): RayIntersection | { error: string } {
  const cross = cross2(a.dx, a.dz, b.dx, b.dz);
  if (Math.abs(cross) < PARALLEL_CROSS_EPS) {
    return {
      error:
        'Rays are parallel or nearly parallel. Move farther apart and throw again from a different angle.',
    };
  }

  const rx = b.x - a.x;
  const rz = b.z - a.z;
  const t = cross2(rx, rz, b.dx, b.dz) / cross;
  const u = cross2(rx, rz, a.dx, a.dz) / cross;

  if (!(t > 0) || !(u > 0)) {
    return {
      error:
        'Intersection lies behind one or both observation points. Recheck angles and stand where Eyes fly toward the stronghold, not away from it.',
    };
  }

  return {
    x: a.x + t * a.dx,
    z: a.z + t * a.dz,
    t,
    u,
    cross,
  };
}

/**
 * Least-squares point minimizing sum of squared distances to rays.
 * Ray i: point Pi, unit Di. Closed form from normal equations.
 */
export function calculateMultiRayIntersection(
  rays: Observation[]
): { x: number; z: number; residualRms: number } | { error: string } {
  if (rays.length < 2) {
    return { error: 'Need at least two observations.' };
  }

  // Distance from point Q to ray (P, D): |(Q−P) × D| = | (Qx−Px) Dz − (Qz−Pz) Dx |
  // Minimize Σ ((Qx−Px) Dz − (Qz−Pz) Dx)²
  // Expand: Σ (Qx Dz − Qz Dx − (Px Dz − Pz Dx))²
  let a11 = 0;
  let a12 = 0;
  let a22 = 0;
  let b1 = 0;
  let b2 = 0;

  for (const r of rays) {
    const cx = r.dz;
    const cz = -r.dx;
    const c0 = r.x * r.dz - r.z * r.dx;
    a11 += cx * cx;
    a12 += cx * cz;
    a22 += cz * cz;
    b1 += cx * c0;
    b2 += cz * c0;
  }

  const det = a11 * a22 - a12 * a12;
  if (Math.abs(det) < PARALLEL_CROSS_EPS) {
    return {
      error:
        'Observations do not constrain a unique location (directions too similar). Spread throws around the target.',
    };
  }

  const x = (b1 * a22 - b2 * a12) / det;
  const z = (a11 * b2 - a12 * b1) / det;

  let sumSq = 0;
  for (const r of rays) {
    const d = Math.abs(cross2(x - r.x, z - r.z, r.dx, r.dz));
    sumSq += d * d;
  }
  const residualRms = Math.sqrt(sumSq / rays.length);

  // Forward check: point should be roughly ahead of each ray
  for (const r of rays) {
    const t = (x - r.x) * r.dx + (z - r.z) * r.dz;
    if (!(t > 0)) {
      return {
        error:
          'Estimated point lies behind at least one observation. Recheck throw directions.',
      };
    }
  }

  return { x, z, residualRms };
}

function blockFloor(n: number): number {
  return Math.floor(n);
}

export function generateEndPortalResult(
  obs: Observation[],
  mode: 'two-ray' | 'three-ray-ls'
): MinecraftEndPortalResult | { error: string } {
  let x: number;
  let z: number;
  let crossMagnitude = 0;
  let residualRms: number | null = null;

  if (mode === 'two-ray') {
    const hit = calculateRayIntersection(obs[0]!, obs[1]!);
    if ('error' in hit) return hit;
    x = hit.x;
    z = hit.z;
    crossMagnitude = Math.abs(hit.cross);
  } else {
    const hit = calculateMultiRayIntersection(obs);
    if ('error' in hit) return hit;
    x = hit.x;
    z = hit.z;
    residualRms = hit.residualRms;
    const pair = calculateRayIntersection(obs[0]!, obs[1]!);
    crossMagnitude =
      'error' in pair ? 0 : Math.abs(pair.cross);
  }

  const nearParallel = crossMagnitude > 0 && crossMagnitude < NEAR_PARALLEL_CROSS;
  let warning: string | null = null;
  if (nearParallel) {
    warning =
      'Rays are nearly parallel—small angle errors shift the estimate a lot. Take another throw from a wider baseline.';
  }
  if (residualRms != null && residualRms > 8) {
    warning =
      (warning ? warning + ' ' : '') +
      `Observations disagree by ~${residualRms.toFixed(1)} blocks RMS—recheck angles or add another throw.`;
  }

  const o1 = obs[0]!;
  const distanceFromObs1 = calculateDistance(o1.x, o1.z, x, z);
  const bearingFromObs1Deg = calculateDirection(o1.x, o1.z, x, z);

  return {
    estimatedX: x,
    estimatedZ: z,
    blockX: blockFloor(x),
    blockZ: blockFloor(z),
    distanceFromObs1,
    bearingFromObs1Deg,
    mode,
    crossMagnitude,
    nearParallel,
    residualRms,
    warning,
    summaryText: `Estimated stronghold ≈ X ${x.toFixed(1)}, Z ${z.toFixed(1)} (${distanceFromObs1.toFixed(1)} blocks from first throw)`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MinecraftEndPortalResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Block coords ≈ X ${result.blockX}, Z ${result.blockZ}`,
    `Bearing from obs1: ${result.bearingFromObs1Deg.toFixed(1)}°`,
    result.warning ?? '',
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
