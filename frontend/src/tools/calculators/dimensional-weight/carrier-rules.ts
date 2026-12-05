/**
 * Illustrative / configurable carrier dimensional-weight factors.
 * Not guaranteed current tariff rules — verify with the carrier.
 */

export type CarrierId = 'ups' | 'fedex' | 'usps';
export type UnitSystem = 'metric' | 'imperial';

export interface CarrierRule {
  id: CarrierId;
  label: string;
  /** Factor for in³ → lb (illustrative default). */
  factorImperial: number;
  /** Factor for cm³ → kg (illustrative default). */
  factorMetric: number;
  /** Round billable/dim weight up to whole unit when true. */
  roundUp: boolean;
  /**
   * USPS-style: dim weight only when longest side (inches) exceeds this,
   * or when any side > threshold. null = always compute dim weight.
   */
  minLongestSideInchesForDim: number | null;
  notes: string;
}

export const CARRIER_RULES: readonly CarrierRule[] = [
  {
    id: 'ups',
    label: 'UPS',
    factorImperial: 139,
    factorMetric: 5000,
    roundUp: true,
    minLongestSideInchesForDim: null,
    notes:
      'Illustrative domestic divisor 139 (in³/lb) / 5000 (cm³/kg). Service and country rules vary.',
  },
  {
    id: 'fedex',
    label: 'FedEx',
    factorImperial: 139,
    factorMetric: 5000,
    roundUp: true,
    minLongestSideInchesForDim: null,
    notes:
      'Illustrative divisor 139 (in³/lb) / 5000 (cm³/kg). Not universal across all FedEx services.',
  },
  {
    id: 'usps',
    label: 'USPS',
    factorImperial: 166,
    factorMetric: 6000,
    roundUp: true,
    minLongestSideInchesForDim: 12,
    notes:
      'Illustrative Priority Mail–style divisor 166 (in³/lb). Dimensional weight is not applied to every USPS product; eligibility uses a longest-side > 12 in educational gate here.',
  },
];

export function carrierById(id: CarrierId): CarrierRule {
  return CARRIER_RULES.find((c) => c.id === id) ?? CARRIER_RULES[0]!;
}
