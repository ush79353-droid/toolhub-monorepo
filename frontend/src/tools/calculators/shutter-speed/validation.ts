import {
  apertureFromEv,
  buildShutterSpeedResult,
  effectiveSceneEv,
  formatShutterForInput,
  isoFromEv,
  parseShutterSeconds,
  resolveAperture,
  resolveIso,
  resolveLightingEv100,
  shutterFromEv,
} from './calculation';
import {
  APERTURE_PRESETS,
  ISO_PRESETS,
  LIGHTING_PRESETS,
  type AperturePresetId,
  type CalcMode,
  type IsoPresetId,
  type LightingId,
  type ShutterSpeedFieldErrors,
  type ShutterSpeedInput,
  type ShutterSpeedResult,
} from './types';

const LIGHT_IDS = new Set(LIGHTING_PRESETS.map((p) => p.id));
const AP_IDS = new Set(APERTURE_PRESETS.map((p) => p.id));
const ISO_IDS = new Set(ISO_PRESETS.map((p) => p.id));
const MODES = new Set<CalcMode>(['shutter', 'aperture', 'iso']);

function parseFinite(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const n = parseFinite(raw);
  if (n == null || !(n > 0)) return null;
  return n;
}

export function validateShutterSpeedInput(
  input: ShutterSpeedInput,
): ShutterSpeedFieldErrors {
  const errors: ShutterSpeedFieldErrors = {};

  if (!MODES.has(input.mode)) errors.form = 'Select a valid calculation mode.';
  if (!LIGHT_IDS.has(input.lighting as LightingId)) {
    errors.form = 'Select a lighting condition.';
  }
  if (!AP_IDS.has(input.aperturePreset as AperturePresetId)) {
    errors.form = 'Select a valid aperture.';
  }
  if (!ISO_IDS.has(input.isoPreset as IsoPresetId)) {
    errors.form = 'Select a valid ISO.';
  }

  if (input.lighting === 'custom') {
    if (parseFinite(input.customEv) == null) {
      errors.customEv = 'Enter a numeric custom EV₁₀₀.';
    }
  }

  const comp = parseFinite(input.compensationEv);
  if (comp == null) {
    errors.compensationEv = 'Enter exposure compensation in EV (e.g. 0, +1).';
  }

  if (input.mode !== 'aperture') {
    if (input.aperturePreset === 'custom') {
      if (parsePositive(input.customAperture) == null) {
        errors.customAperture = 'Enter a positive f-number.';
      }
    }
  } else if (
    input.aperturePreset === 'custom' &&
    input.customAperture.trim() &&
    parsePositive(input.customAperture) == null
  ) {
    errors.customAperture = 'Enter a positive f-number.';
  }

  if (input.mode !== 'iso') {
    if (input.isoPreset === 'custom') {
      if (parsePositive(input.customIso) == null) {
        errors.customIso = 'Enter a positive ISO.';
      }
    }
  }

  if (input.mode !== 'shutter') {
    if (parseShutterSeconds(input.shutterSeconds) == null) {
      errors.shutterSeconds =
        'Enter shutter as seconds or a fraction (e.g. 1/125).';
    }
  }

  return errors;
}

