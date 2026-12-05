import { DISCLAIMER, MODEL_NOTE, type OxygenTankResult } from './types';
import { getTankConfiguration, type TankCode } from './tanks';

/** T = (P × CF) / F — minutes. */
export function calculateOxygenDurationMinutes(
  pressurePsi: number,
  conversionFactor: number,
  flowLpm: number
): number {
  if (!(conversionFactor > 0)) throw new Error('Invalid conversion factor');
  if (!(flowLpm > 0)) throw new Error('Invalid flow rate');
  if (!(pressurePsi >= 0) || !Number.isFinite(pressurePsi)) {
    throw new Error('Invalid pressure');
  }
  return (pressurePsi * conversionFactor) / flowLpm;
}

/**
 * Format minutes as hours/minutes. Rounds to nearest whole minute for display.
 * 60 → "1 hour"; 90 → "1 hour 30 minutes"; 280 → "4 hours 40 minutes".
 */
export function formatOxygenDuration(minutes: number): string {
  if (!Number.isFinite(minutes) || minutes <= 0) return '0 minutes';
  const total = Math.round(minutes);
  const h = Math.floor(total / 60);
  const m = total % 60;
  if (h === 0) return `${m} minute${m === 1 ? '' : 's'}`;
  if (m === 0) return `${h} hour${h === 1 ? '' : 's'}`;
  return `${h} hour${h === 1 ? '' : 's'} ${m} minute${m === 1 ? '' : 's'}`;
}

export function generateOxygenTankResult(params: {
  tankCode: TankCode;
  pressurePsi: number;
  flowLpm: number;
}): OxygenTankResult {
  const tank = getTankConfiguration(params.tankCode);
  const remainingMinutes = calculateOxygenDurationMinutes(
    params.pressurePsi,
    tank.conversionFactor,
    params.flowLpm
  );
  if (!Number.isFinite(remainingMinutes)) {
    throw new Error('Invalid duration');
  }
  const remainingMinutesRounded = Math.round(remainingMinutes);

  return {
    tankCode: tank.tankCode,
    tankLabel: tank.displayLabel,
    capacityLiters: tank.capacityLiters,
    conversionFactor: tank.conversionFactor,
    pressurePsi: params.pressurePsi,
    flowLpm: params.flowLpm,
    remainingMinutes,
    remainingMinutesRounded,
    durationLabel: formatOxygenDuration(remainingMinutes),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: OxygenTankResult,
  pageUrl: string
): string {
  return [
    'Oxygen Tank Duration Calculator',
    `Tank: ${result.tankLabel}`,
    `Capacity: ${result.capacityLiters.toLocaleString('en-US')} L`,
    `Conversion factor: ${result.conversionFactor}`,
    `Pressure: ${result.pressurePsi} psi`,
    `Flow: ${result.flowLpm} LPM`,
    `Estimated remaining: ${result.remainingMinutesRounded} minutes (${result.durationLabel})`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}
