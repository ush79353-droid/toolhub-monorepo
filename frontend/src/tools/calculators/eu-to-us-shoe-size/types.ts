/**
 * EU to US Shoe Size — focused UI over Omega shoe chart v1 (shared with
 * shoe-size-conversion). Adult/child charts stay separate.
 */

import type {
  ShoeCategory,
  ShoeSizeFieldErrors,
  ShoeSizeInput,
  ShoeSizeResult,
  ShoeSizeSystem,
} from '../shoe-size-conversion/types';

export type {
  ShoeCategory,
  ShoeSizeFieldErrors,
  ShoeSizeInput,
  ShoeSizeResult,
  ShoeSizeSystem,
};

export type FootLengthUnit = 'mm' | 'cm' | 'in';

export const MODEL_NOTE =
  'Conversions use Omega shoe chart v1 (Mondopoint-style foot length with published US/UK/EU/JP retail equivalences). Brands and lasts vary — treat labels as approximate.';

export const DISCLAIMER =
  'Educational sizing helper only—not a substitute for brand-specific fit charts or professional fitting.';

/** Default: Adult EU 42 → US Men 9 / Women 10.5 on Omega chart. */
export function createEmptyInput(): ShoeSizeInput {
  return {
    category: 'adult',
    sourceSystem: 'eu',
    sourceValue: '42',
  };
}

export function createBlankInput(): ShoeSizeInput {
  return {
    category: 'adult',
    sourceSystem: 'eu',
    sourceValue: '',
  };
}

export function createEmptyChildInput(): ShoeSizeInput {
  return {
    category: 'child',
    sourceSystem: 'eu-child',
    sourceValue: '30',
  };
}
