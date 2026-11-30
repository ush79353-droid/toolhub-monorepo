/**
 * Reference chart rows — same formulas as the calculator (mm internal).
 */

import {
  calculateOvalTablecloth,
  calculateRectangularTablecloth,
  calculateRoundTablecloth,
  calculateSquareTablecloth,
  convertLengthToMm,
  fmt,
} from './calculation';
import type { TableShape } from './types';
import { DROP_PRESETS_MM } from './types';

export interface ChartRow {
  shape: TableShape;
  tableLabel: string;
  casualLabel: string;
  formalLabel: string;
  casualDropMm: number;
  formalDropMm: number;
  note: string;
}

function rectLabel(lengthMm: number, widthMm: number, dropMm: number): string {
  const r = calculateRectangularTablecloth(lengthMm, widthMm, dropMm);
  return `${fmt(r.lengthMm / 10, 0)} × ${fmt(r.widthMm / 10, 0)} cm`;
}

function squareLabel(sideMm: number, dropMm: number): string {
  const r = calculateSquareTablecloth(sideMm, dropMm);
  return `${fmt(r.sideMm / 10, 0)} × ${fmt(r.sideMm / 10, 0)} cm`;
}

function roundLabel(diameterMm: number, dropMm: number): string {
  const r = calculateRoundTablecloth(diameterMm, dropMm);
  return `${fmt(r.diameterMm / 10, 0)} cm ⌀`;
}

function ovalLabel(lengthMm: number, widthMm: number, dropMm: number): string {
  const r = calculateOvalTablecloth(lengthMm, widthMm, dropMm);
  return `${fmt(r.lengthMm / 10, 0)} × ${fmt(r.widthMm / 10, 0)} cm oval`;
}

const short = DROP_PRESETS_MM.short;
const formal = DROP_PRESETS_MM.formal;

/** Common dining / banquet table sizes (cm → mm). */
export const TABLECLOTH_SIZE_CHART: readonly ChartRow[] = [
  {
    shape: 'rectangle',
    tableLabel: '180 × 90 cm',
    casualLabel: rectLabel(
      convertLengthToMm(180, 'cm'),
      convertLengthToMm(90, 'cm'),
      short,
    ),
    formalLabel: rectLabel(
      convertLengthToMm(180, 'cm'),
      convertLengthToMm(90, 'cm'),
      formal,
    ),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Typical 6-seat dining table',
  },
  {
    shape: 'rectangle',
    tableLabel: '244 × 91 cm (8 ft)',
    casualLabel: rectLabel(
      convertLengthToMm(244, 'cm'),
      convertLengthToMm(91, 'cm'),
      short,
    ),
    formalLabel: rectLabel(
      convertLengthToMm(244, 'cm'),
      convertLengthToMm(91, 'cm'),
      formal,
    ),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Banquet / conference',
  },
  {
    shape: 'square',
    tableLabel: '100 × 100 cm',
    casualLabel: squareLabel(convertLengthToMm(100, 'cm'), short),
    formalLabel: squareLabel(convertLengthToMm(100, 'cm'), formal),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Small square dining',
  },
  {
    shape: 'square',
    tableLabel: '120 × 120 cm',
    casualLabel: squareLabel(convertLengthToMm(120, 'cm'), short),
    formalLabel: squareLabel(convertLengthToMm(120, 'cm'), formal),
    casualDropMm: short,
    formalDropMm: formal,
    note: '4-seat square',
  },
  {
    shape: 'round',
    tableLabel: '122 cm ⌀ (48 in)',
    casualLabel: roundLabel(convertLengthToMm(48, 'in'), short),
    formalLabel: roundLabel(convertLengthToMm(48, 'in'), formal),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Common round dining',
  },
  {
    shape: 'round',
    tableLabel: '152 cm ⌀ (60 in)',
    casualLabel: roundLabel(convertLengthToMm(60, 'in'), short),
    formalLabel: roundLabel(convertLengthToMm(60, 'in'), formal),
    casualDropMm: short,
    formalDropMm: formal,
    note: '6–8 seat round',
  },
  {
    shape: 'round',
    tableLabel: '183 cm ⌀ (72 in)',
    casualLabel: roundLabel(convertLengthToMm(72, 'in'), short),
    formalLabel: roundLabel(convertLengthToMm(72, 'in'), formal),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Large round / wedding',
  },
  {
    shape: 'oval',
    tableLabel: '180 × 100 cm',
    casualLabel: ovalLabel(
      convertLengthToMm(180, 'cm'),
      convertLengthToMm(100, 'cm'),
      short,
    ),
    formalLabel: ovalLabel(
      convertLengthToMm(180, 'cm'),
      convertLengthToMm(100, 'cm'),
      formal,
    ),
    casualDropMm: short,
    formalDropMm: formal,
    note: 'Oval bounding approx.',
  },
];
