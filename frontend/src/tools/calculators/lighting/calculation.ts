/**
 * Pure lighting calculator engine — no React / Mongo / HTTP.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  AreaUnit,
  LengthUnit,
  LightingGrid,
  LightingInput,
  LightingResult,
} from './types';
import {
  AREA_UNIT_LABELS,
  BULB_EFFICACY_PRESETS,
  BULB_TYPE_LABELS,
  CM_PER_FT,
  CM_PER_IN,
  CM_PER_M,
  CM_PER_MM,
  CM_PER_YD,
  DAYS_PER_AVG_MONTH,
  DAYS_PER_YEAR,
  LIGHTING_TYPE_LABELS,
  LUX_PER_FC,
  SQFT_PER_SQM,
} from './types';

export function roundN(n: number, digits = 4): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function roundMoney(n: number): number {
  return roundN(n, 2);
}

export function convertLengthToCm(value: number, unit: LengthUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'mm':
      return value * CM_PER_MM;
    case 'cm':
      return value;
    case 'm':
      return value * CM_PER_M;
    case 'in':
      return value * CM_PER_IN;
    case 'ft':
      return value * CM_PER_FT;
    case 'yd':
      return value * CM_PER_YD;
    default:
      return NaN;
  }
}

export function convertLengthUnits(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  const cm = convertLengthToCm(value, from);
  if (!Number.isFinite(cm)) return NaN;
  switch (to) {
    case 'mm':
      return cm / CM_PER_MM;
    case 'cm':
      return cm;
    case 'm':
      return cm / CM_PER_M;
    case 'in':
      return cm / CM_PER_IN;
    case 'ft':
      return cm / CM_PER_FT;
    case 'yd':
      return cm / CM_PER_YD;
    default:
      return NaN;
  }
}

export function convertAreaToSqM(value: number, unit: AreaUnit): number {
  if (!Number.isFinite(value) || value < 0) return NaN;
  return unit === 'sqm' ? value : value / SQFT_PER_SQM;
}

export function convertAreaUnits(
  value: number,
  from: AreaUnit,
  to: AreaUnit
): number {
  const sqm = convertAreaToSqM(value, from);
  if (!Number.isFinite(sqm)) return NaN;
  return to === 'sqm' ? sqm : sqm * SQFT_PER_SQM;
}

export function calculateRoomArea(
  length: number,
  width: number,
  lengthUnit: LengthUnit,
  widthUnit: LengthUnit
): number {
  const lM = convertLengthUnits(length, lengthUnit, 'm');
  const wM = convertLengthUnits(width, widthUnit, 'm');
  if (!Number.isFinite(lM) || !Number.isFinite(wM) || lM < 0 || wM < 0) {
    return 0;
  }
  return roundN(lM * wM, 6);
}

export function convertLuxToFootCandles(lux: number): number {
  if (!Number.isFinite(lux)) return 0;
  return roundN(lux / LUX_PER_FC, 6);
}

export function convertFootCandlesToLux(fc: number): number {
  if (!Number.isFinite(fc)) return 0;
  return roundN(fc * LUX_PER_FC, 6);
}

export function calculateRequiredLumens(
  lux: number,
  areaM2: number
): number {
  if (!Number.isFinite(lux) || !Number.isFinite(areaM2)) return 0;
  if (lux < 0 || areaM2 <= 0) return 0;
  return roundN(lux * areaM2, 4);
}

export function calculateAdjustedLampLumens(
  targetLux: number,
  areaM2: number,
  uf: number,
  mf: number
): number {
  if (
    !Number.isFinite(targetLux) ||
    !Number.isFinite(areaM2) ||
    !Number.isFinite(uf) ||
    !Number.isFinite(mf)
  ) {
    return 0;
  }
  if (targetLux < 0 || areaM2 <= 0 || uf <= 0 || mf <= 0) return 0;
  return roundN((targetLux * areaM2) / (uf * mf), 4);
}

export function calculateLuminousEfficacy(
  lumens: number,
  watts: number
): number | null {
  if (!Number.isFinite(lumens) || !Number.isFinite(watts)) return null;
  if (lumens < 0 || watts <= 0) return null;
  return roundMoney(lumens / watts);
}

export function calculateBulbLumens(
  watts: number,
  efficacy: number
): number {
  if (!Number.isFinite(watts) || !Number.isFinite(efficacy)) return 0;
  if (watts < 0 || efficacy < 0) return 0;
  return roundN(watts * efficacy, 4);
}

export function calculateRequiredBulbs(
  requiredLampLumens: number,
  lumensPerBulb: number
): number {
  if (
    !Number.isFinite(requiredLampLumens) ||
    !Number.isFinite(lumensPerBulb) ||
    requiredLampLumens <= 0 ||
    lumensPerBulb <= 0
  ) {
    return 0;
  }
  return Math.ceil(requiredLampLumens / lumensPerBulb);
}

export function calculateInstalledLumens(
  bulbs: number,
  lumensPerBulb: number
): number {
  if (!Number.isFinite(bulbs) || !Number.isFinite(lumensPerBulb)) return 0;
  if (bulbs < 0 || lumensPerBulb < 0) return 0;
  return roundN(Math.floor(bulbs) * lumensPerBulb, 4);
}

export function calculateEstimatedIlluminance(
  bulbs: number,
  lumensPerBulb: number,
  areaM2: number,
  uf: number,
  mf: number
): number {
  if (
    !Number.isFinite(bulbs) ||
    !Number.isFinite(lumensPerBulb) ||
    !Number.isFinite(areaM2) ||
    !Number.isFinite(uf) ||
    !Number.isFinite(mf)
  ) {
    return 0;
  }
  if (areaM2 <= 0 || uf <= 0 || mf <= 0) return 0;
  return roundN(
    (Math.max(0, bulbs) * Math.max(0, lumensPerBulb) * uf * mf) / areaM2,
    4
  );
}

export function calculateTotalLightingPower(
  bulbs: number,
  wattsPerBulb: number
): number {
  if (!Number.isFinite(bulbs) || !Number.isFinite(wattsPerBulb)) return 0;
  return roundN(Math.max(0, bulbs) * Math.max(0, wattsPerBulb), 4);
}

export function calculateDailyEnergyConsumption(
  totalWatts: number,
  hoursPerDay: number
): number {
  if (!Number.isFinite(totalWatts) || !Number.isFinite(hoursPerDay)) return 0;
  if (totalWatts < 0 || hoursPerDay < 0) return 0;
  return roundN((totalWatts * hoursPerDay) / 1000, 6);
}

export function calculateMonthlyEnergyConsumption(
  dailyKwh: number,
  daysPerMonth: number
): number {
  return roundN(Math.max(0, dailyKwh) * Math.max(0, daysPerMonth), 6);
}

export function calculateAnnualEnergyConsumption(dailyKwh: number): number {
  return roundN(Math.max(0, dailyKwh) * DAYS_PER_YEAR, 6);
}

export function calculateDailyElectricityCost(
  dailyKwh: number,
  rate: number
): number {
  return roundMoney(Math.max(0, dailyKwh) * Math.max(0, rate));
}

export function calculateMonthlyElectricityCost(
  dailyCost: number,
  daysPerMonth: number
): number {
  return roundMoney(Math.max(0, dailyCost) * Math.max(0, daysPerMonth));
}

export function calculateAnnualElectricityCost(dailyCost: number): number {
  return roundMoney(Math.max(0, dailyCost) * DAYS_PER_YEAR);
}

/**
 * Deterministic grid: prefer aspect-ratio-aware cols ≈ sqrt(n * L/W).
 */
