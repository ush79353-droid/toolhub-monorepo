/**
 * Drone Flight Time — pure engine (no React / HTTP / Mongo).
 * Units: Ah, A, V, Wh, kg, W/kg, minutes ↔ hours.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type AmpDrawSource,
  type DroneFlightResult,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function calculateUsableBatteryCapacity(
  capacityAh: number,
  dischargePercent: number
): number {
  return clean(capacityAh * (dischargePercent / 100));
}

export function calculateBatteryEnergy(
  capacityAh: number,
  voltageV: number
): number {
  return clean(capacityAh * voltageV);
}

export function calculateUsableBatteryEnergy(
  batteryEnergyWh: number,
  dischargePercent: number
): number {
  return clean(batteryEnergyWh * (dischargePercent / 100));
}

/** Average A from usable Ah and measured flight duration (minutes). */
export function calculateAverageAmpDrawFromFlight(
  usableCapacityAh: number,
  flightMin: number
): number {
  if (!(flightMin > 0) || !(usableCapacityAh >= 0)) return NaN;
  const hours = flightMin / 60;
  return clean(usableCapacityAh / hours);
}

/** Weight-based estimate: A = (AUW × W/kg) / V */
export function calculateAverageAmpDrawFromWeight(
  auwKg: number,
  powerWPerKg: number,
  voltageV: number
): number {
  if (!(voltageV > 0) || !(auwKg > 0) || !(powerWPerKg > 0)) return NaN;
  const powerW = auwKg * powerWPerKg;
  return clean(powerW / voltageV);
}

export function calculateEstimatedFlightTimeMin(
  usableCapacityAh: number,
  averageAmpDrawA: number
): number {
  if (!(averageAmpDrawA > 0)) return NaN;
  const hours = usableCapacityAh / averageAmpDrawA;
  return clean(hours * 60);
}

export function calculateEstimatedEnergyConsumption(
  averageAmpDrawA: number,
  voltageV: number,
  flightMin: number
): number {
  if (!(averageAmpDrawA >= 0) || !(voltageV >= 0) || !(flightMin > 0)) {
    return NaN;
  }
  return clean(averageAmpDrawA * voltageV * (flightMin / 60));
}

export function formatFlightTime(min: number): string {
  if (!Number.isFinite(min)) return '—';
  return `${Number(min.toPrecision(6))} min`;
}

export function formatBatteryCapacity(ah: number): string {
  if (!Number.isFinite(ah)) return '—';
  return `${Number(ah.toPrecision(6))} Ah`;
}

export function formatCurrent(a: number): string {
  if (!Number.isFinite(a)) return '—';
  return `${Number(a.toPrecision(6))} A`;
}

export function formatEnergy(wh: number): string {
  if (!Number.isFinite(wh)) return '—';
  return `${Number(wh.toPrecision(6))} Wh`;
}

export function generateDroneFlightResult(opts: {
  capacityAh: number;
  dischargePercent: number;
  voltageV: number;
  auwKg: number | null;
  measuredFlightMin: number | null;
  powerWPerKg: number | null;
}): DroneFlightResult {
  const usableCapacityAh = calculateUsableBatteryCapacity(
    opts.capacityAh,
    opts.dischargePercent
  );
  const batteryEnergyWh = calculateBatteryEnergy(
    opts.capacityAh,
    opts.voltageV
  );
  const usableEnergyWh = calculateUsableBatteryEnergy(
    batteryEnergyWh,
    opts.dischargePercent
  );

  let ampDrawSource: AmpDrawSource = 'none';
  let averageAmpDrawA: number | null = null;
  let estimatedPowerW: number | null = null;
  let explanation: string;

  if (opts.measuredFlightMin != null && opts.measuredFlightMin > 0) {
    averageAmpDrawA = calculateAverageAmpDrawFromFlight(
      usableCapacityAh,
      opts.measuredFlightMin
    );
    ampDrawSource = 'measured-flight';
    explanation =
      'Average amp draw from usable capacity ÷ measured flight hours (priority over weight estimate).';
  } else if (
    opts.auwKg != null &&
    opts.auwKg > 0 &&
    opts.powerWPerKg != null &&
    opts.powerWPerKg > 0 &&
    opts.voltageV > 0
  ) {
    estimatedPowerW = clean(opts.auwKg * opts.powerWPerKg);
    averageAmpDrawA = calculateAverageAmpDrawFromWeight(
      opts.auwKg,
      opts.powerWPerKg,
      opts.voltageV
    );
    ampDrawSource = 'weight-estimate';
    explanation = `Weight-based estimate: power ≈ ${estimatedPowerW} W (AUW × W/kg), then A = W ÷ V.`;
  } else {
    explanation =
      'Enter a measured flight time (min), or AUW plus estimated W/kg, to compute average amp draw and endurance.';
  }

  let estimatedFlightMin: number | null = null;
  let estimatedEnergyWh: number | null = null;

  if (averageAmpDrawA != null && Number.isFinite(averageAmpDrawA) && averageAmpDrawA > 0) {
    estimatedFlightMin = calculateEstimatedFlightTimeMin(
      usableCapacityAh,
      averageAmpDrawA
    );
    if (estimatedFlightMin != null && Number.isFinite(estimatedFlightMin)) {
      estimatedEnergyWh = calculateEstimatedEnergyConsumption(
        averageAmpDrawA,
        opts.voltageV,
        estimatedFlightMin
      );
    }
  }

  const summaryText = [
    'Drone Flight Time Calculator',
    `Usable capacity: ${formatBatteryCapacity(usableCapacityAh)}`,
    `Battery energy: ${formatEnergy(batteryEnergyWh)}`,
    averageAmpDrawA != null
      ? `Avg amp draw: ${formatCurrent(averageAmpDrawA)} (${ampDrawSource})`
      : 'Avg amp draw: —',
    estimatedFlightMin != null
      ? `Estimated flight: ${formatFlightTime(estimatedFlightMin)}`
      : 'Estimated flight: —',
  ].join('\n');

  return {
    ampDrawSource,
    usableCapacityAh,
    batteryEnergyWh,
    usableEnergyWh,
    averageAmpDrawA:
      averageAmpDrawA != null && Number.isFinite(averageAmpDrawA)
        ? averageAmpDrawA
        : null,
    estimatedFlightMin:
      estimatedFlightMin != null && Number.isFinite(estimatedFlightMin)
        ? estimatedFlightMin
        : null,
    estimatedEnergyWh:
      estimatedEnergyWh != null && Number.isFinite(estimatedEnergyWh)
        ? estimatedEnergyWh
        : null,
    estimatedPowerW,
    displayUsableAh: formatBatteryCapacity(usableCapacityAh),
    displayAmpDraw:
      averageAmpDrawA != null && Number.isFinite(averageAmpDrawA)
        ? formatCurrent(averageAmpDrawA)
        : '—',
    displayFlightMin:
      estimatedFlightMin != null && Number.isFinite(estimatedFlightMin)
        ? formatFlightTime(estimatedFlightMin)
        : '—',
    displayEnergyWh: formatEnergy(batteryEnergyWh),
    displayUsableEnergyWh: formatEnergy(usableEnergyWh),
    displayEnergyUseWh:
      estimatedEnergyWh != null && Number.isFinite(estimatedEnergyWh)
        ? formatEnergy(estimatedEnergyWh)
        : '—',
    explanation,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DroneFlightResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