export function evaluateShutterSpeed(input: ShutterSpeedInput): {
  errors: ShutterSpeedFieldErrors;
  result: ShutterSpeedResult | null;
} {
  const errors = validateShutterSpeedInput(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const lighting = LIGHTING_PRESETS.find((p) => p.id === input.lighting);
  const sceneEv100 = resolveLightingEv100(
    input.lighting,
    parseFinite(input.customEv),
  );
  const compensationEv = parseFinite(input.compensationEv) ?? 0;
  if (sceneEv100 == null) {
    return {
      errors: { customEv: 'Enter a valid scene EV₁₀₀.' },
      result: null,
    };
  }

  const evUsed = effectiveSceneEv(sceneEv100, compensationEv);
  if (!Number.isFinite(evUsed)) {
    return { errors: { form: 'Invalid EV / compensation.' }, result: null };
  }

  let aperture =
    input.mode === 'aperture'
      ? NaN
      : (resolveAperture(
          input.aperturePreset,
          parsePositive(input.customAperture),
        ) ?? NaN);
  let iso =
    input.mode === 'iso'
      ? NaN
      : (resolveIso(input.isoPreset, parsePositive(input.customIso)) ?? NaN);
  let shutterSeconds =
    input.mode === 'shutter'
      ? NaN
      : (parseShutterSeconds(input.shutterSeconds) ?? NaN);

  if (input.mode === 'shutter') {
    if (!(aperture > 0) || !(iso > 0)) {
      return {
        errors: { form: 'Enter aperture and ISO.' },
        result: null,
      };
    }
    shutterSeconds = shutterFromEv(aperture, iso, evUsed);
  } else if (input.mode === 'aperture') {
    if (!(shutterSeconds > 0) || !(iso > 0)) {
      return {
        errors: { form: 'Enter shutter speed and ISO.' },
        result: null,
      };
    }
    aperture = apertureFromEv(shutterSeconds, iso, evUsed);
  } else {
    if (!(aperture > 0) || !(shutterSeconds > 0)) {
      return {
        errors: { form: 'Enter aperture and shutter speed.' },
        result: null,
      };
    }
    iso = isoFromEv(aperture, shutterSeconds, evUsed);
  }

  if (
    !(aperture > 0) ||
    !(iso > 0) ||
    !(shutterSeconds > 0) ||
    !Number.isFinite(aperture) ||
    !Number.isFinite(iso) ||
    !Number.isFinite(shutterSeconds)
  ) {
    return {
      errors: { form: 'Calculation produced a non-finite result.' },
      result: null,
    };
  }

  // Guard absurd extremes
  if (shutterSeconds > 1e6 || shutterSeconds < 1e-10) {
    return {
      errors: { form: 'Shutter duration is outside a practical range.' },
      result: null,
    };
  }
  if (aperture > 1e4 || iso > 1e9) {
    return {
      errors: { form: 'Aperture or ISO is outside a practical range.' },
      result: null,
    };
  }

  const result = buildShutterSpeedResult({
    mode: input.mode,
    sceneEv100,
    compensationEv,
    aperture,
    iso,
    shutterSeconds,
    lightingLabel: lighting?.label ?? 'Custom EV',
    lightingNote: lighting?.note ?? 'Custom',
  });

  return { errors: {}, result };
}

export function applyShutterSpeedEdit(
  prev: ShutterSpeedInput,
  patch: Partial<ShutterSpeedInput>,
): ShutterSpeedInput {
  const next: ShutterSpeedInput = { ...prev, ...patch };

  if (patch.lighting && patch.lighting !== 'custom') {
    const preset = LIGHTING_PRESETS.find((p) => p.id === patch.lighting);
    if (preset?.ev100 != null) {
      next.customEv = String(preset.ev100);
    }
  }

  if (patch.aperturePreset && patch.aperturePreset !== 'custom') {
    const preset = APERTURE_PRESETS.find((p) => p.id === patch.aperturePreset);
    if (preset?.value != null) {
      next.customAperture = String(preset.value);
    }
  }

  if (patch.isoPreset && patch.isoPreset !== 'custom') {
    const preset = ISO_PRESETS.find((p) => p.id === patch.isoPreset);
    if (preset?.value != null) {
      next.customIso = String(preset.value);
    }
  }

  // Sync solved shutter into the field for display when in shutter mode
  const evaluation = evaluateShutterSpeed(next);
  if (evaluation.result && next.mode === 'shutter') {
    next.shutterSeconds = formatShutterForInput(
      evaluation.result.shutterSeconds,
    );
  }
  if (evaluation.result && next.mode === 'aperture') {
    next.customAperture = String(
      Number(evaluation.result.aperture.toPrecision(6)),
    );
    next.aperturePreset = 'custom';
  }
  if (evaluation.result && next.mode === 'iso') {
    next.customIso = String(Number(evaluation.result.iso.toPrecision(6)));
    next.isoPreset = 'custom';
  }

  return next;
}
