/**
 * Minecraft Nether Portal Calculator — 8:1 Overworld ↔ Nether XZ conversion.
 *
 * Integer block policy: destination X/Z use Math.floor toward −∞ after ÷8
 * (OW→Nether) or exact ×8 (Nether→OW). Y is never scaled.
 */

export const MODEL_NOTE =
  'Horizontal only: Nether X/Z = floor(Overworld X/Z ÷ 8); Overworld X/Z = Nether X/Z × 8. Y is copied unchanged. Floor toward −∞ matches common block-coordinate practice for negative values. Conversion shows the ideal corresponding location—not a guaranteed portal link.';

export const DISCLAIMER =
  'These coordinates show the corresponding location between dimensions. Actual portal linking may depend on nearby portals, vertical position, and Minecraft’s portal search mechanics.';

export const GUIDANCE_NOTE =
  'Choose Coordinates or Blocks, pick Overworld→Nether or Nether→Overworld, enter values, and review the destination. Results update live.';

export const RATIO = 8;

export type PortalCalcMode = 'coordinates' | 'blocks';
export type PortalDirection = 'overworld-to-nether' | 'nether-to-overworld';

export interface MinecraftNetherPortalInput {
  mode: PortalCalcMode;
  direction: PortalDirection;
  x: string;
  y: string;
  z: string;
  /** Horizontal distance in the source dimension (blocks mode). */
  distance: string;
}

export interface CoordTriple {
  x: number;
  y: number;
  z: number;
}

export interface MinecraftNetherPortalResult {
  mode: PortalCalcMode;
  direction: PortalDirection;
  sourceLabel: string;
  destLabel: string;
  source: CoordTriple | null;
  destination: CoordTriple | null;
  sourceDistance: number | null;
  destDistance: number | null;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type NpFieldErrors = {
  form?: string;
  x?: string;
  y?: string;
  z?: string;
  distance?: string;
};

export function createEmptyInput(): MinecraftNetherPortalInput {
  return {
    mode: 'coordinates',
    direction: 'overworld-to-nether',
    x: '800',
    y: '70',
    z: '-400',
    distance: '1000',
  };
}

export function createBlankInput(): MinecraftNetherPortalInput {
  return {
    mode: 'coordinates',
    direction: 'overworld-to-nether',
    x: '',
    y: '',
    z: '',
    distance: '',
  };
}