export function calculateLightingGrid(
  lengthCm: number,
  widthCm: number,
  bulbCount: number
): LightingGrid | null {
  if (
    !Number.isFinite(lengthCm) ||
    !Number.isFinite(widthCm) ||
    !Number.isFinite(bulbCount)
  ) {
    return null;
  }
  if (lengthCm <= 0 || widthCm <= 0 || bulbCount < 1) return null;
  const n = Math.floor(bulbCount);
  const aspect = lengthCm / widthCm;
  let cols = Math.max(1, Math.round(Math.sqrt(n * aspect)));
  cols = Math.min(n, Math.max(1, cols));
  let rows = Math.ceil(n / cols);
  // Adjust to cover exactly when possible without empty trailing
  while (cols * (rows - 1) >= n && rows > 1) rows -= 1;
  while (rows * cols < n) {
    if (lengthCm >= widthCm) cols += 1;
    else rows += 1;
  }
  // Prefer filling: reduce empty slots
  while (cols > 1 && rows * (cols - 1) >= n) cols -= 1;
  while (rows > 1 && (rows - 1) * cols >= n) rows -= 1;

  const spacingXCm = lengthCm / cols;
  const spacingYCm = widthCm / rows;
  return {
    rows,
    cols,
    spacingXCm: roundN(spacingXCm, 2),
    spacingYCm: roundN(spacingYCm, 2),
    marginXCm: roundN(spacingXCm / 2, 2),
    marginYCm: roundN(spacingYCm / 2, 2),
    lengthCm,
    widthCm,
    bulbCount: n,
  };
}

