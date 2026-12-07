import {
  buildThreeDRenderResult,
  calculateElectricityCost,
  timeToSeconds,
} from './calculation';
import {
  MAX_FRAMES,
  MAX_MACHINES,
  MODE_OPTIONS,
  TIME_UNITS,
  type RenderMode,
  type ThreeDRenderFieldErrors,
  type ThreeDRenderInput,
  type ThreeDRenderResult,
  type TimeUnit,
} from './types';

const MODE_IDS = new Set(MODE_OPTIONS.map((m) => m.id));
const UNIT_IDS = new Set(TIME_UNITS.map((u) => u.id));

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function parsePositiveInt(raw: string): number | null {
  const n = parsePositive(raw);
  if (n == null) return null;
  if (!Number.isInteger(n)) return null;
  return n;
}

function parseNonNegative(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseDatetimeLocal(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  // datetime-local is timezone-naive; Date parses as local.
  const ms = new Date(t).getTime();
  if (!Number.isFinite(ms)) return null;
  return ms;
}

export function validateThreeDRenderInput(
  input: ThreeDRenderInput,
): ThreeDRenderFieldErrors {
  const errors: ThreeDRenderFieldErrors = {};

  if (!MODE_IDS.has(input.mode as RenderMode)) {
    errors.form = 'Select a valid calculation mode.';
  }
  if (!UNIT_IDS.has(input.timeUnit as TimeUnit)) {
    errors.form = 'Select a supported time unit.';
  }
  if (!UNIT_IDS.has(input.resultTimeUnit as TimeUnit)) {
    errors.form = 'Select a supported result time unit.';
  }

  const tpf = parsePositive(input.timePerFrame);
  if (tpf == null) {
    errors.timePerFrame = 'Enter a time per frame greater than zero.';
  }

  const frames = parsePositiveInt(input.frames);
  if (frames == null) {
    errors.frames = 'Enter a positive whole number of frames.';
  } else if (frames > MAX_FRAMES) {
    errors.frames = `Frame count must be ≤ ${MAX_FRAMES.toLocaleString()}.`;
  }

  if (input.mode === 'total-time') {
    const machines = parsePositiveInt(input.machines);
    if (machines == null) {
      errors.machines = 'Enter at least 1 machine (whole number).';
    } else if (machines > MAX_MACHINES) {
      errors.machines = `Machine count must be ≤ ${MAX_MACHINES.toLocaleString()}.`;
    }
  }

  const startMs = parseDatetimeLocal(input.startTime);
  if (input.startTime.trim() && startMs == null) {
    errors.startTime = 'Enter a valid start date and time.';
  }

  const finishMs = parseDatetimeLocal(input.finishTime);
  if (input.finishTime.trim() && finishMs == null) {
    errors.finishTime = 'Enter a valid finish date and time.';
  }

  if (input.mode === 'machines-needed') {
    if (startMs == null) {
      errors.startTime = 'Start time is required for machine planning.';
    }
    if (finishMs == null) {
      errors.finishTime = 'Finish time is required for machine planning.';
    }
    if (startMs != null && finishMs != null && finishMs <= startMs) {
      errors.finishTime = 'Finish time must be after start time.';
    }
  } else if (startMs != null && finishMs != null && finishMs <= startMs) {
    errors.finishTime = 'Finish time must be after start time.';
  }

  // Electricity fields are optional unless any electricity input is filled.
  const powerRaw = input.powerWatts.trim();
  const priceRaw = input.electricityPrice.trim();
  const utilRaw = input.utilizationPercent.trim();
  const electricityTouched = Boolean(powerRaw || priceRaw);

  if (electricityTouched) {
    const power = parseNonNegative(input.powerWatts);
    if (power == null) {
      errors.powerWatts = 'Power consumption must be ≥ 0 W.';
    }
    const price = parseNonNegative(input.electricityPrice);
    if (price == null) {
      errors.electricityPrice = 'Electricity price must be ≥ 0.';
    }
  }

  if (utilRaw) {
    const util = parseNonNegative(input.utilizationPercent);
    if (util == null || util > 100) {
      errors.utilizationPercent = 'Utilization must be between 0 and 100%.';
    }
  }

  return errors;
}

export function evaluateThreeDRender(input: ThreeDRenderInput): {
  errors: ThreeDRenderFieldErrors;
  result: ThreeDRenderResult | null;
} {
  const errors = validateThreeDRenderInput(input);
  const blocking =
    errors.form ||
    errors.timePerFrame ||
    errors.frames ||
    errors.machines ||
    (input.mode === 'machines-needed' &&
      (errors.startTime || errors.finishTime)) ||
    (input.mode === 'total-time' &&
      errors.finishTime &&
      input.finishTime.trim() &&
      input.startTime.trim());

  // For total-time, finish-before-start still blocks completion/deadline math.
  if (
    blocking ||
    (errors.finishTime && input.startTime.trim() && input.finishTime.trim())
  ) {
    return { errors, result: null };
  }

  const tpf = parsePositive(input.timePerFrame)!;
  const frames = parsePositiveInt(input.frames)!;
  const machines =
    input.mode === 'total-time'
      ? parsePositiveInt(input.machines)!
      : 1;
  const timePerFrameSeconds = timeToSeconds(tpf, input.timeUnit);
  const startMs = parseDatetimeLocal(input.startTime);
  const finishMs = parseDatetimeLocal(input.finishTime);

  if (input.mode === 'machines-needed') {
    if (startMs == null || finishMs == null || finishMs <= startMs) {
      return { errors, result: null };
    }
  }

  // Build a provisional result to know operating seconds / machine count,
  // then attach electricity if inputs are valid.
  let electricity = null;
  const draft = buildThreeDRenderResult({
    mode: input.mode,
    timePerFrameSeconds,
    timeUnit: input.timeUnit,
    frames,
    machines,
    resultTimeUnit: input.resultTimeUnit,
    startMs,
    finishMs,
    electricity: null,
  });

  if (
    !errors.powerWatts &&
    !errors.electricityPrice &&
    !errors.utilizationPercent &&
    input.powerWatts.trim() &&
    input.electricityPrice.trim()
  ) {
    const power = parseNonNegative(input.powerWatts)!;
    const price = parseNonNegative(input.electricityPrice)!;
    const util =
      parseNonNegative(input.utilizationPercent.trim() || '100') ?? 100;
    electricity = calculateElectricityCost({
      powerWatts: power,
      machines: draft.machinesUsed,
      operatingSeconds: draft.totalRenderSeconds,
      pricePerKwh: price,
      utilizationPercent: Math.min(100, util),
    });
  }

  const result = buildThreeDRenderResult({
    mode: input.mode,
    timePerFrameSeconds,
    timeUnit: input.timeUnit,
    frames,
    machines,
    resultTimeUnit: input.resultTimeUnit,
    startMs,
    finishMs,
    electricity,
  });

  return { errors, result };
}
