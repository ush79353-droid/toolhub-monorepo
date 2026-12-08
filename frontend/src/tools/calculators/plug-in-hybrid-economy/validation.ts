import { calculatePlugInHybridEconomy } from './calculation';
import type {
  PlugInHybridEconomyFieldErrors,
  PlugInHybridEconomyInput,
  PlugInHybridEconomyResult,
} from './types';

function num(
  raw: string,
  field: keyof PlugInHybridEconomyInput,
  errors: PlugInHybridEconomyFieldErrors,
  opts?: { allowZero?: boolean; optional?: boolean },
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts?.optional) return null;
    errors[field] = 'Enter a value.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[field] = 'Enter a valid number.';
    return null;
  }
  if (opts?.allowZero ? n < 0 : n <= 0) {
    errors[field] = opts?.allowZero
      ? 'Cannot be negative.'
      : 'Must be greater than 0.';
    return null;
  }
  return n;
}

export function validatePlugInHybridEconomyInput(
  input: PlugInHybridEconomyInput,
): {
  errors: PlugInHybridEconomyFieldErrors;
  result: PlugInHybridEconomyResult | null;
} {
  const errors: PlugInHybridEconomyFieldErrors = {};

  const rangeKm = num(input.rangeKm, 'rangeKm', errors);
  const kwhPer100Mi = num(input.kwhPer100Mi, 'kwhPer100Mi', errors);
  const l100GasOnly = num(input.l100GasOnly, 'l100GasOnly', errors);
  const shortTripKm = num(input.shortTripKm, 'shortTripKm', errors, {
    allowZero: true,
  });
  const shortTripsPerMonth = num(
    input.shortTripsPerMonth,
    'shortTripsPerMonth',
    errors,
    { allowZero: true },
  );
  const longTripKm = num(input.longTripKm, 'longTripKm', errors, {
    allowZero: true,
  });
  const longTripsPerMonth = num(
    input.longTripsPerMonth,
    'longTripsPerMonth',
    errors,
    { allowZero: true },
  );
  const gasPricePkrPerL = num(input.gasPricePkrPerL, 'gasPricePkrPerL', errors, {
    allowZero: true,
  });
  const electricityPkrPerKwh = num(
    input.electricityPkrPerKwh,
    'electricityPkrPerKwh',
    errors,
    { allowZero: true },
  );
  const regularL100 = num(input.regularL100, 'regularL100', errors);

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const totalTrips =
    (shortTripsPerMonth ?? 0) + (longTripsPerMonth ?? 0);
  if (totalTrips <= 0) {
    errors.form = 'Enter at least one trip per month.';
    return { errors, result: null };
  }

  let phevCostPkr: number | undefined;
  let regularCostPkr: number | undefined;
  let chargingStationPkr: number | undefined;
  let incentivesPkr: number | undefined;

  if (input.showPayback) {
    phevCostPkr =
      num(input.phevCostPkr, 'phevCostPkr', errors, { allowZero: true }) ??
      undefined;
    regularCostPkr =
      num(input.regularCostPkr, 'regularCostPkr', errors, {
        allowZero: true,
      }) ?? undefined;
    chargingStationPkr =
      num(input.chargingStationPkr, 'chargingStationPkr', errors, {
        allowZero: true,
      }) ?? 0;
    incentivesPkr =
      num(input.incentivesPkr, 'incentivesPkr', errors, { allowZero: true }) ??
      0;
    if (Object.keys(errors).length > 0) {
      return { errors, result: null };
    }
  }

  return {
    errors,
    result: calculatePlugInHybridEconomy({
      rangeKm: rangeKm!,
      kwhPer100Mi: kwhPer100Mi!,
      l100GasOnly: l100GasOnly!,
      shortTripKm: shortTripKm!,
      shortTripsPerMonth: shortTripsPerMonth!,
      longTripKm: longTripKm!,
      longTripsPerMonth: longTripsPerMonth!,
      gasPricePkrPerL: gasPricePkrPerL!,
      electricityPkrPerKwh: electricityPkrPerKwh!,
      regularL100: regularL100!,
      phevCostPkr,
      regularCostPkr,
      chargingStationPkr,
      incentivesPkr,
    }),
  };
}
