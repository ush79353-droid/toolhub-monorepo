/**
 * Preliminary boiler size (minimum kW) worksheet.
 *
 * Educational model aligned to Omni’s published FAQ fixture
 * (3-bed / 2-bath modern combi → ~18–19 kW minimum):
 *
 *   heatingKw = (4 + 4 × bedrooms) × insulationFactor
 *   combi DHW ≈ 12 + 3.5 × bathrooms
 *   combi minimum = max(heatingKw, dhwKw)
 *   heat-only / system minimum = heatingKw + 3 (cylinder reheat allowance)
 *
 * Insulation factors (property age radios):
 *   pre-1900 poorly insulated  1.50
 *   1920–30s some              1.35
 *   1950–80s moderate          1.20
 *   1990s reasonable           1.00
 *   2000+ well insulated       0.85
 *
 * Sources:
 * - Omni Calculator Boiler Size (FAQ / method narrative)
 *   https://www.omnicalculator.com/construction/boiler-size
 *
 * Not a substitute for a heat-loss survey or MCS / installer sizing.
 */

import type {
  BoilerSizeResult,
  BoilerType,
  PropertyAge,
} from './types';

export const INSULATION_FACTOR: Record<PropertyAge, number> = {
  pre1900: 1.5,
  '1920s': 1.35,
  '1950s': 1.2,
  '1990s': 1.0,
  '2000s': 0.85,
};

export const PROPERTY_AGE_LABELS: Record<PropertyAge, string> = {
  pre1900: 'Pre-1900 (poorly insulated)',
  '1920s': '1920–30s (some insulation)',
  '1950s': '1950–80s (moderate insulation)',
  '1990s': '1990s (reasonably insulated)',
  '2000s': '2000+ (well insulated)',
};

export const BOILER_TYPE_LABELS: Record<BoilerType, string> = {
  combi: 'Combi',
  heatOnly: 'Heat only',
  system: 'System',
};

export const SOURCE_NOTE =
  'Preliminary estimate: heating ≈ (4 + 4×bedrooms)×insulation factor; combi also takes max with DHW ≈ 12 + 3.5×bathrooms. Heat-only/system add 3 kW cylinder allowance. Tuned to Omni’s modern 3-bed/2-bath ≈18–19 kW FAQ.';

export const DISCLAIMER =
  'Preliminary educational estimate only — not final HVAC heat-loss sizing. Choose a slightly larger boiler than the minimum and consult a qualified heating engineer.';

export function heatingLoadKw(
  bedrooms: number,
  age: PropertyAge,
): number {
  if (!(bedrooms >= 0) || !Number.isFinite(bedrooms)) {
    throw new Error('Invalid bedroom count');
  }
  return (4 + 4 * bedrooms) * INSULATION_FACTOR[age];
}

export function combiDhwKw(bathrooms: number): number {
  if (!(bathrooms >= 0) || !Number.isFinite(bathrooms)) {
    throw new Error('Invalid bathroom count');
  }
  return 12 + 3.5 * bathrooms;
}

export function calculateBoilerSize(input: {
  boilerType: BoilerType;
  propertyAge: PropertyAge;
  bedrooms: number;
  bathrooms: number;
}): BoilerSizeResult {
  const heatingKw = heatingLoadKw(input.bedrooms, input.propertyAge);
  let dhwKw: number | null = null;
  let minimumKw: number;

  if (input.boilerType === 'combi') {
    dhwKw = combiDhwKw(input.bathrooms);
    minimumKw = Math.max(heatingKw, dhwKw);
  } else {
    minimumKw = heatingKw + 3;
  }

  const rounded = Math.round(minimumKw * 10) / 10;

  return {
    boilerType: input.boilerType,
    propertyAge: input.propertyAge,
    heatingKw: Math.round(heatingKw * 10) / 10,
    dhwKw: dhwKw == null ? null : Math.round(dhwKw * 10) / 10,
    minimumKw: rounded,
    formattedMinimum: `${rounded.toFixed(1)} kW`,
    interpretation: `Minimum ${BOILER_TYPE_LABELS[input.boilerType].toLowerCase()} output ≈ ${rounded.toFixed(1)} kW for a ${PROPERTY_AGE_LABELS[input.propertyAge].toLowerCase()} property (${input.bedrooms} bed${input.boilerType === 'combi' ? `, ${input.bathrooms} bath` : ''}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
