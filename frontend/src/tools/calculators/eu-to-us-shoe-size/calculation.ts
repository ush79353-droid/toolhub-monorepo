/**
 * Thin EU↔US façade over shared shoe-size-conversion chart engine.
 * Always convert from the original source — never chain rounded outputs.
 */

import {
  convertMmToLength,
  convertShoeSize,
  findAdultBySystem,
  findChildBySystem,
  formatShoeSize,
  fmt,
  getDisplayValue,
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

export function convertEUToUSMen(euSize: number): number | null {
  const found = findAdultBySystem('eu', euSize);
  return found ? found.entry.usMen : null;
}

export function convertEUToUSWomen(euSize: number): number | null {
  const found = findAdultBySystem('eu', euSize);
  return found ? found.entry.usWomen : null;
}

export function convertUSMenToEU(usSize: number): number | null {
  const found = findAdultBySystem('us-men', usSize);
  return found ? found.entry.eu : null;
}

export function convertUSWomenToEU(usSize: number): number | null {
  const found = findAdultBySystem('us-women', usSize);
  return found ? found.entry.eu : null;
}

export function convertChildEUToUS(euSize: number): number | null {
  const found = findChildBySystem('eu-child', euSize);
  return found ? found.entry.usChild : null;
}

export function convertChildUSToEU(usSize: number): number | null {
  const found = findChildBySystem('us-child', usSize);
  return found ? found.entry.euChild : null;
}

export function formatResultSummary(
  result: ShoeSizeResult,
  pageUrl: string
): string {
  const lines = [
    'EU to US Shoe Size Calculator — Omega Calculators',
    '',
    `Category: ${result.category === 'adult' ? 'Adult' : 'Child'}`,
    `Source: ${result.sourceSystem} = ${result.sourceValue}`,
  ];

  if (result.adult) {
    lines.push(
      `EU: ${formatShoeSize(result.adult.eu)}`,
      `US/CA Men: ${formatShoeSize(result.adult.usMen)}`,
      `US/CA Women: ${formatShoeSize(result.adult.usWomen)}`,
      `UK / AU Men: ${formatShoeSize(result.adult.uk)}`,
      `JP / CM: ${formatShoeSize(result.adult.jpCm)}`,
      `Foot length: ${fmt(result.footLengthMm, 1)} mm (${fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm / ${fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in)`
    );
  }
  if (result.child) {
    lines.push(
      `Band: ${BAND_LABELS[result.child.band]}`,
      `EU Child: ${formatShoeSize(result.child.euChild)}`,
      `US Child/Youth: ${formatShoeSize(result.child.usChild)}`,
      `UK Child: ${formatShoeSize(result.child.ukChild)}`,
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
    return `EU ${formatShoeSize(result.adult.eu)} ↔ US Men ${formatShoeSize(result.adult.usMen)} / Women ${formatShoeSize(result.adult.usWomen)}`;
  }
  if (category === 'child' && result.child) {
    return `EU ${formatShoeSize(result.child.euChild)} ↔ US ${formatShoeSize(result.child.usChild)} (${BAND_LABELS[result.child.band]})`;
  }
  return '—';
}