function parseNonNeg(raw: string): number {
  const t = raw.trim();
  if (t === '') return 0;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function calculateLighting(input: LightingInput): LightingResult {
  let areaM2 = 0;
  let lengthCm = 0;
  let widthCm = 0;

  if (input.areaSource === 'dimensions') {
    areaM2 = calculateRoomArea(
      parseNonNeg(input.length),
      parseNonNeg(input.width),
      input.lengthUnit,
      input.widthUnit
    );
    lengthCm = convertLengthToCm(
      parseNonNeg(input.length),
      input.lengthUnit
    );
    widthCm = convertLengthToCm(parseNonNeg(input.width), input.widthUnit);
  } else {
    areaM2 = convertAreaToSqM(parseNonNeg(input.area), input.areaUnit);
    // Approximate square room for layout when only area given
    const sideM = Math.sqrt(Math.max(0, areaM2));
    lengthCm = sideM * CM_PER_M;
    widthCm = sideM * CM_PER_M;
  }

  const targetRaw = parseNonNeg(input.targetIllum);
  const targetLux =
    input.illumUnit === 'fc'
      ? convertFootCandlesToLux(targetRaw)
      : targetRaw;

  const uf = input.showAdvanced
    ? parseNonNeg(input.utilizationFactor)
    : 1;
  const mf = input.showAdvanced
    ? parseNonNeg(input.maintenanceFactor)
    : 1;

  const requiredAreaLumens = calculateRequiredLumens(targetLux, areaM2);
  const requiredLampLumens = calculateAdjustedLampLumens(
    targetLux,
    areaM2,
    uf > 0 ? uf : 1,
    mf > 0 ? mf : 1
  );

  let lumensPerBulb = 0;
  const wattsPerBulb = parseNonNeg(input.wattsPerBulb);
  let efficacyLmPerW: number | null = null;

  if (input.bulbLumenMode === 'from-efficacy') {
    const efficacy = parseNonNeg(input.efficacy);
    lumensPerBulb = calculateBulbLumens(wattsPerBulb, efficacy);
    efficacyLmPerW = efficacy > 0 ? efficacy : null;
  } else {
    lumensPerBulb = parseNonNeg(input.lumensPerBulb);
    efficacyLmPerW = calculateLuminousEfficacy(lumensPerBulb, wattsPerBulb);
  }

  let bulbsRequired = 0;
  let installedLumens = 0;
  let estimatedLux = 0;

  if (input.mode === 'design') {
    bulbsRequired = calculateRequiredBulbs(requiredLampLumens, lumensPerBulb);
    installedLumens = calculateInstalledLumens(bulbsRequired, lumensPerBulb);
    estimatedLux = calculateEstimatedIlluminance(
      bulbsRequired,
      lumensPerBulb,
      areaM2,
      uf > 0 ? uf : 1,
      mf > 0 ? mf : 1
    );
  } else {
    bulbsRequired = Math.floor(parseNonNeg(input.reverseBulbs));
    installedLumens = calculateInstalledLumens(bulbsRequired, lumensPerBulb);
    estimatedLux = calculateEstimatedIlluminance(
      bulbsRequired,
      lumensPerBulb,
      areaM2,
      uf > 0 ? uf : 1,
      mf > 0 ? mf : 1
    );
  }

  const estimatedFc = convertLuxToFootCandles(estimatedLux);
  const totalPowerWatts = calculateTotalLightingPower(
    bulbsRequired,
    wattsPerBulb
  );

  const hours = parseNonNeg(input.hoursPerDay);
  const rate = parseNonNeg(input.electricityRate);
  const daysMonth = parseNonNeg(input.daysPerMonth) || DAYS_PER_AVG_MONTH;
  const dailyEnergyKwh = input.showEnergy
    ? calculateDailyEnergyConsumption(totalPowerWatts, hours)
    : 0;
  const monthlyEnergyKwh = input.showEnergy
    ? calculateMonthlyEnergyConsumption(dailyEnergyKwh, daysMonth)
    : 0;
  const annualEnergyKwh = input.showEnergy
    ? calculateAnnualEnergyConsumption(dailyEnergyKwh)
    : 0;
  const dailyElectricityCost = input.showEnergy
    ? calculateDailyElectricityCost(dailyEnergyKwh, rate)
    : 0;
  const monthlyElectricityCost = input.showEnergy
    ? calculateMonthlyElectricityCost(dailyElectricityCost, daysMonth)
    : 0;
  const annualElectricityCost = input.showEnergy
    ? calculateAnnualElectricityCost(dailyElectricityCost)
    : 0;

  const lumenSurplus = roundN(installedLumens - requiredLampLumens, 4);
  const grid =
    bulbsRequired > 0 && lengthCm > 0 && widthCm > 0
      ? calculateLightingGrid(lengthCm, widthCm, bulbsRequired)
      : null;

  const chartEfficacy = (
    Object.keys(BULB_EFFICACY_PRESETS) as (keyof typeof BULB_EFFICACY_PRESETS)[]
  ).map((k) => ({
    label: BULB_TYPE_LABELS[k],
    value: BULB_EFFICACY_PRESETS[k],
  }));

  const money = (n: number) => formatCurrencyValue(n, input.currency);
  const formulaSteps: string[] = [
    `Area = ${roundN(areaM2, 4)} m² (${AREA_UNIT_LABELS[input.areaUnit]} mode)`,
    `Target = ${roundN(targetLux, 2)} lux` +
      (input.illumUnit === 'fc' ? ` (from ${targetRaw} fc)` : ''),
    `Required area lumens = lux × area = ${requiredAreaLumens} lm`,
    `Lamp lumens (UF=${uf}, MF=${mf}) = ${requiredLampLumens} lm`,
  ];
  if (input.mode === 'design') {
    formulaSteps.push(
      `Bulbs = ⌈${requiredLampLumens} / ${lumensPerBulb}⌉ = ${bulbsRequired}`
    );
  } else {
    formulaSteps.push(
      `Estimated lux = (N × lm × UF × MF) / A = ${estimatedLux}`
    );
  }
  if (input.showEnergy) {
    formulaSteps.push(
      `Power ${totalPowerWatts} W · ${dailyEnergyKwh} kWh/day · ${money(dailyElectricityCost)}/day`
    );
  }

  const warnings = [
    'Illumination presets are planning examples, not universal code-compliance requirements.',
    'The lumen method is a simplified estimate — fixture photometrics, reflectance, and layout affect real lux.',
  ];
  if (input.showAdvanced && (uf < 1 || mf < 1)) {
    warnings.push(
      'UF and MF below 1 increase required lamp lumens to account for losses and depreciation.'
    );
  }

  const explanation =
    input.mode === 'design'
      ? `${LIGHTING_TYPE_LABELS[input.lightingType]}: about ${bulbsRequired} × ${BULB_TYPE_LABELS[input.bulbType]} bulbs (${roundN(lumensPerBulb, 0)} lm each) for ${roundN(areaM2, 2)} m² at ${roundN(targetLux, 0)} lux.`
      : `With ${bulbsRequired} bulbs × ${roundN(lumensPerBulb, 0)} lm, estimated average illuminance ≈ ${roundN(estimatedLux, 1)} lux (${roundN(estimatedFc, 2)} fc).`;

  return {
    mode: input.mode,
    currency: input.currency,
    breakdown: {
      roomAreaM2: areaM2,
      targetLux,
      requiredAreaLumens,
      requiredLampLumens,
      utilizationFactor: uf,
      maintenanceFactor: mf,
      lumensPerBulb,
      efficacyLmPerW,
      wattsPerBulb,
      bulbsRequired,
      installedLumens,
      estimatedLux,
      estimatedFc,
      totalPowerWatts,
      dailyEnergyKwh,
      monthlyEnergyKwh,
      annualEnergyKwh,
      dailyElectricityCost,
      monthlyElectricityCost,
      annualElectricityCost,
      lumenSurplus,
      grid,
      chartLumens: [
        { label: 'Required', value: requiredLampLumens },
        { label: 'Installed', value: installedLumens },
      ],
      chartEfficacy,
    },
    explanation,
    warnings,
    formulaSteps,
  };
}
