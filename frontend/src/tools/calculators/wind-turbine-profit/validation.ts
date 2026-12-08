import {
  calculateWindTurbineProfit,
  dailyKwhFromWind,
} from './calculation';
import type {
  WindTurbineProfitFieldErrors,
  WindTurbineProfitInput,
  WindTurbineProfitResult,
} from './types';

function num(
  raw: string,
  field: keyof WindTurbineProfitInput,
  errors: WindTurbineProfitFieldErrors,
  opts?: { allowZero?: boolean },
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[field] = 'Enter a value.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || (opts?.allowZero ? n < 0 : n <= 0)) {
    errors[field] = opts?.allowZero
      ? 'Cannot be negative.'
      : 'Must be greater than 0.';
    return null;
  }
  return n;
}

export function validateWindTurbineProfitInput(
  input: WindTurbineProfitInput,
): {
  errors: WindTurbineProfitFieldErrors;
  result: WindTurbineProfitResult | null;
} {
  const errors: WindTurbineProfitFieldErrors = {};
  const price = num(
    input.electricityPricePkrPerKwh,
    'electricityPricePkrPerKwh',
    errors,
    { allowZero: true },
  );
  const cost = num(input.turbineCostPkrPerDay, 'turbineCostPkrPerDay', errors, {
    allowZero: true,
  });

  let generated: number | null = null;
  if (input.knowGeneratedPower) {
    generated = num(
      input.generatedPowerKwhPerDay,
      'generatedPowerKwhPerDay',
      errors,
      { allowZero: true },
    );
  } else {
    const area = num(input.airflowAreaM2, 'airflowAreaM2', errors);
    const wind = num(input.windSpeedMs, 'windSpeedMs', errors);
    const eff = num(input.efficiencyPct, 'efficiencyPct', errors, {
      allowZero: true,
    });
    const density = num(input.airDensity, 'airDensity', errors);
    if (
      area != null &&
      wind != null &&
      eff != null &&
      density != null
    ) {
      generated = dailyKwhFromWind({
        airflowAreaM2: area,
        airDensity: density,
        windSpeedMs: wind,
        efficiencyPct: eff,
      });
    }
  }

  if (Object.keys(errors).length > 0 || generated == null || price == null || cost == null) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateWindTurbineProfit({
      generatedPowerKwhPerDay: generated,
      electricityPricePkrPerKwh: price,
      turbineCostPkrPerDay: cost,
    }),
  };
}
