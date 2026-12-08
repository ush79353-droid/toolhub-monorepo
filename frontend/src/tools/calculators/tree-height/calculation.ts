import type { TreeHeightInput, TreeHeightResult } from './types';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePositive(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) {
    throw new Error(`${label} must be a positive number.`);
  }
  return n;
}

function parseAngleDeg(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0 || n >= 90) {
    throw new Error(`${label} must be between 0° and 90° (exclusive).`);
  }
  return n;
}

function tanDeg(deg: number): number {
  return Math.tan((deg * Math.PI) / 180);
}

/**
 * Omni Tree height (biology/tree-height).
 * Trig below/level: h = tan(β_top)·d + tan(α_base)·d  (eye_level = tan(α)·d)
 * Trig elevated: h = (tan(β_top) − tan(α_base)) · d
 * Shadow: h = human_height · tree_shadow / human_shadow
 */
export function calculateTreeHeight(input: TreeHeightInput): TreeHeightResult {
  if (input.method === 'shadow') {
    const humanHeight = parsePositive(input.humanHeightM, 'your height');
    const humanShadow = parsePositive(
      input.humanShadowM,
      'your shadow length',
    );
    const treeShadow = parsePositive(input.treeShadowM, 'tree shadow length');
    const heightM = (humanHeight * treeShadow) / humanShadow;
    if (!(heightM > 0) || !Number.isFinite(heightM)) {
      throw new Error('Shadow measurements must produce a positive height.');
    }
    return {
      heightM: round(heightM, 4),
      eyeLevelM: null,
      interpretation: `Tree height ≈ ${round(heightM, 2)} m (shadow method).`,
      sourceNote:
        'Omni Tree height shadow: h = (human height × tree shadow) / human shadow.',
      disclaimer: 'Estimate only — measure shadows at the same time of day.',
    };
  }

  const distance = parsePositive(input.distanceM, 'distance from the tree');
  const angleTop = parseAngleDeg(
    input.angleToTreetopDeg,
    'angle to the treetop',
  );
  const angleBase = parseAngleDeg(
    input.angleToBaseDeg,
    'angle to the tree base',
  );

  let heightM: number;
  let eyeLevelM: number | null = null;

  if (input.location === 'elevated') {
    heightM = (tanDeg(angleTop) - tanDeg(angleBase)) * distance;
  } else {
    eyeLevelM = tanDeg(angleBase) * distance;
    heightM = tanDeg(angleTop) * distance + eyeLevelM;
  }

  if (!(heightM > 0) || !Number.isFinite(heightM)) {
    throw new Error(
      'Angles and distance must produce a positive tree height.',
    );
  }

  return {
    heightM: round(heightM, 4),
    eyeLevelM: eyeLevelM == null ? null : round(eyeLevelM, 4),
    interpretation: `Tree height ≈ ${round(heightM, 2)} m (${input.location} trigonometry).`,
    sourceNote:
      'Omni Tree height trig: below/level h=d(tan β+tan α); elevated h=d(tan β−tan α); angles in degrees.',
    disclaimer:
      'Field estimate — clinometer angles and tape distance affect accuracy.',
  };
}
