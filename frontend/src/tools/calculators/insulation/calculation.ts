/**
 * Multi-layer insulation R-value.
 *
 * Total R (US) = Σ (R_per_inch × thickness_inches)
 * RSI = R_US / 5.6785917
 * 1 US R = 0.176110 RSI
 *
 * Material R-per-inch from Omni Insulation Calculator table
 * (common construction materials).
 */

import type { InsulationResult, MeasureSystem } from './types';

export const US_R_TO_RSI = 1 / 5.6785917;
export const IN_PER_CM = 1 / 2.54;

export const SOURCE_NOTE =
  'R_layer = (R per inch) × thickness (in). Total R = sum of layers. RSI = R_US / 5.6785917. Material table: Omni Insulation Calculator.';

export const DISCLAIMER =
  'Educational R-value estimate for selected layers only. Not a whole-wall U-value or code compliance check.';

export interface InsulationMaterial {
  id: string;
  label: string;
  /** US R-value per inch thickness (°F·ft²·hr/BTU·in). */
  rPerInch: number;
}

/** Verified Omni table subset (all listed materials). */
export const INSULATION_MATERIALS: readonly InsulationMaterial[] = [
  { id: 'acoustic-ceiling-tile', label: 'Acoustic ceiling tile', rPerInch: 2.9 },
  { id: 'air-space', label: 'Air space', rPerInch: 1.43 },
  { id: 'air-entrained-concrete', label: 'Air-entrained concrete', rPerInch: 3.9 },
  { id: 'asbestos-cement-board', label: 'Asbestos cement board', rPerInch: 0.25 },
  { id: 'brick-90-pcf', label: 'Brick (90 PCF)', rPerInch: 0.2 },
  { id: 'carpet-fibrous-pad', label: 'Carpet and fibrous pad', rPerInch: 2.1 },
  { id: 'cedar-logs', label: 'Cedar logs', rPerInch: 1.33 },
  { id: 'cellulose-dense-pack', label: 'Cellulose (dense pack)', rPerInch: 3.2 },
  { id: 'cellulose-loose-fill', label: 'Cellulose (loose fill)', rPerInch: 3.5 },
  { id: 'cement-board', label: 'Cement board', rPerInch: 0.05 },
  { id: 'cement-mortar', label: 'Cement mortar', rPerInch: 0.2 },
  { id: 'ceramic-tile', label: 'Ceramic tile', rPerInch: 0.08 },
  { id: 'cmu-hollow', label: 'CMU (hollow)', rPerInch: 1.0 },
  { id: 'common-brick-120', label: 'Common brick (120 PCF)', rPerInch: 0.11 },
  { id: 'cork-board', label: 'Cork board', rPerInch: 3.45 },
  { id: 'expanded-perlite', label: 'Expanded perlite (loose fill)', rPerInch: 2.63 },
  { id: 'eps', label: 'EPS expanded polystyrene foam', rPerInch: 4.0 },
  { id: 'xps', label: 'XPS extruded polystyrene foam', rPerInch: 5.0 },
  { id: 'fiberglass-dense-pack', label: 'Fiberglass (dense pack)', rPerInch: 4.0 },
  { id: 'fiberglass-loose-07', label: 'Fiberglass (loose fill) 0.7 PCF', rPerInch: 2.2 },
  { id: 'fiberglass-loose-20', label: 'Fiberglass (loose fill) 2.0 PCF', rPerInch: 4.0 },
  { id: 'fiberglass-batt-light', label: 'Fiberglass batt (light)', rPerInch: 4.0 },
  { id: 'fiberglass-batt-standard', label: 'Fiberglass batt (standard)', rPerInch: 3.4 },
  { id: 'granite', label: 'Granite', rPerInch: 0.05 },
  { id: 'gypsum-board', label: 'Gypsum board', rPerInch: 0.9 },
  { id: 'hardwood', label: 'Hardwood (maple, oak)', rPerInch: 0.91 },
  { id: 'isocyanurate-foam', label: 'Isocyanurate foam', rPerInch: 7.0 },
  { id: 'laminated-wood-fiber', label: 'Laminated wood fiber board', rPerInch: 2.38 },
  { id: 'macerated-paper', label: 'Macerated paper/pulp', rPerInch: 3.57 },
  { id: 'marble', label: 'Marble', rPerInch: 0.05 },
  { id: 'mineral-wool-loose', label: 'Mineral/rock wool (loose fill)', rPerInch: 3.2 },
  { id: 'mineral-wool-batt', label: 'Mineral/rock wool batt', rPerInch: 3.3 },
  { id: 'particle-board-low', label: 'Particle board (low density)', rPerInch: 1.41 },
  { id: 'particleboard-med', label: 'Particleboard (med. density)', rPerInch: 1.06 },
  { id: 'particleboard', label: 'Particleboard', rPerInch: 1.1 },
  { id: 'plywood', label: 'Plywood', rPerInch: 1.25 },
  { id: 'pir-foil', label: 'PIR polyisocyanurate foam w/ foil', rPerInch: 7.2 },
  { id: 'pir-spray', label: 'PIR polyisocyanurate spray foam', rPerInch: 6.5 },
  { id: 'pu-spray-high', label: 'PU polyurethane spray foam (high density)', rPerInch: 6.5 },
  { id: 'pu-spray-low', label: 'PU polyurethane spray foam (low density)', rPerInch: 3.7 },
  { id: 'poured-concrete', label: 'Poured concrete', rPerInch: 0.08 },
  { id: 'sand-gravel', label: 'Sand and gravel', rPerInch: 0.6 },
  { id: 'sawdust', label: 'Sawdust or shavings', rPerInch: 2.22 },
  { id: 'softwood', label: 'Softwood lumber (fir, pine)', rPerInch: 1.25 },
  { id: 'stucco', label: 'Stucco', rPerInch: 0.2 },
  { id: 'urea-foam', label: 'Urea terpolymer foam', rPerInch: 4.48 },
  { id: 'vermiculite', label: 'Vermiculite (loose fill)', rPerInch: 2.2 },
  { id: 'wood', label: 'Wood', rPerInch: 1.25 },
  { id: 'wood-fiber-batt', label: 'Wood fiber batt', rPerInch: 4.0 },
  { id: 'wood-shingles', label: 'Wood shingles', rPerInch: 1.0 },
] as const;

