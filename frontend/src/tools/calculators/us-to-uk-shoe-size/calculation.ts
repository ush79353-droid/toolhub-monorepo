/**
 * Thin US↔UK façade over shared shoe-size-conversion chart engine.
 * Always convert from the original source — never chain rounded outputs.
 * AU men ≡ UK men on Omega chart v1.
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

export function convertUSMenToUK(usSize: number): number | null {
  const found = findAdultBySystem('us-men', usSize);
  return found ? found.entry.uk : null;
}

export function convertUSWomenToUK(usSize: number): number | null {
  const found = findAdultBySystem('us-women', usSize);
  return found ? found.entry.uk : null;
}

export function convertUKToUSMen(ukSize: number): number | null {
  const found = findAdultBySystem('uk', ukSize);
  return found ? found.entry.usMen : null;
}

export function convertUKToUSWomen(ukSize: number): number | null {
  const found = findAdultBySystem('uk', ukSize);
  return found ? found.entry.usWomen : null;
}

/** AU men share the UK men’s column on this chart. */
export function convertAUMenToUK(auMenSize: number): number | null {
  const found = findAdultBySystem('uk', auMenSize);
  return found ? found.entry.uk : null;
}

export function convertUKToAUMen(ukSize: number): number | null {
  return convertAUMenToUK(ukSize);
}

export function convertChildUSToUK(usSize: number): number | null {
  const found = findChildBySystem('us-child', usSize);
  return found ? found.entry.ukChild : null;
}

export function convertChildUKToUS(ukSize: number): number | null {
  const found = findChildBySystem('uk-child', ukSize);
  return found ? found.entry.usChild : null;
}

export function formatResultSummary(
  result: ShoeSizeResult,
  pageUrl: string
): string {
  const lines = [
    'US to UK Shoe Size Converter — Omega Calculators',
    '',
    `Category: ${result.category === 'adult' ? 'Adult' : 'Child'}`,
    `Source: ${result.sourceSystem} = ${result.sourceValue}`,
  ];

  if (result.adult) {
    lines.push(
      `US/CA Men: ${formatShoeSize(result.adult.usMen)}`,
      `US/CA/AU Women: ${formatShoeSize(result.adult.usWomen)}`,
      `AU men / UK: ${formatShoeSize(result.adult.uk)}`,
      `EU: ${formatShoeSize(result.adult.eu)}`,
      `JP / CM: ${formatShoeSize(result.adult.jpCm)}`,
      `Foot length: ${fmt(convertMmToLength(result.footLengthMm, 'cm'), 2)} cm / ${fmt(convertMmToLength(result.footLengthMm, 'in'), 2)} in (${fmt(result.footLengthMm, 1)} mm)`
    );
  }
  if (result.child) {
    lines.push(
      `Band: ${BAND_LABELS[result.child.band]}`,
      `US Child/Youth: ${formatShoeSize(result.child.usChild)}`,
      `UK Child: ${formatShoeSize(result.child.ukChild)}`,
      `EU Child: ${formatShoeSize(result.child.euChild)}`,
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
    return `US Men ${formatShoeSize(result.adult.usMen)} / Women ${formatShoeSize(result.adult.usWomen)} ↔ UK ${formatShoeSize(result.adult.uk)}`;
  }
  if (category === 'child' && result.child) {
    return `US ${formatShoeSize(result.child.usChild)} ↔ UK ${formatShoeSize(result.child.ukChild)} (${BAND_LABELS[result.child.band]})`;
  }
  return '—';
}
