/** Brick wall estimator — face coverage with mortar (Omni worksheet). */

export type LengthUnit = 'm' | 'cm' | 'mm' | 'ft' | 'in';
export type WallType = 'single' | 'double';

export interface BrickInput {
  wallType: WallType;
  wallLength: string;
  wallHeight: string;
  wallUnit: LengthUnit;
  brickLength: string;
  brickHeight: string;
  brickWidth: string;
  brickUnit: LengthUnit;
  mortarJoint: string;
  mortarUnit: LengthUnit;
  wastePercent: string;
  pricePerBrick: string;
}

export interface BrickResult {
  wallAreaM2: number;
  brickFaceM2: number;
  layers: number;
  bricksNeeded: number;
  wastePercent: number;
  totalBricks: number;
  pricePerBrick: number | null;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BrickFieldErrors = {
  form?: string;
  wallLength?: string;
  wallHeight?: string;
  brickLength?: string;
  brickHeight?: string;
  brickWidth?: string;
  mortarJoint?: string;
  wastePercent?: string;
  pricePerBrick?: string;
};

/** Packet defaults: 200×100×100 mm brick, 10 mm joint, 5% waste. */
export function createDefaultInput(): BrickInput {
  return {
    wallType: 'single',
    wallLength: '',
    wallHeight: '',
    wallUnit: 'm',
    brickLength: '200',
    brickHeight: '100',
    brickWidth: '100',
    brickUnit: 'mm',
    mortarJoint: '10',
    mortarUnit: 'mm',
    wastePercent: '5',
    pricePerBrick: '',
  };
}

export function createEmptyInput(): BrickInput {
  return {
    wallType: 'single',
    wallLength: '',
    wallHeight: '',
    wallUnit: 'm',
    brickLength: '',
    brickHeight: '',
    brickWidth: '',
    brickUnit: 'mm',
    mortarJoint: '',
    mortarUnit: 'mm',
    wastePercent: '',
    pricePerBrick: '',
  };
}

export function inputsEqual(a: BrickInput, b: BrickInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