const BY_ID = new Map(INSULATION_MATERIALS.map((m) => [m.id, m]));

export function getMaterial(id: string): InsulationMaterial | undefined {
  return BY_ID.get(id);
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function layerRUs(rPerInch: number, thicknessIn: number): number {
  return rPerInch * thicknessIn;
}

export function calculateInsulation(input: {
  system: MeasureSystem;
  layers: { materialId: string; thickness: number }[];
}): InsulationResult {
  let totalThicknessIn = 0;
  let totalRUs = 0;

  for (const layer of input.layers) {
    if (!(layer.thickness > 0)) {
      throw new Error('Layer thickness must be positive');
    }
    const mat = getMaterial(layer.materialId);
    if (!mat) throw new Error('Select a material for each layer');
    const thicknessIn =
      input.system === 'metric' ? layer.thickness * IN_PER_CM : layer.thickness;
    totalThicknessIn += thicknessIn;
    totalRUs += layerRUs(mat.rPerInch, thicknessIn);
  }

  const totalRsi = totalRUs * US_R_TO_RSI;
  const totalThicknessCm = totalThicknessIn / IN_PER_CM;
  const metric = input.system === 'metric';

  return {
    totalThicknessCm: round(totalThicknessCm, 4),
    totalThicknessIn: round(totalThicknessIn, 4),
    totalRUs: round(totalRUs, 4),
    totalRsi: round(totalRsi, 4),
    displayThickness: metric
      ? round(totalThicknessCm, 4)
      : round(totalThicknessIn, 4),
    displayR: metric ? round(totalRsi, 4) : round(totalRUs, 4),
    thicknessUnit: metric ? 'cm' : 'in',
    rLabel: metric ? 'RSI' : 'R-value (US)',
    interpretation: `Total thickness ${round(totalThicknessCm, 2)} cm (${round(totalThicknessIn, 2)} in); R-US ${round(totalRUs, 3)}; RSI ${round(totalRsi, 3)}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
