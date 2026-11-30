import {
  calculateBalloonArch,
  convertDiameterToMeters,
  convertLengthToMeters,
} from './calculation';
import type {
  BalloonArchFieldErrors,
  BalloonArchInput,
  BalloonArchResult,
  ColorSlot,
  MaterialLine,
} from './types';

export interface BalloonArchValidation {
  isValid: boolean;
  errors: BalloonArchFieldErrors;
  result: BalloonArchResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

function parseMaterials(
  lines: MaterialLine[],
):
  | { ok: true; items: { quantity: number; unitPrice: number }[] }
  | { ok: false; message: string } {
  const items: { quantity: number; unitPrice: number }[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (!line.name.trim()) {
      return { ok: false, message: `Enter a name for material ${i + 1}.` };
    }
    const q = parseNumber(line.quantity);
    const p = parseNumber(line.unitPrice);
    if (q.blank || q.invalid || q.value === null || q.value < 0) {
      return {
        ok: false,
        message: `Enter a valid quantity for ${line.name.trim()}.`,
      };
    }
    if (!Number.isInteger(q.value)) {
      return {
        ok: false,
        message: `Quantity for ${line.name.trim()} must be a whole number.`,
      };
    }
    if (p.blank || p.invalid || p.value === null || p.value < 0) {
      return {
        ok: false,
        message: `Enter a valid unit price for ${line.name.trim()}.`,
      };
    }
    items.push({ quantity: q.value, unitPrice: p.value });
  }
  return { ok: true, items };
}

function parseColors(
  colorCount: number,
  colors: ColorSlot[],
):
  | {
      ok: true;
      items: { id: string; label: string; hex: string; percent: number }[];
    }
  | { ok: false; message: string } {
  const used = colors.slice(0, colorCount);
  if (used.length !== colorCount) {
    return { ok: false, message: 'Color slots are incomplete.' };
  }
  const items: {
    id: string;
    label: string;
    hex: string;
    percent: number;
  }[] = [];
  let sum = 0;
  for (const c of used) {
    if (!c.label.trim()) {
      return { ok: false, message: 'Enter a label for each color.' };
    }
    const pct = parseNumber(c.percent);
    if (pct.blank || pct.invalid || pct.value === null) {
      return { ok: false, message: `Enter a valid % for ${c.label}.` };
    }
    if (pct.value < 0 || pct.value > 100) {
      return { ok: false, message: `Color % for ${c.label} must be 0–100.` };
    }
    sum += pct.value;
    items.push({
      id: c.id,
      label: c.label.trim(),
      hex: c.hex || '#0d9488',
      percent: pct.value,
    });
  }
  if (Math.abs(sum - 100) > 0.05) {
    return {
      ok: false,
      message: `Color proportions must sum to 100% (currently ${sum}%).`,
    };
  }
  return { ok: true, items };
}

export function validateBalloonArchInputs(
  input: BalloonArchInput,
): BalloonArchValidation {
  const errors: BalloonArchFieldErrors = {};

  const h = parseNumber(input.height);
  if (h.blank) errors.height = 'Enter arch height.';
  else if (h.invalid || h.value === null) errors.height = 'Enter a valid height.';
  else if (!(h.value > 0)) errors.height = 'Height must be positive.';
  else if (h.value > 1e6) errors.height = 'Height is too large.';

  const w = parseNumber(input.width);
  if (w.blank) errors.width = 'Enter arch width.';
  else if (w.invalid || w.value === null) errors.width = 'Enter a valid width.';
  else if (!(w.value > 0)) errors.width = 'Width must be positive.';
  else if (w.value > 1e6) errors.width = 'Width is too large.';

  let measuredLengthMeters: number | null = null;
  if (input.geometry === 'measured') {
    const m = parseNumber(input.measuredLength);
    if (m.blank) {
      errors.measuredLength = 'Enter measured arch centerline length.';
    } else if (m.invalid || m.value === null) {
      errors.measuredLength = 'Enter a valid measured length.';
    } else if (!(m.value > 0)) {
      errors.measuredLength = 'Measured length must be positive.';
    } else {
      measuredLengthMeters = convertLengthToMeters(m.value, input.measuredUnit);
    }
  }

  const d = parseNumber(input.balloonDiameter);
  if (d.blank) errors.balloonDiameter = 'Enter inflated balloon diameter.';
  else if (d.invalid || d.value === null) {
    errors.balloonDiameter = 'Enter a valid diameter.';
  } else if (!(d.value > 0)) {
    errors.balloonDiameter = 'Diameter must be positive.';
  }

  const pf = parseNumber(input.packingFactor);
  if (pf.blank || pf.invalid || pf.value === null) {
    errors.packingFactor = 'Enter a packing factor.';
  } else if (!(pf.value > 0) || pf.value > 5) {
    errors.packingFactor = 'Packing factor must be between 0 and 5.';
  }

  let balloonsPerCluster = 4;
  let clusterSpacingFactor = 0.85;
  if (input.archType === 'clustered') {
    const bc = parseNumber(input.balloonsPerCluster);
    if (bc.blank || bc.invalid || bc.value === null) {
      errors.balloonsPerCluster = 'Enter balloons per cluster.';
    } else if (!Number.isInteger(bc.value) || bc.value < 3 || bc.value > 6) {
      errors.balloonsPerCluster = 'Choose 3–6 balloons per cluster.';
    } else {
      balloonsPerCluster = bc.value;
    }
    const cs = parseNumber(input.clusterSpacingFactor);
    if (cs.blank || cs.invalid || cs.value === null) {
      errors.clusterSpacingFactor = 'Enter cluster spacing factor.';
    } else if (!(cs.value > 0) || cs.value > 5) {
      errors.clusterSpacingFactor =
        'Cluster spacing factor must be between 0 and 5.';
    } else {
      clusterSpacingFactor = cs.value;
    }
  }

  const ex = parseNumber(input.extraPercent);
  let extraPercent = 0;
  if (ex.blank && input.extraPercent.trim() === '') {
    extraPercent = 0;
  } else if (ex.invalid || ex.value === null) {
    errors.extraPercent = 'Enter a valid extra %.';
  } else if (ex.value < 0 || ex.value > 100) {
    errors.extraPercent = 'Extra balloons must be 0–100%.';
  } else {
    extraPercent = ex.value;
  }

  let pricePerBalloon: number | null = null;
  let balloonsPerPack: number | null = null;
  let pricePerPack: number | null = null;

  if (input.pricingMode === 'individual') {
    const p = parseNumber(input.pricePerBalloon);
    if (p.blank) errors.pricePerBalloon = 'Enter price per balloon.';
    else if (p.invalid || p.value === null) {
      errors.pricePerBalloon = 'Enter a valid price.';
    } else if (p.value < 0) {
      errors.pricePerBalloon = 'Price cannot be negative.';
    } else {
      pricePerBalloon = p.value;
    }
  } else {
    const bp = parseNumber(input.balloonsPerPack);
    if (bp.blank || bp.invalid || bp.value === null) {
      errors.balloonsPerPack = 'Enter balloons per pack.';
    } else if (!(bp.value > 0) || !Number.isInteger(bp.value)) {
      errors.balloonsPerPack = 'Pack size must be a positive whole number.';
    } else {
      balloonsPerPack = bp.value;
    }
    const pp = parseNumber(input.pricePerPack);
    if (pp.blank) errors.pricePerPack = 'Enter price per pack.';
    else if (pp.invalid || pp.value === null) {
      errors.pricePerPack = 'Enter a valid pack price.';
    } else if (pp.value < 0) {
      errors.pricePerPack = 'Pack price cannot be negative.';
    } else {
      pricePerPack = pp.value;
    }
  }

  const colorCount = Number(input.colorCount);
  const colorsParsed = parseColors(colorCount, input.colors);
  if (!colorsParsed.ok) errors.colors = colorsParsed.message;

  const mats = parseMaterials(input.materials);
  if (!mats.ok) errors.materials = mats.message;

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateBalloonArch({
    heightMeters: convertLengthToMeters(h.value!, input.dimUnit),
    widthMeters: convertLengthToMeters(w.value!, input.dimUnit),
    geometry: input.geometry,
    measuredLengthMeters,
    archType: input.archType,
    balloonDiameterMeters: convertDiameterToMeters(
      d.value!,
      input.diameterUnit,
    ),
    packingFactor: pf.value!,
    balloonsPerCluster,
    clusterSpacingFactor,
    extraPercent,
    pricingMode: input.pricingMode,
    balloonKind: input.balloonKind,
    pricePerBalloon,
    balloonsPerPack,
    pricePerPack,
    currency: input.currency,
    colors: colorsParsed.ok ? colorsParsed.items : [],
    materials: mats.ok ? mats.items : [],
    dimUnit: input.dimUnit,
    diameterUnit: input.diameterUnit,
  });

  if (!result) {
    errors.form = 'This combination does not produce a finite estimate.';
    return { isValid: false, errors, result: null };
  }

  return { isValid: true, errors: {}, result };
}
