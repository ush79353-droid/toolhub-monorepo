/**
 * Room transmission heat loss (Omni Construction Heat Loss).
 *
 * H = Σ(U × A)  [W/K]
 * Power = H × (T_in − T_out)  [W]
 *
 * External wall area ≈ perimeter × height × (externalWalls / 4)
 * Wall U presets: none 2.2, mediocre 1.0, very well 0.6, or custom.
 * Windows 1.08 m² @ 2.5; doors 1.8 m² @ 2.4 (Omni/Bookify fixed openings).
 * Floor U=1 if ground/single; ceiling U=0.7 if top/single.
 *
 * Sample: 5×5×2.7 m, intermediate, mediocre, 4 walls, 20/−20°C → H=54 W/K, P=2160 W.
 */

import type {
  HeatLossResult,
  InsulationPreset,
  RoomLevel,
} from './types';

export const SOURCE_NOTE =
  'Omni heat loss: H=Σ(U·A); power=H·ΔT. Wall U presets + fixed window/door sizes.';

export const DISCLAIMER =
  'Educational transmission estimate only — not a building-code or Manual J calculation.';

export const WINDOW_AREA_M2 = 1.08;
export const WINDOW_U = 2.5;
export const DOOR_AREA_M2 = 1.8;
export const DOOR_U = 2.4;
export const FLOOR_U = 1;
export const CEILING_U = 0.7;

export const WALL_U: Record<Exclude<InsulationPreset, 'custom'>, number> = {
  none: 2.2,
  mediocre: 1.0,
  very_well: 0.6,
};

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateHeatLoss(input: {
  lengthM: number;
  widthM: number;
  heightM: number;
  roomLevel: RoomLevel;
  insulation: InsulationPreset;
  customUValue: number | null;
  externalWalls: number;
  windows: number;
  doors: number;
  internalTempC: number;
  ambientTempC: number;
}): HeatLossResult {
  if (!(input.lengthM > 0) || !(input.widthM > 0) || !(input.heightM > 0)) {
    throw new Error('Room dimensions must be positive');
  }
  if (
    !Number.isInteger(input.externalWalls) ||
    input.externalWalls < 1 ||
    input.externalWalls > 4
  ) {
    throw new Error('External walls must be an integer from 1 to 4');
  }
  if (input.windows < 0 || input.doors < 0) {
    throw new Error('Windows and doors cannot be negative');
  }

  let wallU: number;
  if (input.insulation === 'custom') {
    if (input.customUValue === null || !(input.customUValue > 0)) {
      throw new Error('Enter a positive custom wall U-value');
    }
    wallU = input.customUValue;
  } else {
    wallU = WALL_U[input.insulation];
  }

  const perimeter = 2 * (input.lengthM + input.widthM);
  const grossWallArea =
    (perimeter * input.heightM * input.externalWalls) / 4;
  const openingArea =
    input.windows * WINDOW_AREA_M2 + input.doors * DOOR_AREA_M2;
  if (openingArea > grossWallArea) {
    throw new Error('Opening area exceeds external wall area');
  }
  const netWallArea = grossWallArea - openingArea;
  const floorArea = input.lengthM * input.widthM;

  let H =
    wallU * netWallArea +
    WINDOW_U * input.windows * WINDOW_AREA_M2 +
    DOOR_U * input.doors * DOOR_AREA_M2;

  if (input.roomLevel === 'ground' || input.roomLevel === 'single') {
    H += FLOOR_U * floorArea;
  }
  if (input.roomLevel === 'top' || input.roomLevel === 'single') {
    H += CEILING_U * floorArea;
  }

  const deltaTC = input.internalTempC - input.ambientTempC;
  if (!(deltaTC >= 0)) {
    throw new Error('Internal temperature must be ≥ ambient temperature');
  }
  const powerW = H * deltaTC;

  return {
    externalWallAreaM2: round(grossWallArea, 4),
    heatLossCoefficientWK: round(H, 4),
    deltaTC: round(deltaTC, 4),
    powerW: round(powerW, 2),
    interpretation: `Heat loss ${round(H, 2)} W/K · power ${round(powerW, 0)} W at ΔT=${round(deltaTC, 1)}°C.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
