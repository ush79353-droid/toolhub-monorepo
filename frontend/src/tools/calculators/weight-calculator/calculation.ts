/**
 * Weight / mass conversion engine (kilogram base).
 */

import { formatMass } from '../weight-converter/calculation';
import {
  DISCLAIMER,
  MODEL_NOTE,
  WEIGHT_UNIT_BY_ID,
  WEIGHT_UNITS,
  type WeightInput,
  type WeightResult,
  type WeightUnitId,
} from './types';

export { formatMass };
export { WEIGHT_UNITS, WEIGHT_UNIT_BY_ID };

export function getSupportedWeightUnits() {
  return WEIGHT_UNITS;
}

export function getConversionFactor(unit: WeightUnitId): number {
  const def = WEIGHT_UNIT_BY_ID[unit];
  if (!def) throw new Error('The selected unit is not supported.');
  return def.kilogramsPerUnit;
}

export function convertToBaseUnit(value: number, unit: WeightUnitId): number {
  return value * getConversionFactor(unit);
}

export function convertFromBaseUnit(
  kilograms: number,
  unit: WeightUnitId,
): number {
  return kilograms / getConversionFactor(unit);
}

export function convertWeight(
  value: number,
  from: WeightUnitId,
  to: WeightUnitId,
): number {
  if (from === to) return value;
  return convertFromBaseUnit(convertToBaseUnit(value, from), to);
}

/** Factor: multiply source value by this to get destination value. */
export function sourceToDestFactor(
  from: WeightUnitId,
  to: WeightUnitId,
): number {
  return getConversionFactor(from) / getConversionFactor(to);
}

export function formatWeightResult(value: number): string {
  return formatMass(value);
}

export function swapWeightUnits(input: WeightInput): WeightInput {
  return {
    ...input,
    fromUnit: input.toUnit,
    toUnit: input.fromUnit,
  };
}

export function calculateWeight(input: WeightInput): WeightResult {
  const value = Number(input.value.trim());
  if (!Number.isFinite(value)) {
    throw new Error('Please enter a valid weight value.');
  }

  const from = WEIGHT_UNIT_BY_ID[input.fromUnit];
  const to = WEIGHT_UNIT_BY_ID[input.toUnit];
  if (!from) throw new Error('Please select a source unit.');
  if (!to) throw new Error('Please select a destination unit.');

  const kilograms = convertToBaseUnit(value, input.fromUnit);
  const outputValue = convertFromBaseUnit(kilograms, input.toUnit);
  const conversionFactor = sourceToDestFactor(input.fromUnit, input.toUnit);
  const outputFormatted = formatWeightResult(outputValue);
  const factorFormatted = formatWeightResult(conversionFactor);

  const primaryValue = `${outputFormatted} ${to.symbol}`;
  const primaryLabel = `${formatWeightResult(value)} ${from.symbol} =`;
  const formula = `${formatWeightResult(value)} ${from.symbol} × (${formatWeightResult(from.kilogramsPerUnit)} kg/${from.symbol}) ÷ (${formatWeightResult(to.kilogramsPerUnit)} kg/${to.symbol})`;

  const breakdown = [
    `Original value: ${formatWeightResult(value)}`,
    `From: ${from.label}`,
    `To: ${to.label}`,
    `Conversion factor: ${factorFormatted}`,
    `Result: ${primaryValue}`,
    `In kilograms: ${formatWeightResult(kilograms)} kg`,
  ].join('\n');

  const summaryText = [
    'Weight Calculator — Omega Calculators',
    '',
    `${formatWeightResult(value)} ${from.label} = ${outputFormatted} ${to.label}`,
    '',
    breakdown,
    '',
    MODEL_NOTE,
    DISCLAIMER,
  ].join('\n');

  return {
    inputValue: value,
    fromUnit: input.fromUnit,
    toUnit: input.toUnit,
    fromLabel: from.label,
    toLabel: to.label,
    fromSymbol: from.symbol,
    toSymbol: to.symbol,
    outputValue,
    outputFormatted,
    kilograms,
    conversionFactor,
    factorFormatted,
    formula,
    primaryLabel,
    primaryValue,
    breakdown,
    summaryText,
  };
}
