/**
 * Speaker Box Calculator — rectangular enclosure volume + assembly-aware panels.
 */

export type LengthUnit = 'mm' | 'cm' | 'in';
export type VolumeUnit = 'L' | 'cm3' | 'in3';
export type DimensionMode = 'external' | 'internal';
export type YesNo = 'yes' | 'no';

/**
 * Butt-joint cabinet assemblies (uniform wall thickness t).
 * All keep the same internal cavity; only the cut-list changes.
 */
export type AssemblyType =
  | 'sides-outer'
  | 'front-rear-outer'
  | 'top-bottom-outer';

export const ASSEMBLY_TYPES: readonly {
  id: AssemblyType;
  label: string;
  description: string;
}[] = [
  {
    id: 'sides-outer',
    label: 'Sides outer (front/rear between sides)',
    description:
      'Side panels run full external height and depth. Front/rear fit between the sides.',
  },
  {
    id: 'front-rear-outer',
    label: 'Front/rear outer (sides between front & rear)',
    description:
      'Front and rear cover the full external face. Sides fit between front and rear.',
  },
  {
    id: 'top-bottom-outer',
    label: 'Top/bottom outer (walls between lids)',
    description:
      'Top and bottom cover the full footprint. Front, rear, and sides sit between them.',
  },
];

export const LENGTH_UNITS: readonly {
  id: LengthUnit;
  label: string;
  short: string;
}[] = [
  { id: 'mm', label: 'Millimeters (mm)', short: 'mm' },
  { id: 'cm', label: 'Centimeters (cm)', short: 'cm' },
  { id: 'in', label: 'Inches (in)', short: 'in' },
];

export const VOLUME_UNITS: readonly {
  id: VolumeUnit;
  label: string;
  short: string;
}[] = [
  { id: 'L', label: 'Liters (L)', short: 'L' },
  { id: 'cm3', label: 'Cubic centimeters (cm³)', short: 'cm³' },
  { id: 'in3', label: 'Cubic inches (in³)', short: 'in³' },
];

export const MODEL_NOTE =
  'Internal cavity Hi = H − 2t, Wi = W − 2t, Di = D − 2t when H/W/D are external. Gross V = Hi×Wi×Di. Net V = gross − driver − port − bracing. Panel sizes follow the selected butt-joint assembly.';

export const DISCLAIMER =
  'Educational cabinet cut-list aid. Confirm joinery, rabbet depths, baffle cutouts, and bracing with your build plan. Acoustics depend on net volume and driver T/S parameters.';

export const GUIDANCE_NOTE =
  'Choose assembly type, enter box dimensions and wall thickness, then review gross/net volume and panel cut sizes. Optional driver/port/bracing displacements subtract from net volume only when provided.';

export interface SpeakerBoxInput {
  assembly: AssemblyType;
  dimensionMode: DimensionMode;
  height: string;
  width: string;
  depth: string;
  thickness: string;
  lengthUnit: LengthUnit;
  volumeUnit: VolumeUnit;
  ported: YesNo;
  hasDriver: YesNo;
  driverDisplacement: string;
  portDisplacement: string;
  bracingDisplacement: string;
  displacementUnit: VolumeUnit;
}

export interface PanelCut {
  id: string;
  label: string;
  count: number;
  dimA: number;
  dimB: number;
  dimALabel: string;
  dimBLabel: string;
  role: 'front-rear' | 'sides' | 'top-bottom';
}

export interface SpeakerBoxResult {
  assembly: AssemblyType;
  assemblyLabel: string;
  dimensionMode: DimensionMode;
  lengthUnit: LengthUnit;
  volumeUnit: VolumeUnit;
  thicknessMm: number;
  externalMm: { h: number; w: number; d: number };
  internalMm: { h: number; w: number; d: number };
  externalLabel: { h: string; w: string; d: string };
  internalLabel: { h: string; w: string; d: string };
  grossVolumeMm3: number;
  grossVolumeLabel: string;
  driverMm3: number;
  portMm3: number;
  bracingMm3: number;
  netVolumeMm3: number;
  netVolumeLabel: string;
  panels: readonly PanelCut[];
  interpretation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type SpeakerBoxFieldErrors = {
  height?: string;
  width?: string;
  depth?: string;
  thickness?: string;
  driverDisplacement?: string;
  portDisplacement?: string;
  bracingDisplacement?: string;
  form?: string;
};

export function createEmptyInput(): SpeakerBoxInput {
  return {
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '',
    width: '',
    depth: '',
    thickness: '',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  };
}

/** Reload defaults — fixture-friendly external box. */
export function createDefaultInput(): SpeakerBoxInput {
  return {
    assembly: 'sides-outer',
    dimensionMode: 'external',
    height: '300',
    width: '400',
    depth: '350',
    thickness: '18',
    lengthUnit: 'mm',
    volumeUnit: 'L',
    ported: 'no',
    hasDriver: 'no',
    driverDisplacement: '',
    portDisplacement: '',
    bracingDisplacement: '',
    displacementUnit: 'L',
  };
}

export function createBlankInput(): SpeakerBoxInput {
  return createEmptyInput();
}
