/**
 * Glycemic Index classification (glucose = 100).
 *
 * Bands (University of Sydney / International tables convention):
 * - Low ≤ 55
 * - Medium 56–69
 * - High ≥ 70
 *
 * GI is a food property from measured tables — not computed from serving size.
 */

import type { GiBand, GiFood, GlycemicIndexResult } from './types';
import { findFoodById } from './foods';

export function classifyGi(gi: number): { band: GiBand; bandLabel: string } {
  if (gi <= 55) return { band: 'low', bandLabel: 'Low GI' };
  if (gi <= 69) return { band: 'medium', bandLabel: 'Mid-range GI' };
  return { band: 'high', bandLabel: 'High GI' };
}

export function resultForFood(food: GiFood): GlycemicIndexResult {
  const { band, bandLabel } = classifyGi(food.gi);
  return {
    food,
    band,
    bandLabel,
    disclaimer:
      'Educational GI lookup from curated International Tables extracts — not an exhaustive database and not medical advice. Values vary by preparation and brand.',
  };
}

export function resultForFoodId(id: string): GlycemicIndexResult | null {
  const food = findFoodById(id);
  if (!food) return null;
  return resultForFood(food);
}
