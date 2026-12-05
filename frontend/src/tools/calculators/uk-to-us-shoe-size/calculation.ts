/**
 * Thin UK↔US façade over shared shoe-size-conversion chart engine.
 * Always convert from the original source — never chain rounded outputs.
 */

import {
  convertMmToLength,
  findAdultBySystem,
  findChildBySystem,
  formatShoeSize,
  fmt,
} from '../shoe-size-conversion/calculation';
import { BAND_LABELS, CHART_SOURCE } from '../shoe-size-conversion/chart-data';
import type {
  ShoeCategory,
  ShoeSizeResult,
  ShoeSizeSystem,
} from '../shoe-size-conversion/types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export {
  convertLengthToMm,
  convertMmToLength,
  convertShoeSize,
  formatShoeSize,
  fmt,
  getDisplayValue,
} from '../shoe-size-conversion/calculation';

export { BAND_LABELS, CHART_SOURCE };

export function convertUKToUSMen(ukSize: number): number | null {
  const found = findAdultBySystem('uk', ukSize);
  return found ? found.entry.usMen : null;
}

export function convertUKToUSWomen(ukSize: number): number | null {
  const found = findAdultBySystem('uk', ukSize);
  return found ? found.entry.usWomen : null;
}

export function convertUSMenToUK(usSize: number): number | null {
  const found = findAdultBySystem('us-men', usSize);
  return found ? found.entry.uk : null;
}

export function convertUSWomenToUK(usSize: number): number | null {
  const found = findAdultBySystem('us-women', usSize);
  return found ? found.entry.uk : null;
}

export function convertUKToEU(ukSize: number): number | null {
  const found = findAdultBySystem('uk', ukSize);
  return found ? found.entry.eu : null;
}

export function convertChildUKToUS(ukSize: number): number | null {
  const found = findChildBySystem('uk-child', ukSize);
  return found ? found.entry.usChild : null;
}

export function convertChildUSToUK(usSize: number): number | null {
  const found = findChildBySystem('us-child', usSize);
  return found ? found.entry.ukChild : null;
}

/** Korean Mondopoint-style labels ≈ foot length in mm. */
export function koreanFromFootMm(footLengthMm: number): number {
  return Math.round(footLengthMm);
}

export function formatResultSummary(
  result: ShoeSizeResult,
  pageUrl: string
): string {
  const lines = [
    'UK to US Shoe Size Converter — Omega Calculators',
    '',
    `Category: ${result.category === 'adult' ? 'Adult' : 'Child'}`,
    `Source: ${result.sourceSystem} = ${result.sourceValue}`,
  ];

  if (result.adult) {
    lines.push(
      `UK / AU Men: ${formatShoeSize(result.adult.uk)}`,
      `US/CA Men: ${formatShoeSize(result.adult.usMen)}`,
      `US/CA/AU Women: ${formatShoeSize(result.adult.usWomen)}`,
      `EU: ${formatShoeSize(result.adult.eu)}`,
      `MX / JP: ${formatShoeSize(result.adult.jpCm)}`,
      `Korean (mm): ${koreanFromFootMm(result.footLengthMm)}`,
      `Foot length: ${fmt(result.footLengthMm, 1)} mm (${fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm / ${fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in)`
    );
  }
  if (result.child) {
    lines.push(
      `Band: ${BAND_LABELS[result.child.band]}`,
      `UK Child: ${formatShoeSize(result.child.ukChild)}`,
      `US Child/Youth: ${formatShoeSize(result.child.usChild)}`,
      `EU Child: ${formatShoeSize(result.child.euChild)}`,
      `Korean (mm): ${koreanFromFootMm(result.footLengthMm)}`,
      `Foot length: ${fmt(result.footLengthMm, 1)} mm`
    );
  }

  lines.push('', MODEL_NOTE, DISCLAIMER, '', CHART_SOURCE, '', pageUrl);
  return lines.join('\n');
}

export function footSystemForUnit(
  unit: 'mm' | 'cm' | 'in'
): ShoeSizeSystem {
  if (unit === 'mm') return 'foot-mm';
  if (unit === 'cm') return 'foot-cm';
  return 'foot-in';
}

export function unitFromFootSystem(
  system: ShoeSizeSystem
): 'mm' | 'cm' | 'in' | null {
  if (system === 'foot-mm') return 'mm';
  if (system === 'foot-cm') return 'cm';
  if (system === 'foot-in') return 'in';
  return null;
}

export function primarySizeLabel(
  category: ShoeCategory,
  result: ShoeSizeResult | null
): string {
  if (!result) return '—';
  if (category === 'adult' && result.adult) {
    return `UK ${formatShoeSize(result.adult.uk)} ↔ US Men ${formatShoeSize(result.adult.usMen)} / Women ${formatShoeSize(result.adult.usWomen)}`;
  }
  if (category === 'child' && result.child) {
    return `UK ${formatShoeSize(result.child.ukChild)} ↔ US ${formatShoeSize(result.child.usChild)} (${BAND_LABELS[result.child.band]})`;
  }
  return '—';
}
