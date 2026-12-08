/**
 * Classroom Spacing Calculator – Coronavirus
 *
 * Measurement convention (documented):
 * - Desk length/width are physical desk footprints (m).
 * - Side-to-side / front-to-back inputs are edge-to-edge clearances between desks.
 * - Social distancing is minimum center-to-center spacing between adjacent desks.
 * - Effective edge gap = max(userGap, socialDistance − deskDimAlongAxis).
 */

export type SeatingMode = 'rectangular' | 'triangular';

export const MODEL_NOTE =
  'Capacity uses desk footprints plus effective edge clearances. Social distancing is treated as minimum center-to-center spacing; each axis uses max(user clearance, social − desk size). Rectangular = aligned grid; triangular = staggered rows. Estimate only — not health certification.';

export const DISCLAIMER =
  'Planning estimate only. Public-health guidance varies by place and time. Desk spacing alone does not prevent transmission and is not an official safety certification.';

export const GUIDANCE_NOTE =
  'Choose seating mode, then enter usable seatable area (teacher space already excluded), desk size, clearances, and social distancing. Capacity counts fully fitting desks only.';

export interface ClassroomSpacingInput {
  mode: SeatingMode;
  socialDistance: string;
  areaLength: string;
  areaWidth: string;
  deskLength: string;
  deskWidth: string;
  gapSide: string;
  gapFront: string;
}

export interface DeskPlacement {
  /** Desk left edge (m) along room width axis. */
  x: number;
  /** Desk top edge (m) along room length axis. */
  y: number;
  w: number;
  h: number;
  row: number;
  col: number;
}

export interface ClassroomSpacingResult {
  mode: SeatingMode;
  areaM2: number;
  areaLength: number;
  areaWidth: number;
  deskLength: number;
  deskWidth: number;
  effectiveGapSide: number;
  effectiveGapFront: number;
  socialDistance: number;
  rows: number;
  desksPerRowMax: number;
  capacity: number;
  placements: DeskPlacement[];
  /** Room axis used as placement Y (m). */
  layoutRoomAlong: number;
  /** Room axis used as placement X (m). */
  layoutRoomAcross: number;
  orientationLabel: string;
  summaryText: string;
  explanation: string;
}

export interface ClassroomSpacingFieldErrors {
  form?: string;
  socialDistance?: string;
  areaLength?: string;
  areaWidth?: string;
  deskLength?: string;
  deskWidth?: string;
  gapSide?: string;
  gapFront?: string;
}

export function createDefaultInput(): ClassroomSpacingInput {
  return {
    mode: 'rectangular',
    socialDistance: '2',
    areaLength: '8',
    areaWidth: '6',
    deskLength: '0.6',
    deskWidth: '0.5',
    gapSide: '0.7',
    gapFront: '1',
  };
}

export function createEmptyInput(): ClassroomSpacingInput {
  return createDefaultInput();
}

export function createBlankInput(): ClassroomSpacingInput {
  return {
    mode: 'rectangular',
    socialDistance: '',
    areaLength: '',
    areaWidth: '',
    deskLength: '',
    deskWidth: '',
    gapSide: '',
    gapFront: '',
  };
}
