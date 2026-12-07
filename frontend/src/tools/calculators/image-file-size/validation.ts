import {
  buildImageFileSizeResult,
  resolveBitsPerPixel,
} from './calculation';
import {
  BIT_DEPTH_PRESETS,
  SIZE_UNITS,
  type BitDepthPreset,
  type ColorMode,
  type ImageFileSizeFieldErrors,
  type ImageFileSizeInput,
  type ImageFileSizeResult,
  type SizeUnit,
} from './types';

const PRESET_IDS = new Set(BIT_DEPTH_PRESETS.map((p) => p.id));
const UNIT_IDS = new Set(SIZE_UNITS.map((u) => u.id));
const COLOR_MODES = new Set<ColorMode>([
  'preset-bpp',
  'grayscale',
  'rgb',
  'rgba',
  'custom-channels',
]);

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isSafeInteger(n) || n <= 0) return null;
  return n;
}

function parsePositive(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function validateImageFileSizeInput(
  input: ImageFileSizeInput,
): ImageFileSizeFieldErrors {
  const errors: ImageFileSizeFieldErrors = {};

  if (!PRESET_IDS.has(input.bitDepthPreset as BitDepthPreset)) {
    errors.form = 'Select a valid bit depth.';
  }
  if (!COLOR_MODES.has(input.colorMode)) {
    errors.form = 'Select a valid color configuration.';
  }
  if (!UNIT_IDS.has(input.sizeUnit as SizeUnit)) {
    errors.sizeUnit = 'Select a valid file-size unit.';
  }

  if (parsePositiveInt(input.widthPx) == null) {
    errors.widthPx = 'Enter a positive whole-number width in pixels.';
  }
  if (parsePositiveInt(input.heightPx) == null) {
    errors.heightPx = 'Enter a positive whole-number height in pixels.';
  }

  if (input.colorMode === 'preset-bpp') {
    if (input.bitDepthPreset === 'custom') {
      const bpp = parsePositive(input.customBitsPerPixel);
      if (bpp == null) {
        errors.customBitsPerPixel = 'Enter a positive bits-per-pixel value.';
      }
    }
  } else if (input.colorMode === 'custom-channels') {
    if (parsePositive(input.bitsPerChannel) == null) {
      errors.bitsPerChannel = 'Enter positive bits per channel.';
    }
    if (parsePositiveInt(input.channels) == null) {
      errors.channels = 'Enter a positive whole-number channel count.';
    }
  } else {
    // grayscale / rgb / rgba — bits per channel optional override
    if (
      input.bitsPerChannel.trim() !== '' &&
      parsePositive(input.bitsPerChannel) == null
    ) {
      errors.bitsPerChannel = 'Enter positive bits per channel.';
    }
  }

  if (
    input.resolution.trim() !== '' &&
    parsePositive(input.resolution) == null
  ) {
    errors.resolution = 'Enter a positive resolution, or leave blank.';
  }

  return errors;
}

export function evaluateImageFileSize(input: ImageFileSizeInput): {
  errors: ImageFileSizeFieldErrors;
  result: ImageFileSizeResult | null;
} {
  const errors = validateImageFileSizeInput(input);
  if (
    errors.form ||
    errors.customBitsPerPixel ||
    errors.bitsPerChannel ||
    errors.channels ||
    errors.widthPx ||
    errors.heightPx ||
    errors.resolution ||
    errors.sizeUnit
  ) {
    return { errors, result: null };
  }

  const widthPx = parsePositiveInt(input.widthPx)!;
  const heightPx = parsePositiveInt(input.heightPx)!;
  const bitsPerChannel =
    input.bitsPerChannel.trim() === ''
      ? null
      : parsePositive(input.bitsPerChannel);
  const channels =
    input.channels.trim() === '' ? null : parsePositiveInt(input.channels);
  const customBitsPerPixel =
    input.customBitsPerPixel.trim() === ''
      ? null
      : parsePositive(input.customBitsPerPixel);

  const bitsPerPixel = resolveBitsPerPixel({
    colorMode: input.colorMode,
    bitDepthPreset: input.bitDepthPreset,
    customBitsPerPixel,
    bitsPerChannel,
    channels,
  });

  if (!(bitsPerPixel > 0) || !Number.isFinite(bitsPerPixel)) {
    return {
      errors: { ...errors, form: 'Unable to resolve bits per pixel.' },
      result: null,
    };
  }

  const resolution =
    input.resolution.trim() === ''
      ? null
      : parsePositive(input.resolution);

  // Guard absurd payloads (e.g. 1e9 × 1e9 × 32) — keep finite results.
  const approxBytes = (widthPx * heightPx * bitsPerPixel) / 8;
  if (!Number.isFinite(approxBytes) || approxBytes > Number.MAX_SAFE_INTEGER) {
    return {
      errors: {
        ...errors,
        form: 'Dimensions produce an unsafe file-size magnitude. Reduce width, height, or bit depth.',
      },
      result: null,
    };
  }

  return {
    errors,
    result: buildImageFileSizeResult({
      widthPx,
      heightPx,
      bitsPerPixel,
      colorMode: input.colorMode,
      bitsPerChannel: bitsPerChannel ?? undefined,
      channels: channels ?? undefined,
      sizeUnit: input.sizeUnit,
      resolution,
      resolutionUnit: input.resolutionUnit,
    }),
  };
}
