import { CUSTOM_INGREDIENT_ID, findIngredient } from './ingredients';
import {
  DENSITY_UNIT_OPTIONS,
  G_PER_ML_PER_DENSITY_UNIT,
  GRAMS_PER_MASS_UNIT,
  MASS_UNIT_OPTIONS,
  ML_PER_VOLUME_UNIT,
  QUART_STANDARD_OPTIONS,
  VOLUME_UNIT_OPTIONS,
  type DensityUnit,
  type MassUnit,
  type OtherUnitRow,
  type QuartsToPoundsInput,
  type QuartsToPoundsResult,
  type VolumeUnit,
} from './types';

function unitLabel(
  options: readonly { value: string; label: string }[],
  value: string
): string {
  return options.find((o) => o.value === value)?.label ?? value;
}

/** Readable measure display without ugly trailing zeros. */
export function formatMeasure(value: number): string {
  if (!Number.isFinite(value)) return '';
  if (Object.is(value, -0) || value === 0) return '0';
  const abs = Math.abs(value);
  let digits = 12;
  if (abs >= 1_000_000) digits = 4;
  else if (abs >= 1) digits = 12;
  else if (abs >= 1e-6) digits = 14;
  else digits = 18;
  const rounded = Number(value.toFixed(digits));
  return String(rounded);
}

export function densityToGPerMl(value: number, unit: DensityUnit): number {
  return value * G_PER_ML_PER_DENSITY_UNIT[unit];
}

export function gPerMlToDensity(gPerMl: number, unit: DensityUnit): number {
  return gPerMl / G_PER_ML_PER_DENSITY_UNIT[unit];
}

export function volumeToMl(value: number, unit: VolumeUnit): number {
  return value * ML_PER_VOLUME_UNIT[unit];
}

export function mlToVolume(ml: number, unit: VolumeUnit): number {
  return ml / ML_PER_VOLUME_UNIT[unit];
}

export function massToGrams(value: number, unit: MassUnit): number {
  return value * GRAMS_PER_MASS_UNIT[unit];
}

export function gramsToMass(grams: number, unit: MassUnit): number {
  return grams / GRAMS_PER_MASS_UNIT[unit];
}

export function resolveDensityGPerMl(input: QuartsToPoundsInput): number | null {
  if (input.densityValue === null || !Number.isFinite(input.densityValue)) return null;
  if (input.densityValue <= 0) return null;
  return densityToGPerMl(input.densityValue, input.densityUnit);
}

function otherVolumeUnits(ml: number): readonly OtherUnitRow[] {
  return [
    { unit: 'mL', label: 'Milliliters (mL)', value: ml },
    { unit: 'L', label: 'Liters (L)', value: mlToVolume(ml, 'L') },
    { unit: 'US cup', label: 'US liquid cups', value: mlToVolume(ml, 'usCup') },
    { unit: 'US pt', label: 'US liquid pints', value: mlToVolume(ml, 'usPint') },
    {
      unit: 'US qt',
      label: 'US liquid quarts',
      value: mlToVolume(ml, 'usLiquidQt'),
    },
    {
      unit: 'Imp. qt',
      label: 'Imperial liquid quarts',
      value: mlToVolume(ml, 'imperialQt'),
    },
    {
      unit: 'US dry qt',
      label: 'US dry quarts',
      value: mlToVolume(ml, 'usDryQt'),
    },
    {
      unit: 'US gal',
      label: 'US liquid gallons',
      value: mlToVolume(ml, 'usGallon'),
    },
  ];
}

function otherMassUnits(massG: number): readonly OtherUnitRow[] {
  return [
    { unit: 'g', label: 'Grams (g)', value: massG },
    { unit: 'kg', label: 'Kilograms (kg)', value: gramsToMass(massG, 'kg') },
    { unit: 'oz', label: 'Ounces (oz)', value: gramsToMass(massG, 'oz') },
    { unit: 'lb', label: 'Pounds (lb)', value: gramsToMass(massG, 'lb') },
  ];
}

export function calculateQuartsToPounds(input: QuartsToPoundsInput): QuartsToPoundsResult {
  const densityGPerMl = resolveDensityGPerMl(input)!;
  let volumeMl: number;
  let massG: number;

  if (input.source === 'volume') {
    volumeMl = volumeToMl(input.volume!, input.volumeUnit);
    massG = volumeMl * densityGPerMl;
  } else {
    massG = massToGrams(input.mass!, input.massUnit);
    volumeMl = massG / densityGPerMl;
  }

  const ingredient =
    input.ingredientId === CUSTOM_INGREDIENT_ID
      ? undefined
      : findIngredient(input.ingredientId);

  return {
    source: input.source,
    ingredientId: input.ingredientId,
    ingredientName: ingredient?.name ?? 'Custom ingredient',
    densityGPerMl,
    densityApproximate: ingredient?.approximate ?? true,
    quartStandard: input.quartStandard,
    volumeMl,
    massG,
    volume: mlToVolume(volumeMl, input.volumeUnit),
    volumeUnit: input.volumeUnit,
    mass: gramsToMass(massG, input.massUnit),
    massUnit: input.massUnit,
    otherVolumeUnits: otherVolumeUnits(volumeMl),
    otherMassUnits: otherMassUnits(massG),
  };
}

/** Multi-line copy/share text for CalculatorActionsBar. */
export function formatResultSummary(
  toolTitle: string,
  input: QuartsToPoundsInput,
  result: QuartsToPoundsResult | null,
  pageUrl: string
): string {
  if (
    !result ||
    !Number.isFinite(result.volume) ||
    !Number.isFinite(result.mass) ||
    !Number.isFinite(result.densityGPerMl)
  ) {
    return '';
  }

  const volLabel = unitLabel(VOLUME_UNIT_OPTIONS, result.volumeUnit);
  const massLabel = unitLabel(MASS_UNIT_OPTIONS, result.massUnit);
  const standardLabel = unitLabel(QUART_STANDARD_OPTIONS, result.quartStandard);

  const lines = [
    `${toolTitle} | Omega Calculators`,
    `Ingredient: ${result.ingredientName}`,
    `Quart standard: ${standardLabel}`,
  ];

  if (input.source === 'volume' && input.volume != null && Number.isFinite(input.volume)) {
    lines.push(`Volume: ${formatMeasure(input.volume)} ${volLabel}`);
  } else if (input.source === 'mass' && input.mass != null && Number.isFinite(input.mass)) {
    lines.push(`Mass: ${formatMeasure(input.mass)} ${massLabel}`);
  }

  if (input.densityValue != null && Number.isFinite(input.densityValue)) {
    const densityUnit =
      DENSITY_UNIT_OPTIONS.find((o) => o.value === input.densityUnit)?.label ??
      input.densityUnit;
    lines.push(
      `Density: ${formatMeasure(input.densityValue)} ${densityUnit}${
        result.densityApproximate ? ' (approx.)' : ''
      }`
    );
  }

  lines.push(
    `Conversion: ${formatMeasure(result.volume)} ${volLabel} ≈ ${formatMeasure(result.mass)} ${massLabel}`
  );

  const url = pageUrl.trim();
  if (url) lines.push(url);
  return lines.join('\n');
}
