import { SPECIES, type TreeLeavesInput, type TreeLeavesResult } from './types';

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

function parseOptionalPositive(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

/** Omni stores diameters in *_radius fields: area = π·(d/2)² */
function diskAreaFromDiameter(diameter: number): number {
  return Math.PI * (diameter / 2) ** 2;
}

function sphereVolumeFromDiameter(diameter: number): number {
  return (4 / 3) * Math.PI * (diameter / 2) ** 3;
}

/**
 * Omni Leaves on tree (biology/tree-leaves).
 * leaves = LAI · plate_leaves · canopy_area / plate_area
 * bags from squashed-leaf density; pile from sample density × cone volume
 */
export function calculateTreeLeaves(input: TreeLeavesInput): TreeLeavesResult {
  const species = SPECIES.find((s) => s.id === input.speciesId);
  if (!species) throw new Error('Select a tree species.');

  let lai: number;
  if (species.lai == null) {
    lai = parsePositive(input.customLai, 'custom LAI');
  } else {
    lai = species.lai;
  }

  const plateDm = parsePositive(input.plateDiameterCm, 'plate diameter') / 100;
  const plateLeaves = parsePositive(input.plateLeaves, 'leaves on a plate');
  const canopyDm = parsePositive(
    input.canopyDiameterM,
    'crown projection diameter',
  );

  const plateArea = diskAreaFromDiameter(plateDm);
  const canopyArea = diskAreaFromDiameter(canopyDm);
  const leavesOnTree = (lai * plateLeaves * canopyArea) / plateArea;

  const trees = parseOptionalPositive(input.numberOfTrees);
  const squashedDm = parseOptionalPositive(input.squashedBallDiameterCm);
  const squashedLeaves = parseOptionalPositive(input.squashedLeaves);
  const bagVolumeL = parseOptionalPositive(input.bagVolumeL);
  const massG = parseOptionalPositive(input.massOfLeafG);

  let bagsNeeded: number | null = null;
  let totalMassKg: number | null = null;
  let bagWeightKg: number | null = null;
  const averageLeafMassG: number | null = massG;

  if (
    trees != null &&
    squashedDm != null &&
    squashedLeaves != null &&
    bagVolumeL != null
  ) {
    const squashedVolM3 = sphereVolumeFromDiameter(squashedDm / 100);
    const density = squashedLeaves / squashedVolM3; // leaves / m³
    const totalLeaves = trees * leavesOnTree;
    const totalSquashedVol = totalLeaves / density;
    const bagVolM3 = bagVolumeL / 1000;
    bagsNeeded = Math.ceil(totalSquashedVol / bagVolM3 - 1e-12);
    if (massG != null) {
      totalMassKg = (totalLeaves * massG) / 1000;
      bagWeightKg = (bagVolM3 * density * massG) / 1000;
    }
  } else if (trees != null && massG != null) {
    totalMassKg = (trees * leavesOnTree * massG) / 1000;
  }

  let pileLeaves: number | null = null;
  if (input.showPile) {
    const smallDm = parsePositive(
      input.smallPileDiameterCm,
      'small pile diameter',
    );
    const smallN = parsePositive(input.smallPileLeaves, 'small pile leaf count');
    const pileDm = parsePositive(input.pileDiameterM, 'pile diameter');
    const pileH = parsePositive(input.pileHeightM, 'pile height');
    const smallVol = sphereVolumeFromDiameter(smallDm / 100);
    const density = smallN / smallVol;
    const pileVol = (1 / 3) * Math.PI * (pileDm / 2) ** 2 * pileH;
    pileLeaves = density * pileVol;
  }

  return {
    lai,
    leavesOnTree: round(leavesOnTree, 0),
    bagsNeeded: bagsNeeded == null ? null : bagsNeeded,
    averageLeafMassG,
    totalMassKg: totalMassKg == null ? null : round(totalMassKg, 3),
    bagWeightKg: bagWeightKg == null ? null : round(bagWeightKg, 3),
    pileLeaves: pileLeaves == null ? null : round(pileLeaves, 0),
    interpretation: `≈ ${round(leavesOnTree, 0)} leaves on the tree (LAI ${lai}).`,
    sourceNote:
      'Omni Leaves on tree: leaves=LAI·n_plate·A_canopy/A_plate; bags from squashed-sphere density; pile=sample density×cone.',
    disclaimer:
      'Order-of-magnitude estimate — leaf area index and packing vary widely by species and season.',
  };
}
