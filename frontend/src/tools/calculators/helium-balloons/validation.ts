import {
  AIR_DENSITY_REF,
  calculateHeliumBalloon,
  ellipsoidVolumeM3,
  gasDensityRef,
  scaleDensityIdealGas,
  sphereVolumeM3,
  toKg,
  toM3,
  toMeters,
} from './calculation';
import type {
  HeliumBalloonsFieldErrors,
  HeliumBalloonsInput,
  HeliumBalloonsResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  errors: HeliumBalloonsFieldErrors,
  key: keyof HeliumBalloonsFieldErrors,
  opts: { min?: number; max?: number; allowZero?: boolean; required?: boolean }
): number | null {
  const t = raw.trim();
  if (t === '') {
    if (opts.required !== false) {
      errors[key] = `Enter ${label}.`;
      return null;
    }
    return opts.allowZero ? 0 : null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a finite number.`;
    return null;
  }
  const min = opts.min ?? 0;
  const allowZero = opts.allowZero ?? false;
  if (allowZero ? n < min : n <= min) {
    errors[key] = allowZero
      ? `${label} cannot be negative.`
      : `${label} must be greater than zero.`;
    return null;
  }
  if (opts.max != null && n > opts.max) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateHeliumBalloons(input: HeliumBalloonsInput): {
  errors: HeliumBalloonsFieldErrors;
  result: HeliumBalloonsResult | null;
} {
  const errors: HeliumBalloonsFieldErrors = {};

  const payloadRaw = parseNum(input.payload, 'payload mass', errors, 'payload', {
    allowZero: true,
    min: 0,
    max: 1e9,
  });
  if (payloadRaw == null) return { errors, result: null };
  const payloadKg = toKg(payloadRaw, input.payloadUnit);

  let liftMarginFraction = 0;
  if (input.useLiftMargin) {
    const pct = parseNum(
      input.liftMarginPct,
      'lift margin',
      errors,
      'liftMarginPct',
      { allowZero: true, min: 0, max: 500 }
    );
    if (pct == null) return { errors, result: null };
    liftMarginFraction = pct / 100;
  }

  let volumeM3 = NaN;
  if (input.shape === 'sphere') {
    let diameter = parseNum(
      input.diameter,
      'balloon diameter',
      errors,
      'diameter',
      { min: 0, max: 1e5 }
    );
    if (diameter == null) return { errors, result: null };
    if (input.sizePresetIn.trim() !== '') {
      const preset = Number(input.sizePresetIn);
      if (Number.isFinite(preset) && preset > 0) {
        diameter = preset;
        // presets are inches regardless of diameterUnit field when selected
        volumeM3 = sphereVolumeM3(toMeters(diameter, 'in'));
      } else {
        volumeM3 = sphereVolumeM3(toMeters(diameter, input.diameterUnit));
      }
    } else {
      volumeM3 = sphereVolumeM3(toMeters(diameter, input.diameterUnit));
    }
  } else if (input.shape === 'ellipsoid') {
    const a = parseNum(input.axisA, 'semi-axis a', errors, 'axisA', {
      min: 0,
      max: 1e5,
    });
    const b = parseNum(input.axisB, 'semi-axis b', errors, 'axisB', {
      min: 0,
      max: 1e5,
    });
    const c = parseNum(input.axisC, 'semi-axis c', errors, 'axisC', {
      min: 0,
      max: 1e5,
    });
    if (a == null || b == null || c == null) return { errors, result: null };
    volumeM3 = ellipsoidVolumeM3(
      toMeters(a, input.axisUnit),
      toMeters(b, input.axisUnit),
      toMeters(c, input.axisUnit)
    );
  } else {
    const v = parseNum(
      input.customVolume,
      'balloon volume',
      errors,
      'customVolume',
      { min: 0, max: 1e12 }
    );
    if (v == null) return { errors, result: null };
    volumeM3 = toM3(v, input.customVolumeUnit);
  }

  if (!(volumeM3 > 0) || !Number.isFinite(volumeM3)) {
    errors.form = 'Could not compute a positive balloon volume.';
    return { errors, result: null };
  }

  const envRaw = parseNum(
    input.envelopeMass,
    'envelope mass',
    errors,
    'envelopeMass',
    { allowZero: true, min: 0, max: 1e9, required: false }
  );
  const attRaw = parseNum(
    input.attachmentMass,
    'attachment mass',
    errors,
    'attachmentMass',
    { allowZero: true, min: 0, max: 1e9, required: false }
  );
  // Empty optional masses → 0
  const envelopeKg = toKg(
    envRaw ?? (input.envelopeMass.trim() === '' ? 0 : NaN),
    input.envelopeUnit
  );
  const attachmentKg = toKg(
    attRaw ?? (input.attachmentMass.trim() === '' ? 0 : NaN),
    input.attachmentUnit
  );
  if (input.envelopeMass.trim() !== '' && envRaw == null) {
    return { errors, result: null };
  }
  if (input.attachmentMass.trim() !== '' && attRaw == null) {
    return { errors, result: null };
  }
  if (!Number.isFinite(envelopeKg) || !Number.isFinite(attachmentKg)) {
    return { errors, result: null };
  }

  let gasDensity = gasDensityRef(input.gas, 0);
  if (input.gas === 'custom') {
    const d = parseNum(
      input.customGasDensity,
      'custom gas density',
      errors,
      'customGasDensity',
      { min: 0, max: 20 }
    );
    if (d == null) return { errors, result: null };
    gasDensity = d;
  }

  let airDensity = AIR_DENSITY_REF;
  if (input.advancedOpen) {
    if (input.useCustomAirDensity) {
      const d = parseNum(
        input.airDensity,
        'air density',
        errors,
        'airDensity',
        { min: 0, max: 5 }
      );
      if (d == null) return { errors, result: null };
      airDensity = d;
    } else {
      const temp = parseNum(
        input.airTempC,
        'air temperature',
        errors,
        'airTempC',
        { allowZero: true, min: -100, max: 80, required: false }
      );
      const press = parseNum(
        input.airPressureKPa,
        'air pressure',
        errors,
        'airPressureKPa',
        { min: 0, max: 200, required: false }
      );
      const t =
        input.airTempC.trim() === '' ? 15 : (temp as number | null);
      const p =
        input.airPressureKPa.trim() === '' ? 101.325 : (press as number | null);
      if (input.airTempC.trim() !== '' && temp == null) {
        return { errors, result: null };
      }
      if (input.airPressureKPa.trim() !== '' && press == null) {
        return { errors, result: null };
      }
      if (t == null || p == null) return { errors, result: null };
      airDensity = scaleDensityIdealGas(AIR_DENSITY_REF, t, p);
      if (input.gas !== 'custom') {
        gasDensity = scaleDensityIdealGas(gasDensity, t, p);
      }
    }
  }

  if (!(airDensity > 0) || !(gasDensity > 0) || !Number.isFinite(gasDensity)) {
    errors.form = 'Densities must be positive finite values.';
    return { errors, result: null };
  }

  if (!Number.isFinite(payloadKg)) {
    errors.payload = 'Could not convert payload mass.';
    return { errors, result: null };
  }

  const result = calculateHeliumBalloon({
    payloadMassKg: payloadKg,
    balloonVolumeM3: volumeM3,
    balloonEnvelopeMassKg: envelopeKg,
    attachmentMassKg: attachmentKg,
    airDensityKgM3: airDensity,
    gasDensityKgM3: gasDensity,
    liftMarginFraction,
  });

  return { errors, result };
}
