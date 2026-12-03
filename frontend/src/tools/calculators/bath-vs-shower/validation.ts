import {
  calculateBathVsShower,
  calculateBathWaterFromFill,
  toCelsius,
  toLiters,
  toLitersPerMinute,
  toMinutes,
} from './calculation';
import {
  type BathVsShowerFieldErrors,
  type BathVsShowerInput,
  type BathVsShowerResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim();
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

export function evaluateBathVsShower(input: BathVsShowerInput): {
  errors: BathVsShowerFieldErrors;
  result: BathVsShowerResult | null;
} {
  const errors: BathVsShowerFieldErrors = {};

  const flowRaw = parseNonNeg(input.flowRate, 'flow rate', true);
  if (flowRaw.error) errors.flowRate = flowRaw.error;

  const dur = parseNonNeg(input.duration, 'shower duration', true);
  if (dur.error) errors.duration = dur.error;

  const sTemp = parseNonNeg(input.showerTemp, 'shower temperature', true);
  if (sTemp.error) errors.showerTemp = sTemp.error;

  const sFreq = parseNonNeg(input.showersPerWeek, 'showers per week', true);
  if (sFreq.error) errors.showersPerWeek = sFreq.error;
  else if (sFreq.value != null && sFreq.value > 70) {
    errors.showersPerWeek = 'Showers per week seems too large.';
  }

  const bTemp = parseNonNeg(input.bathTemp, 'bath temperature', true);
  if (bTemp.error) errors.bathTemp = bTemp.error;

  const bFreq = parseNonNeg(input.bathsPerWeek, 'baths per week', true);
  if (bFreq.error) errors.bathsPerWeek = bFreq.error;
  else if (bFreq.value != null && bFreq.value > 70) {
    errors.bathsPerWeek = 'Baths per week seems too large.';
  }

  let bathVolumeL = 0;
  if (input.bathVolumeMode === 'direct') {
    const vol = parseNonNeg(input.bathVolume, 'bath water volume', true);
    if (vol.error) errors.bathVolume = vol.error;
    else if (vol.value != null) {
      bathVolumeL = toLiters(vol.value, input.volumeUnit);
    }
  } else {
    const cap = parseNonNeg(input.bathCapacity, 'bathtub capacity', true);
    const fill = parseNonNeg(input.fillPercent, 'fill percentage', true);
    if (cap.error) errors.bathCapacity = cap.error;
    if (fill.error) errors.fillPercent = fill.error;
    else if (fill.value != null && fill.value > 100) {
      errors.fillPercent = 'Fill percentage cannot exceed 100%.';
    }
    if (
      !cap.error &&
      !fill.error &&
      cap.value != null &&
      fill.value != null
    ) {
      try {
        bathVolumeL = calculateBathWaterFromFill(
          toLiters(cap.value, input.volumeUnit),
          fill.value
        );
      } catch {
        errors.bathCapacity = 'Invalid bath fill inputs.';
      }
    }
  }

  const waterP = parseNonNeg(input.waterPricePerM3, 'water price', true);
  if (waterP.error) errors.waterPricePerM3 = waterP.error;

  const inlet = parseNonNeg(input.inletTemp, 'inlet temperature', true);
  if (inlet.error) errors.inletTemp = inlet.error;

  const eff = parseNonNeg(input.heaterEfficiency, 'heater efficiency', true);
  if (eff.error) errors.heaterEfficiency = eff.error;
  else if (eff.value != null && (eff.value <= 0 || eff.value > 100)) {
    errors.heaterEfficiency = 'Efficiency must be greater than 0% and at most 100%.';
  }

  const cop = parseNonNeg(input.heatPumpCOP, 'heat pump COP', true);
  if (cop.error) errors.heatPumpCOP = cop.error;
  else if (
    input.heaterType === 'heat-pump' &&
    cop.value != null &&
    !(cop.value > 0)
  ) {
    errors.heatPumpCOP = 'COP must be greater than zero.';
  }

  const elec = parseNonNeg(
    input.electricityPricePerKwh,
    'electricity price',
    true
  );
  if (elec.error) errors.electricityPricePerKwh = elec.error;

  const gas = parseNonNeg(input.gasPricePerKwh, 'gas price', true);
  if (gas.error) errors.gasPricePerKwh = gas.error;

  const eEm = parseNonNeg(
    input.electricEmissionsKgPerKwh,
    'electric emissions factor',
    false
  );
  if (eEm.error) errors.electricEmissionsKgPerKwh = eEm.error;

  const gEm = parseNonNeg(
    input.gasEmissionsKgPerKwh,
    'gas emissions factor',
    false
  );
  if (gEm.error) errors.gasEmissionsKgPerKwh = gEm.error;

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    flowRaw.value == null ||
    dur.value == null ||
    sTemp.value == null ||
    sFreq.value == null ||
    bTemp.value == null ||
    bFreq.value == null ||
    waterP.value == null ||
    inlet.value == null ||
    eff.value == null ||
    cop.value == null ||
    elec.value == null ||
    gas.value == null
  ) {
    return { errors, result: null };
  }

  const flowUsed = toLitersPerMinute(flowRaw.value, input.flowUnit);

  try {
    const result = calculateBathVsShower({
      period: input.period,
      currency: input.currency,
      flowRateLpm: flowUsed,
      durationMinutes: toMinutes(dur.value, input.durationUnit),
      showerTempC: toCelsius(sTemp.value, input.showerTempUnit),
      showersPerWeek: sFreq.value,
      bathVolumeL,
      bathTempC: toCelsius(bTemp.value, input.bathTempUnit),
      bathsPerWeek: bFreq.value,
      waterPricePerM3: waterP.value,
      inletTempC: toCelsius(inlet.value, input.inletTempUnit),
      heaterType: input.heaterType,
      heaterEfficiencyFraction: eff.value / 100,
      heatPumpCOP: cop.value,
      electricityPricePerKwh: elec.value,
      gasPricePerKwh: gas.value,
      electricEmissionsKgPerKwh: eEm.value,
      gasEmissionsKgPerKwh: gEm.value,
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
