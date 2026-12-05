/**
 * US to UK Shoe Size — focused UI over Omega shoe chart v1 (shared with
 * shoe-size-conversion). Adult/child charts stay separate.
 * AU men’s labels share the UK men’s column on this chart.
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

export const MODEL_NOTE =
  'Conversions use Omega shoe chart v1 (Mondopoint-style foot length with published US/UK/EU/JP retail equivalences). AU men share the UK men’s column on this chart. Brands and lasts vary — treat labels as approximate.';

export const DISCLAIMER =
  'Shoe sizes can vary between manufacturers and brands. These conversions are approximate and should be used as a general sizing guide.';

/** Default: Adult US Men 9 → UK 8.5 / Women 10.5 on Omega chart. */
export function createEmptyInput(): ShoeSizeInput {
  return {
    category: 'adult',
    sourceSystem: 'us-men',
    sourceValue: '9',
  };
}

export function createBlankInput(): ShoeSizeInput {
  return {
    category: 'adult',
    sourceSystem: 'us-men',
    sourceValue: '',
  };
}

export function createEmptyChildInput(): ShoeSizeInput {
  return {
    category: 'child',
    sourceSystem: 'us-child',
    sourceValue: '12',
  };
}
