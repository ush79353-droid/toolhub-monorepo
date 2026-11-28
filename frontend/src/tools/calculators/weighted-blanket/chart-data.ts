/**
 * Commercial weighted blanket chart — same conversion as the calculator.
 */

import { convertKgToLb, fmt, getCommercialSizes } from './calculation';
import type { BlanketCommercialSize } from './types';

export const WEIGHTED_BLANKET_COMMERCIAL_CHART: readonly BlanketCommercialSize[] =
  getCommercialSizes();

export const PERCENT_GUIDANCE_CHART: readonly {
  label: string;
  percent: number;
  note: string;
}[] = [
  {
    label: 'Light',
    percent: 7,
    note: 'Gentler starting feel for many shoppers',
  },
  {
    label: 'Standard',
    percent: 10,
    note: 'Common retail shopping guideline (not medical)',
  },
  {
    label: 'Heavier',
    percent: 12,
    note: 'More load — comfort and removability first',
  },
];

export const BODY_WEIGHT_EXAMPLES: readonly {
  bodyKg: number;
  at10Kg: number;
  at10Lb: string;
}[] = [60, 70, 80, 100].map((bodyKg) => {
  const at10Kg = bodyKg * 0.1;
  return {
    bodyKg,
    at10Kg,
    at10Lb: `${fmt(convertKgToLb(at10Kg), 2)} lb`,
  };
});
