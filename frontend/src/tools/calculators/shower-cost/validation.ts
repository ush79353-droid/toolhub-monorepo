import {
  calculateShowerCost,
  normalizeShowerFrequency,
  normalizeWaterPrice,
  toCelsius,
  toLitersPerMinute,
  toMinutes,
} from './calculation';
import {
  type ShowerCostFieldErrors,
  type ShowerCostInput,
  type ShowerCostResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Enter ${label}.` };
    return { value: null };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) return { value: null, error: `${label} must be a number.` };
  if (n < 0) return { value: null, error: `${label} cannot be negative.` };
  return { value: n };
}

function parseNonNegInt(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const base = parseNonNeg(raw, label, required);
  if (base.error || base.value === null) return base;
  if (!Number.isInteger(base.value)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return base;
}

export function evaluateShowerCost(input: ShowerCostInput): {
  errors: ShowerCostFieldErrors;
  result: ShowerCostResult | null;
} {
  const errors: ShowerCostFieldErrors = {};

  const people = parseNonNegInt(input.people, 'people in household', true);
  if (people.error) errors.people = people.error;

  const duration = parseNonNeg(input.duration, 'shower duration', true);
  if (duration.error) errors.duration = duration.error;

  const showers = parseNonNeg(
    input.showersPerPerson,
    'showers per person',
    true
  );
  if (showers.error) errors.showersPerPerson = showers.error;

  const flow = parseNonNeg(input.flowRate, 'flow rate', true);
  if (flow.error) errors.flowRate = flow.error;

  const waterPrice = parseNonNeg(input.waterPrice, 'water price', true);
  if (waterPrice.error) errors.waterPrice = waterPrice.error;

  let wwPrice = 0;
  if (input.includeWastewater) {
    const ww = parseNonNeg(input.wastewaterPrice, 'wastewater price', true);
    if (ww.error) errors.wastewaterPrice = ww.error;
    else if (ww.value != null) wwPrice = ww.value;
  }

  const energyPrice = parseNonNeg(input.energyPrice, 'energy price', true);
  if (energyPrice.error) errors.energyPrice = energyPrice.error;

  const inlet = parseNonNeg(input.inletTemp, 'inlet temperature', true);
  if (inlet.error) errors.inletTemp = inlet.error;

  const shower = parseNonNeg(input.showerTemp, 'shower temperature', true);
  if (shower.error) errors.showerTemp = shower.error;

  let efficiencyFraction = 0.9;
  let heatPumpCOP = 3;
  if (input.heaterType === 'heat-pump') {
    const cop = parseNonNeg(input.heatPumpCOP, 'heat pump COP', true);
    if (cop.error) errors.heatPumpCOP = cop.error;
    else if (cop.value != null && !(cop.value > 0)) {
      errors.heatPumpCOP = 'COP must be greater than zero.';
    } else if (cop.value != null) heatPumpCOP = cop.value;
  } else {
    const eff = parseNonNeg(input.heaterEfficiency, 'heater efficiency', true);
    if (eff.error) errors.heaterEfficiency = eff.error;
    else if (eff.value != null && !(eff.value > 0)) {
      errors.heaterEfficiency = 'Efficiency must be greater than zero.';
    } else if (eff.value != null && eff.value > 100) {
      errors.heaterEfficiency = 'Efficiency cannot exceed 100%.';
    } else if (eff.value != null) efficiencyFraction = eff.value / 100;
  }

  let altDuration = 0;
  let altShowers = 0;
  let altFlow = 0;
  if (input.compareEnabled) {
    const ad = parseNonNeg(input.altDuration, 'alternative duration', true);
    if (ad.error) errors.altDuration = ad.error;
    else if (ad.value != null) altDuration = ad.value;

    const as_ = parseNonNeg(
      input.altShowersPerPerson,
      'alternative showers per person',
      true
    );
    if (as_.error) errors.altShowersPerPerson = as_.error;
    else if (as_.value != null) altShowers = as_.value;

    const af = parseNonNeg(input.altFlowRate, 'alternative flow rate', true);
    if (af.error) errors.altFlowRate = af.error;
    else if (af.value != null) altFlow = af.value;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (
    people.value == null ||
    duration.value == null ||
    showers.value == null ||
    flow.value == null ||
    waterPrice.value == null ||
    energyPrice.value == null ||
    inlet.value == null ||
    shower.value == null
  ) {
    return { errors, result: null };
  }

  try {
    const result = calculateShowerCost({
      people: people.value,
      durationMinutes: toMinutes(duration.value, input.durationUnit),
      showersPerPersonPerDay: normalizeShowerFrequency(
        showers.value,
        input.frequencyUnit
      ),
      flowLpm: toLitersPerMinute(flow.value, input.flowUnit),
      waterPricePerL: normalizeWaterPrice(
        waterPrice.value,
        input.waterPriceUnit
      ),
      wastewaterPricePerL: input.includeWastewater
        ? normalizeWaterPrice(wwPrice, input.wastewaterPriceUnit)
        : 0,
      energyPricePerKwh: energyPrice.value,
      heaterType: input.heaterType,
      efficiencyFraction,
      heatPumpCOP,
      inletC: toCelsius(inlet.value, input.tempUnit),
      showerC: toCelsius(shower.value, input.tempUnit),
      currency: input.currency,
      compareEnabled: input.compareEnabled,
      altDurationMinutes: toMinutes(altDuration, input.altDurationUnit),
      altShowersPerPersonPerDay: normalizeShowerFrequency(
        altShowers,
        input.altFrequencyUnit
      ),
      altFlowLpm: toLitersPerMinute(altFlow, input.altFlowUnit),
    });
    return { errors, result };
  } catch {
    return {
      errors: { form: 'Could not calculate with the current inputs.' },
      result: null,
    };
  }
}
