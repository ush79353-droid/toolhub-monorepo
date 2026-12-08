import {
  KWH_PER_GALLON_EQ,
  KM_PER_MI,
  L_PER_US_GAL,
  kmToMi,
  l100ToMpg,
  mpgToL100,
  round2,
} from './presets';
import type { PlugInHybridEconomyResult } from './types';

const DISCLAIMER =
  'Estimates use Omni’s PHEV trip-split model (EPA 33.7 kWh/gal equivalent). Local efficiency and tariffs vary.';

export interface PlugInHybridEconomyNums {
  rangeKm: number;
  kwhPer100Mi: number;
  l100GasOnly: number;
  shortTripKm: number;
  shortTripsPerMonth: number;
  longTripKm: number;
  longTripsPerMonth: number;
  gasPricePkrPerL: number;
  electricityPkrPerKwh: number;
  regularL100: number;
  phevCostPkr?: number;
  regularCostPkr?: number;
  chargingStationPkr?: number;
  incentivesPkr?: number;
}

/**
 * Omni PHEV economy equations (imperial internally), metric/PKR I/O.
 * your_mpg = miles / (gas_gal + battery_kWh/33.7)
 */
export function calculatePlugInHybridEconomy(
  n: PlugInHybridEconomyNums,
): PlugInHybridEconomyResult {
  const shortMi = kmToMi(n.shortTripKm) * n.shortTripsPerMonth;
  const longMi = kmToMi(n.longTripKm) * n.longTripsPerMonth;
  const totalMi = shortMi + longMi;
  const rangeMi = kmToMi(n.rangeKm);

  const onBatteryMi = shortMi + n.longTripsPerMonth * rangeMi;
  const onGasMi = Math.max(0, totalMi - onBatteryMi);

  const mpgGas = l100ToMpg(n.l100GasOnly);
  const mpgRegular = l100ToMpg(n.regularL100);

  const gasGallonsPhev = onGasMi / mpgGas;
  const batteryKwh = (onBatteryMi * n.kwhPer100Mi) / 100;
  const denom = gasGallonsPhev + batteryKwh / KWH_PER_GALLON_EQ;
  const yourMpg = denom > 0 ? totalMi / denom : 0;
  const yourL100 = yourMpg > 0 ? mpgToL100(yourMpg) : 0;

  const gasPricePerGal = n.gasPricePkrPerL * L_PER_US_GAL;
  const partGas = gasPricePerGal * gasGallonsPhev;
  const partElec = batteryKwh * n.electricityPkrPerKwh;
  const costPhev = partGas + partElec;
  const costRegular = gasPricePerGal * (totalMi / mpgRegular);
  const savings = costRegular - costPhev;

  let paybackMonths: number | null = null;
  if (
    n.phevCostPkr != null &&
    n.regularCostPkr != null &&
    Number.isFinite(n.phevCostPkr) &&
    Number.isFinite(n.regularCostPkr) &&
    savings > 0
  ) {
    const extra =
      n.phevCostPkr -
      n.regularCostPkr +
      (n.chargingStationPkr ?? 0) -
      (n.incentivesPkr ?? 0);
    paybackMonths = round2(extra / savings);
  }

  return {
    batteryKmPerMonth: round2(onBatteryMi * KM_PER_MI),
    gasKmPerMonth: round2(onGasMi * KM_PER_MI),
    totalKmPerMonth: round2(totalMi * KM_PER_MI),
    yourL100: round2(yourL100),
    yourMpg: round2(yourMpg),
    phevMonthlyCostPkr: round2(costPhev),
    regularMonthlyCostPkr: round2(costRegular),
    monthlySavingsPkr: round2(savings),
    paybackMonths,
    interpretation: `PHEV ~${round2(yourL100)} L/100 km blended; ~${round2(savings)} PKR/month vs the regular car at your tariffs.`,
    disclaimer: DISCLAIMER,
  };
}
