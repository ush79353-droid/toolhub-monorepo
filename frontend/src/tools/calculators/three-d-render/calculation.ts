/**
 * 3D Render Calculator — pure engine (no React / HTTP / Mongo).
 * Base unit: seconds. Machine counts are integers (ceil for requirements).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  SECONDS_PER,
  type DeadlineStatus,
  type ElectricityResult,
  type FrameDistribution,
  type ThreeDRenderResult,
  type TimeUnit,
} from './types';

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function timeToSeconds(value: number, unit: TimeUnit): number {
  return clean(value * SECONDS_PER[unit]);
}

export function secondsToUnit(seconds: number, unit: TimeUnit): number {
  return clean(seconds / SECONDS_PER[unit]);
}

export function convertTimeValue(
  value: number,
  from: TimeUnit,
  to: TimeUnit,
): number {
  return secondsToUnit(timeToSeconds(value, from), to);
}

/** Human-readable duration from whole seconds (fractional seconds rounded). */
export function formatHumanDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '—';
  const whole = Math.round(totalSeconds);
  if (whole === 0) return '0 seconds';

  const days = Math.floor(whole / 86_400);
  let rem = whole % 86_400;
  const hours = Math.floor(rem / 3_600);
  rem %= 3_600;
  const minutes = Math.floor(rem / 60);
  const seconds = rem % 60;

  const parts: string[] = [];
  if (days) parts.push(`${days} day${days === 1 ? '' : 's'}`);
  if (hours) parts.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (minutes) parts.push(`${minutes} minute${minutes === 1 ? '' : 's'}`);
  if (seconds || parts.length === 0) {
    parts.push(`${seconds} second${seconds === 1 ? '' : 's'}`);
  }
  return parts.join(', ');
}

export function calculateWorkloadSeconds(
  timePerFrameSeconds: number,
  frames: number,
): number {
  return clean(timePerFrameSeconds * frames);
}

export function calculateTotalRenderSeconds(
  timePerFrameSeconds: number,
  frames: number,
  machines: number,
): number {
  if (!(machines > 0)) return NaN;
  return clean(calculateWorkloadSeconds(timePerFrameSeconds, frames) / machines);
}

/** Required machines, always rounded UP. */
export function calculateRequiredMachines(
  timePerFrameSeconds: number,
  frames: number,
  availableSeconds: number,
): number {
  if (!(availableSeconds > 0)) return NaN;
  const workload = calculateWorkloadSeconds(timePerFrameSeconds, frames);
  return Math.ceil(workload / availableSeconds);
}

export function calculateMaxTimePerFrameSeconds(
  availableSeconds: number,
  machines: number,
  frames: number,
): number {
  if (!(frames > 0) || !(machines > 0) || !(availableSeconds > 0)) return NaN;
  return clean((availableSeconds * machines) / frames);
}

/**
 * Integer frame distribution: remainder machines get one extra frame.
 * Completion time = max frames on any machine × time per frame.
 */
export function distributeFrames(
  frames: number,
  machines: number,
  timePerFrameSeconds: number,
): FrameDistribution {
  const m = Math.max(1, Math.floor(machines));
  const n = Math.max(0, Math.floor(frames));
  const framesBase = Math.floor(n / m);
  const machinesWithExtra = n % m;
  const machinesBase = m - machinesWithExtra;
  const framesHigh = framesBase + (machinesWithExtra > 0 ? 1 : 0);
  const maxFramesPerMachine = framesHigh;
  const completionSeconds = clean(maxFramesPerMachine * timePerFrameSeconds);
  return {
    machinesWithExtra,
    framesHigh,
    machinesBase,
    framesBase,
    maxFramesPerMachine,
    completionSeconds,
  };
}

export function calculateElectricityCost(params: {
  powerWatts: number;
  machines: number;
  operatingSeconds: number;
  pricePerKwh: number;
  utilizationPercent: number;
}): ElectricityResult {
  const {
    powerWatts,
    machines,
    operatingSeconds,
    pricePerKwh,
    utilizationPercent,
  } = params;
  const combinedPowerKw = clean((powerWatts * machines) / 1000);
  const operatingHours = clean(operatingSeconds / 3_600);
  const util = utilizationPercent / 100;
  const energyKwh = clean(combinedPowerKw * operatingHours * util);
  const estimatedCost = clean(energyKwh * pricePerKwh);
  return {
    powerPerMachineW: powerWatts,
    machineCount: machines,
    combinedPowerKw,
    operatingHours,
    utilizationPercent,
    energyKwh,
    pricePerKwh,
    estimatedCost,
  };
}

