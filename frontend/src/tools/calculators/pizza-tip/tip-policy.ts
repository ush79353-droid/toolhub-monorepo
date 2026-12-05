/**
 * Documented pizza tip recommendation policy (guidelines, not mandates).
 *
 * Base tip % by perceived service quality. Delivery adds a fixed boost so
 * drivers are recognized separately from dine-in / pickup service quality.
 */

export type ServiceQuality =
  | 'poor'
  | 'fair'
  | 'good'
  | 'very-good'
  | 'excellent';

export const SERVICE_OPTIONS: readonly {
  id: ServiceQuality;
  label: string;
  basePercent: number;
}[] = [
  { id: 'poor', label: 'Poor', basePercent: 10 },
  { id: 'fair', label: 'Fair', basePercent: 12 },
  { id: 'good', label: 'Good', basePercent: 15 },
  { id: 'very-good', label: 'Very good', basePercent: 18 },
  { id: 'excellent', label: 'Excellent', basePercent: 20 },
] as const;

/** Extra percentage points when pizza is delivered (not pickup/dine-in). */
export const DELIVERY_TIP_BOOST_PERCENT = 3;

export function getRecommendedTipPercentage(
  service: ServiceQuality,
  delivered: boolean
): number {
  const row = SERVICE_OPTIONS.find((s) => s.id === service);
  if (!row) throw new Error('Unknown service quality');
  return row.basePercent + (delivered ? DELIVERY_TIP_BOOST_PERCENT : 0);
}

export function isServiceQuality(v: string): v is ServiceQuality {
  return SERVICE_OPTIONS.some((s) => s.id === v);
}
