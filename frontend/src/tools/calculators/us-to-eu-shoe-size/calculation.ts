/**
 * Thin US↔EU façade over shared shoe-size-conversion chart engine.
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

export function convertUSMenToEU(usSize: number): number | null {
  const found = findAdultBySystem('us-men', usSize);
  return found ? found.entry.eu : null;
}

export function convertUSWomenToEU(usSize: number): number | null {
  const found = findAdultBySystem('us-women', usSize);
  return found ? found.entry.eu : null;
}

export function convertEUToUSMen(euSize: number): number | null {
  const found = findAdultBySystem('eu', euSize);
  return found ? found.entry.usMen : null;
}

export function convertEUToUSWomen(euSize: number): number | null {
  const found = findAdultBySystem('eu', euSize);
  return found ? found.entry.usWomen : null;
}

export function convertChildUSToEU(usSize: number): number | null {
  const found = findChildBySystem('us-child', usSize);
  return found ? found.entry.euChild : null;
}

export function convertChildEUToUS(euSize: number): number | null {
  const found = findChildBySystem('eu-child', euSize);
  return found ? found.entry.usChild : null;
}

export function formatResultSummary(
  result: ShoeSizeResult,
  pageUrl: string
): string {
  const lines = [
    'US to EU Shoe Size Converter — Omega Calculators',
    '',
    `Category: ${result.category === 'adult' ? 'Adult' : 'Child'}`,
    `Source: ${result.sourceSystem} = ${result.sourceValue}`,
  ];

  if (result.adult) {
    lines.push(
      `US/CA Men: ${formatShoeSize(result.adult.usMen)}`,
      `US/CA/AU Women: ${formatShoeSize(result.adult.usWomen)}`,
      `EU: ${formatShoeSize(result.adult.eu)}`,
      `UK / AU Men: ${formatShoeSize(result.adult.uk)}`,
      `JP / CM: ${formatShoeSize(result.adult.jpCm)}`,
      `Foot length: ${fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm / ${fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in (${fmt(result.footLengthMm, 1)} mm)`
    );
  }
  if (result.child) {
    lines.push(
      `Band: ${BAND_LABELS[result.child.band]}`,
      `US Child/Youth: ${formatShoeSize(result.child.usChild)}`,
      `EU Child: ${formatShoeSize(result.child.euChild)}`,
      `UK Child: ${formatShoeSize(result.child.ukChild)}`,
      `Foot length: ${fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm / ${fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in`
    );
  }

  lines.push('', MODEL_NOTE, DISCLAIMER, '', CHART_SOURCE, '', pageUrl);
  return lines.join('\n');
}

export function primarySizeLabel(
  category: ShoeCategory,
  result: ShoeSizeResult | null
): string {
  if (!result) return '—';
  if (category === 'adult' && result.adult) {
    return `US Men ${formatShoeSize(result.adult.usMen)} / Women ${formatShoeSize(result.adult.usWomen)} ↔ EU ${formatShoeSize(result.adult.eu)}`;
  }
  if (category === 'child' && result.child) {
    return `US ${formatShoeSize(result.child.usChild)} ↔ EU ${formatShoeSize(result.child.euChild)} (${BAND_LABELS[result.child.band]})`;
  }
  return '—';
}
