/**
 * Minecraft End Portal Finder — Eye of Ender ray triangulation.
 *
 * Angle convention (calculator degrees):
 *   0° = +X (east), 90° = +Z (south), 180° = −X (west), 270° = −Z (north).
 * Direction vector D = (cos θ, sin θ) in the XZ plane.
 */

export const MODEL_NOTE =
  'Each Eye of Ender throw is a 2D ray in the XZ plane: P + t·(cos θ, sin θ), t > 0. Two rays intersect at an estimated stronghold position when both parameters are forward. A third observation uses least-squares distance-to-rays. This estimates the stronghold area—not the exact portal room.';

export const DISCLAIMER =
  'Estimate only. Throw angles, player movement, and world generation introduce uncertainty. Dig and explore near the estimate; the End Portal room can be offset inside the stronghold.';

export const GUIDANCE_NOTE =
  'Record X/Z and throw direction (degrees) from two different positions. Optional third throw improves confidence. 0° = east (+X), 90° = south (+Z).';

/** Reject intersections when |sin φ| between unit directions is below this. */
export const PARALLEL_CROSS_EPS = 1e-4;

/** Soft warning when rays are acute (nearly parallel). */
export const NEAR_PARALLEL_CROSS = 0.08;

export interface ObservationInput {
  x: string;
  z: string;
  angleDeg: string;
}

export interface MinecraftEndPortalInput {
  /** Calculator degrees: 0 east … 90 south. */
  obs1: ObservationInput;
  obs2: ObservationInput;
  /** Optional third throw — leave blank to ignore. */
  obs3: ObservationInput;
  useObs3: boolean;
}

export interface Observation {
  x: number;
  z: number;
  angleDeg: number;
  /** Unit direction in XZ. */
  dx: number;
  dz: number;
}

export interface MinecraftEndPortalResult {
  estimatedX: number;
  estimatedZ: number;
  /** Floored toward −∞ for block coords (Minecraft-style). */
  blockX: number;
  blockZ: number;
  distanceFromObs1: number;
  bearingFromObs1Deg: number;
  mode: 'two-ray' | 'three-ray-ls';
  crossMagnitude: number;
  nearParallel: boolean;
  residualRms: number | null;
  warning: string | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type EpFieldErrors = {
  form?: string;
  obs1x?: string;
  obs1z?: string;
  obs1angle?: string;
  obs2x?: string;
  obs2z?: string;
  obs2angle?: string;
  obs3x?: string;
  obs3z?: string;
  obs3angle?: string;
};

export function emptyObservation(
  x = '',
  z = '',
  angleDeg = ''
): ObservationInput {
  return { x, z, angleDeg };
}

export function createEmptyInput(): MinecraftEndPortalInput {
  return {
    obs1: emptyObservation('0', '0', '45'),
    obs2: emptyObservation('100', '0', '135'),
    obs3: emptyObservation('', '', ''),
    useObs3: false,
  };
}

export function createBlankInput(): MinecraftEndPortalInput {
  return {
    obs1: emptyObservation(),
    obs2: emptyObservation(),
    obs3: emptyObservation(),
    useObs3: false,
  };
}
