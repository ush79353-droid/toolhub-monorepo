import { calculateWindTurbine } from './calculation';
import type {
  WindTurbineFieldErrors,
  WindTurbineInput,
  WindTurbineResult,
} from './types';

function pos(
  raw: string,
  field: keyof WindTurbineInput,
  errors: WindTurbineFieldErrors,
  opts?: { allowZero?: boolean; optional?: boolean },
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts?.optional) return null;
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

export function validateWindTurbineInput(input: WindTurbineInput): {
  errors: WindTurbineFieldErrors;
  result: WindTurbineResult | null;
} {
  const errors: WindTurbineFieldErrors = {};
  const windSpeedMs = pos(input.windSpeedMs, 'windSpeedMs', errors);
  const turbineEfficiencyPct = pos(
    input.turbineEfficiencyPct,
    'turbineEfficiencyPct',
    errors,
    { allowZero: true },
  );
  const wakeLossesPct = pos(input.wakeLossesPct, 'wakeLossesPct', errors, {
    allowZero: true,
  });
  const mechanicalLossesPct = pos(
    input.mechanicalLossesPct,
    'mechanicalLossesPct',
    errors,
    { allowZero: true },
  );
  const electricalTurbineLossesPct = pos(
    input.electricalTurbineLossesPct,
    'electricalTurbineLossesPct',
    errors,
    { allowZero: true },
  );
  const electricalTransmissionLossesPct = pos(
    input.electricalTransmissionLossesPct,
    'electricalTransmissionLossesPct',
    errors,
    { allowZero: true },
  );
  const timeOutOfOrderPct = pos(
    input.timeOutOfOrderPct,
    'timeOutOfOrderPct',
    errors,
    { allowZero: true },
  );
  const tipSpeedRatio = pos(input.tipSpeedRatio, 'tipSpeedRatio', errors);
  const airDensity = pos(input.airDensity, 'airDensity', errors);
  const pricePerKwhPkr = pos(input.pricePerKwhPkr, 'pricePerKwhPkr', errors, {
    optional: true,
    allowZero: true,
  });

  let bladeLengthM: number | null = null;
  let vawtDiameterM: number | null = null;
  let vawtHeightM: number | null = null;
  if (input.turbineType === 'hawt') {
    bladeLengthM = pos(input.bladeLengthM, 'bladeLengthM', errors);
  } else {
    vawtDiameterM = pos(input.vawtDiameterM, 'vawtDiameterM', errors);
    vawtHeightM = pos(input.vawtHeightM, 'vawtHeightM', errors);
    bladeLengthM = 1;
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateWindTurbine({
      turbineType: input.turbineType,
      bladeLengthM: bladeLengthM!,
      vawtDiameterM: vawtDiameterM ?? 1,
      vawtHeightM: vawtHeightM ?? 1,
      windSpeedMs: windSpeedMs!,
      turbineEfficiencyPct: turbineEfficiencyPct!,
      wakeLossesPct: wakeLossesPct!,
      mechanicalLossesPct: mechanicalLossesPct!,
      electricalTurbineLossesPct: electricalTurbineLossesPct!,
      electricalTransmissionLossesPct: electricalTransmissionLossesPct!,
      timeOutOfOrderPct: timeOutOfOrderPct!,
      tipSpeedRatio: tipSpeedRatio!,
      pricePerKwhPkr,
      airDensity: airDensity!,
    }),
  };
}