export function deadlineStatus(
  completionMs: number | null,
  finishMs: number | null,
  availableSeconds: number | null,
  totalRenderSeconds: number,
): DeadlineStatus {
  if (finishMs == null || completionMs == null || availableSeconds == null) {
    return 'n/a';
  }
  if (!(availableSeconds > 0)) return 'not-achievable';
  const slack = finishMs - completionMs;
  if (slack < 0) return 'not-achievable';
  // Within 5% of the deadline window → at risk
  if (totalRenderSeconds > 0 && slack / 1000 < totalRenderSeconds * 0.05) {
    return 'at-risk';
  }
  return 'achievable';
}

export function formatDateTime(ms: number): string {
  const d = new Date(ms);
  if (!Number.isFinite(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function buildThreeDRenderResult(params: {
  mode: 'total-time' | 'machines-needed';
  timePerFrameSeconds: number;
  timeUnit: TimeUnit;
  frames: number;
  machines: number;
  resultTimeUnit: TimeUnit;
  startMs: number | null;
  finishMs: number | null;
  electricity: ElectricityResult | null;
}): ThreeDRenderResult {
  const {
    mode,
    timePerFrameSeconds,
    timeUnit,
    frames,
    machines,
    resultTimeUnit,
    startMs,
    finishMs,
    electricity,
  } = params;

  const workloadSeconds = calculateWorkloadSeconds(timePerFrameSeconds, frames);
  const availableSeconds =
    startMs != null && finishMs != null && finishMs > startMs
      ? clean((finishMs - startMs) / 1000)
      : null;

  let machinesUsed = machines;
  let requiredMachines: number | null = null;
  let maxTimePerFrameSeconds: number | null = null;

  if (mode === 'machines-needed') {
    if (availableSeconds != null && availableSeconds > 0) {
      requiredMachines = calculateRequiredMachines(
        timePerFrameSeconds,
        frames,
        availableSeconds,
      );
      machinesUsed = requiredMachines;
      maxTimePerFrameSeconds = calculateMaxTimePerFrameSeconds(
        availableSeconds,
        requiredMachines,
        frames,
      );
    }
  } else if (availableSeconds != null && availableSeconds > 0) {
    maxTimePerFrameSeconds = calculateMaxTimePerFrameSeconds(
      availableSeconds,
      machinesUsed,
      frames,
    );
  }

  const distribution = distributeFrames(
    frames,
    machinesUsed,
    timePerFrameSeconds,
  );
  const totalRenderSeconds = distribution.completionSeconds;
  const totalRenderDisplay = secondsToUnit(totalRenderSeconds, resultTimeUnit);
  const completionMs =
    startMs != null ? startMs + totalRenderSeconds * 1000 : null;
  const status = deadlineStatus(
    completionMs,
    finishMs,
    availableSeconds,
    totalRenderSeconds,
  );

  const humanDuration = formatHumanDuration(totalRenderSeconds);
  const summaryParts = [
    `Mode: ${mode === 'total-time' ? 'total render time' : 'machines needed'}`,
    `Time/frame: ${secondsToUnit(timePerFrameSeconds, timeUnit)} ${timeUnit}`,
    `Frames: ${frames}`,
    `Machines: ${machinesUsed}`,
    `Duration: ${humanDuration}`,
  ];
  if (requiredMachines != null) {
    summaryParts.push(`Required machines: ${requiredMachines}`);
  }
  if (completionMs != null) {
    summaryParts.push(`Est. completion: ${formatDateTime(completionMs)}`);
  }
  if (electricity) {
    summaryParts.push(
      `Est. electricity: ${electricity.energyKwh} kWh · cost ${electricity.estimatedCost}`,
    );
  }

  return {
    mode,
    timePerFrameSeconds,
    timePerFrameDisplay: secondsToUnit(timePerFrameSeconds, timeUnit),
    timeUnit,
    frames,
    machinesUsed,
    workloadSeconds,
    totalRenderSeconds,
    totalRenderDisplay,
    resultTimeUnit,
    humanDuration,
    availableSeconds,
    requiredMachines,
    maxTimePerFrameSeconds,
    distribution,
    startMs,
    finishMs,
    completionMs,
    deadlineStatus: status,
    electricity,
    summaryText: summaryParts.join(' · '),
  };
}

export function formatResultSummary(
  result: ThreeDRenderResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}\n${MODEL_NOTE}\n${DISCLAIMER}`;
}

export {
  DISCLAIMER,
  MODEL_NOTE,
};
