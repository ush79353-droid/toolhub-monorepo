/**
 * Aquarium glass thickness — Roark-style rectangular plate estimates.
 *
 * Sources / basis:
 * - Hydrostatics: P = ρ g h
 * - Vertical walls: equivalent uniform q = ρ g H / 2 (triangular hydrostatic average)
 * - Stress/deflection coefficients for four-edge simply supported rectangular plates
 *   under uniform load (Roark’s Formulas for Stress and Strain plate tables;
 *   conservative relative to fully clamped silicone joints)
 * - Characteristic tensile strengths: typical published soda-lime annealed /
 *   tempered design references (~2,800 psi / ~7,000 psi)
 * - E ≈ 71.7 GPa soda-lime float glass
 *
 * Limitations: no bracing, no hole/scratch factors, no laminated interlayer
 * model, no ASTM E1300 / EN glass design procedures.
 */

import {
  DISCLAIMER,
  E_GLASS_PA,
  GLASS_STRENGTH_PA,
  MODEL_NOTE,
  STOCK_THICKNESS_M,
  type AquariumGlassInput,
  type AquariumGlassResult,
  type GlassType,
  type PanelThicknessResult,
  type ResultStatus,
} from './types';
import {
  G,
  KG_PER_LB,
  M3_PER_US_GAL,
  formatNum,
  fromMeters,
  toMeters,
  type LengthUnit,
} from './units';

export { DISCLAIMER, MODEL_NOTE };

export function parseNumber(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') return null;
  if (/infinity|nan/i.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function calculateHydrostaticPressure(
  densityKgM3: number,
  depthM: number,
): number {
  return densityKgM3 * G * depthM;
}

/** Interpolated β (stress) and α (deflection) vs aspect ratio a/b ≥ 1. */
export function plateCoefficients(aspectRatio: number): {
  betaStress: number;
  alphaDeflection: number;
} {
  const phi = Math.max(1, aspectRatio);
  const table: readonly { phi: number; beta: number; alpha: number }[] = [
    { phi: 1.0, beta: 0.2874, alpha: 0.044 },
    { phi: 1.2, beta: 0.3762, alpha: 0.0616 },
    { phi: 1.4, beta: 0.453, alpha: 0.077 },
    { phi: 1.6, beta: 0.5172, alpha: 0.0906 },
    { phi: 1.8, beta: 0.5688, alpha: 0.1017 },
    { phi: 2.0, beta: 0.6102, alpha: 0.111 },
    { phi: 3.0, beta: 0.7134, alpha: 0.1336 },
    { phi: 5.0, beta: 0.75, alpha: 0.1422 },
  ];
  if (phi >= 5) return { betaStress: 0.75, alphaDeflection: 0.1422 };
  for (let i = 0; i < table.length - 1; i += 1) {
    const a = table[i]!;
    const b = table[i + 1]!;
    if (phi >= a.phi && phi <= b.phi) {
      const t = (phi - a.phi) / (b.phi - a.phi);
      return {
        betaStress: a.beta + t * (b.beta - a.beta),
        alphaDeflection: a.alpha + t * (b.alpha - a.alpha),
      };
    }
  }
  return { betaStress: 0.75, alphaDeflection: 0.1422 };
}

export function roundUpStockThickness(tM: number): number {
  for (const stock of STOCK_THICKNESS_M) {
    if (stock + 1e-12 >= tM) return stock;
  }
  return Math.ceil(tM * 1000) / 1000;
}

export function glassStrengthPa(
  glassType: GlassType,
  customMpa: number,
): number {
  if (glassType === 'custom') return customMpa * 1e6;
  return GLASS_STRENGTH_PA[glassType];
}

/**
 * Required thickness from σ_max = β q (b/t)² with q_design = q * SF.
 * t = b * sqrt(β q SF / σ_char)
 */
export function thicknessFromStress(
  shortSpanM: number,
  qPa: number,
  beta: number,
  safetyFactor: number,
  strengthPa: number,
): number {
  if (!(shortSpanM > 0) || !(qPa > 0) || !(strengthPa > 0) || !(safetyFactor > 0)) {
    return NaN;
  }
  return shortSpanM * Math.sqrt((beta * qPa * safetyFactor) / strengthPa);
}

export function deflectionFromThickness(
  shortSpanM: number,
  qPa: number,
  alpha: number,
  thicknessM: number,
  ePa: number = E_GLASS_PA,
): number {
  if (!(thicknessM > 0)) return NaN;
  return (alpha * qPa * shortSpanM ** 4) / (ePa * thicknessM ** 3);
}

function panelStatus(
  deflectionM: number,
  shortSpanM: number,
  calcM: number,
  stockM: number,
): { status: ResultStatus; note: string } {
  const limit = shortSpanM / 175;
  if (!Number.isFinite(calcM) || calcM > 0.05) {
    return {
      status: 'warning',
      note: 'Calculated thickness is outside the practical range of this plate model — seek professional design.',
    };
  }
  if (deflectionM > limit || deflectionM > 0.002) {
    return {
      status: 'caution',
      note: `Estimated deflection (${formatNum(deflectionM * 1000, 2)} mm) exceeds a span/175 or 2 mm rule-of-thumb — verify bracing/thickness.`,
    };
  }
  if (stockM > calcM * 1.35) {
    return {
      status: 'info',
      note: 'Rounded up to next common float stock thickness.',
    };
  }
  return {
    status: 'info',
    note: 'Preliminary plate-theory estimate with four edges supported.',
  };
}

function buildWallPanel(
  panel: PanelThicknessResult['panel'],
  lengthM: number,
  heightM: number,
  qAvgPa: number,
  sf: number,
  strengthPa: number,
): PanelThicknessResult {
  const spanLongM = Math.max(lengthM, heightM);
  const spanShortM = Math.min(lengthM, heightM);
  const aspectRatio = spanLongM / spanShortM;
  const { betaStress, alphaDeflection } = plateCoefficients(aspectRatio);
  const thicknessCalcM = thicknessFromStress(
    spanShortM,
    qAvgPa,
    betaStress,
    sf,
    strengthPa,
  );
  const thicknessStockM = roundUpStockThickness(thicknessCalcM);
  const deflectionM = deflectionFromThickness(
    spanShortM,
    qAvgPa * sf,
    alphaDeflection,
    thicknessStockM,
  );
  const { status, note } = panelStatus(
    deflectionM,
    spanShortM,
    thicknessCalcM,
    thicknessStockM,
  );
  return {
    panel,
    spanShortM,
    spanLongM,
    aspectRatio,
    betaStress,
    alphaDeflection,
    pressurePa: qAvgPa,
    thicknessCalcM,
    thicknessStockM,
    deflectionM,
    status,
    note,
  };
}

function buildBottomPanel(args: {
  lengthM: number;
  widthM: number;
  waterDepthM: number;
  density: number;
  sf: number;
  strengthPa: number;
  support: 'full' | 'perimeter';
  wallStockM: number;
}): PanelThicknessResult {
  const {
    lengthM,
    widthM,
    waterDepthM,
    density,
    sf,
    strengthPa,
    support,
    wallStockM,
  } = args;
  const q = calculateHydrostaticPressure(density, waterDepthM); // uniform on bottom
  const spanLongM = Math.max(lengthM, widthM);
  const spanShortM = Math.min(lengthM, widthM);
  const aspectRatio = spanLongM / spanShortM;
  const { betaStress, alphaDeflection } = plateCoefficients(aspectRatio);

  if (support === 'full') {
    const thicknessStockM = wallStockM;
    return {
      panel: 'bottom',
      spanShortM,
      spanLongM,
      aspectRatio,
      betaStress,
      alphaDeflection,
      pressurePa: q,
      thicknessCalcM: wallStockM,
      thicknessStockM,
      deflectionM: 0,
      status: 'caution',
      note: 'Fully supported bottom: plate bending is not the governing model. Matching wall stock thickness for handling/abrasion — verify with the fabricator.',
    };
  }

  const thicknessCalcM = thicknessFromStress(
    spanShortM,
    q,
    betaStress,
    sf,
    strengthPa,
  );
  const thicknessStockM = roundUpStockThickness(thicknessCalcM);
  const deflectionM = deflectionFromThickness(
    spanShortM,
    q * sf,
    alphaDeflection,
    thicknessStockM,
  );
  const { status, note } = panelStatus(
    deflectionM,
    spanShortM,
    thicknessCalcM,
    thicknessStockM,
  );
  return {
    panel: 'bottom',
    spanShortM,
    spanLongM,
    aspectRatio,
    betaStress,
    alphaDeflection,
    pressurePa: q,
    thicknessCalcM,
    thicknessStockM,
    deflectionM,
    status,
    note: `Perimeter-supported bottom under uniform water load. ${note}`,
  };
}

/** Glass volume without double-counting edges (sum of five panels). */
export function calculateGlassPanelVolume(
  lengthM: number,
  widthM: number,
  heightM: number,
  wallTM: number,
  bottomTM: number,
): number {
  const frontBack = 2 * lengthM * heightM * wallTM;
  const sides = 2 * widthM * heightM * wallTM;
  const bottom = lengthM * widthM * bottomTM;
  return frontBack + sides + bottom;
}

export function calculateAquariumVolumeM3(
  lengthM: number,
  widthM: number,
  heightM: number,
): number {
  return lengthM * widthM * heightM;
}

export function kgToLb(kg: number): number {
  return kg / KG_PER_LB;
}

export function formatThickness(m: number, unit: LengthUnit): string {
  const v = fromMeters(m, unit);
  const digits = unit === 'mm' ? 1 : unit === 'in' ? 3 : 2;
  return `${formatNum(v, digits)} ${unit}`;
}

export function calculateAquariumGlass(
  dims: {
    lengthM: number;
    widthM: number;
    heightM: number;
    waterDepthM: number;
    safetyFactor: number;
    glassType: GlassType;
    strengthPa: number;
    waterDensity: number;
    glassDensity: number;
    bottomSupport: 'full' | 'perimeter';
    extraWeightKg: number;
  },
): AquariumGlassResult {
  const {
    lengthM,
    widthM,
    heightM,
    waterDepthM,
    safetyFactor,
    glassType,
    strengthPa,
    waterDensity,
    glassDensity,
    bottomSupport,
    extraWeightKg,
  } = dims;

  const pMax = calculateHydrostaticPressure(waterDensity, waterDepthM);
  const qWall = pMax / 2;

  const front = buildWallPanel(
    'front',
    lengthM,
    waterDepthM,
    qWall,
    safetyFactor,
    strengthPa,
  );
  const back = { ...front, panel: 'back' as const };
  const left = buildWallPanel(
    'left',
    widthM,
    waterDepthM,
    qWall,
    safetyFactor,
    strengthPa,
  );
  const right = { ...left, panel: 'right' as const };

  const wallThicknessStockM = Math.max(
    front.thicknessStockM,
    left.thicknessStockM,
  );

  const bottom = buildBottomPanel({
    lengthM,
    widthM,
    waterDepthM,
    density: waterDensity,
    sf: safetyFactor,
    strengthPa,
    support: bottomSupport,
    wallStockM: wallThicknessStockM,
  });

  const panels = [front, back, left, right, bottom];
  const volumeM3 = calculateAquariumVolumeM3(lengthM, widthM, heightM);
  // Net water surface after wall thickness (internal L−2t, W−2t) when stock known
  const innerL = Math.max(0, lengthM - 2 * wallThicknessStockM);
  const innerW = Math.max(0, widthM - 2 * wallThicknessStockM);
  const netWaterAreaM2 = innerL * innerW;

  const glassVolumeM3 = calculateGlassPanelVolume(
    lengthM,
    widthM,
    heightM,
    wallThicknessStockM,
    bottom.thicknessStockM,
  );
  const glassWeightKg = glassVolumeM3 * glassDensity;
  const waterWeightKg = volumeM3 * waterDensity;
  const totalWeightKg = glassWeightKg + waterWeightKg + extraWeightKg;

  const statuses = panels.map((p) => p.status);
  let overallStatus: ResultStatus = 'info';
  if (statuses.includes('warning')) overallStatus = 'warning';
  else if (statuses.includes('caution')) overallStatus = 'caution';

  const warnings = [
    DISCLAIMER,
    ...panels.filter((p) => p.status !== 'info').map((p) => `${p.panel}: ${p.note}`),
  ];
  if (waterDepthM > heightM + 1e-9) {
    warnings.push('Water depth exceeds tank height — check inputs.');
    overallStatus = 'warning';
  }
  if (lengthM > 3 || widthM > 2 || waterDepthM > 1.2) {
    warnings.push(
      'Large aquarium dimensions: this educational plate model is not a substitute for professional structural design.',
    );
    if (overallStatus === 'info') overallStatus = 'caution';
  }

  const assumptions = [
    'Four edges supported (simply supported plate coefficients — conservative vs clamped).',
    'Walls loaded with average hydrostatic pressure ρgH/2.',
    bottomSupport === 'full'
      ? 'Bottom assumed continuously supported (no plate bending design).'
      : 'Bottom assumed perimeter-supported under uniform ρgH.',
    `Glass E = ${E_GLASS_PA / 1e9} GPa; characteristic strength = ${formatNum(strengthPa / 1e6, 2)} MPa; SF = ${safetyFactor}.`,
    'No top bracing, no laminated shear transfer, no scratch/hole stress concentration.',
  ];

  return {
    lengthM,
    widthM,
    heightM,
    waterDepthM,
    safetyFactor,
    glassType,
    strengthPa,
    eGlassPa: E_GLASS_PA,
    waterDensity,
    glassDensity,
    bottomSupport,
    volumeM3,
    volumeL: volumeM3 * 1000,
    volumeUssgal: volumeM3 / M3_PER_US_GAL,
    netWaterAreaM2,
    hydrostaticMaxPa: pMax,
    panels,
    wallThicknessStockM,
    bottomThicknessStockM: bottom.thicknessStockM,
    glassVolumeM3,
    glassWeightKg,
    waterWeightKg,
    extraWeightKg,
    totalWeightKg,
    overallStatus,
    assumptions,
    warnings,
    summaryText: `Wall ~${formatNum(wallThicknessStockM * 1000, 1)} mm · Bottom ~${formatNum(bottom.thicknessStockM * 1000, 1)} mm · Vol ${formatNum(volumeM3 * 1000, 1)} L · Total ~${formatNum(totalWeightKg, 1)} kg`,
  };
}

export function formatResultSummary(
  result: AquariumGlassResult,
  pageUrl: string,
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

/** Resolve string input → SI dimensions for the engine. */
export function normalizeAquariumDimensions(input: AquariumGlassInput): {
  lengthM: number;
  widthM: number;
  heightM: number;
  waterDepthM: number;
  safetyFactor: number;
  glassType: GlassType;
  strengthPa: number;
  waterDensity: number;
  glassDensity: number;
  bottomSupport: 'full' | 'perimeter';
  extraWeightKg: number;
} | null {
  const length = parseNumber(input.length);
  const width = parseNumber(input.width);
  const height = parseNumber(input.height);
  const sf = parseNumber(input.safetyFactor);
  const wdRaw = parseNumber(input.waterDensity);
  const gdRaw = parseNumber(input.glassDensity);
  if (
    length == null ||
    width == null ||
    height == null ||
    sf == null ||
    wdRaw == null ||
    gdRaw == null
  ) {
    return null;
  }
  const lengthM = toMeters(length, input.lengthUnit);
  const widthM = toMeters(width, input.widthUnit);
  const heightM = toMeters(height, input.heightUnit);
  const depthVal = parseNumber(input.waterDepth);
  const waterDepthM =
    depthVal == null
      ? heightM
      : toMeters(depthVal, input.waterDepthUnit);
  const custom = parseNumber(input.customStrengthMpa) ?? 19.2;
  const extra = parseNumber(input.extraWeightKg) ?? 0;
  return {
    lengthM,
    widthM,
    heightM,
    waterDepthM,
    safetyFactor: sf,
    glassType: input.glassType,
    strengthPa: glassStrengthPa(input.glassType, custom),
    waterDensity: wdRaw,
    glassDensity: gdRaw,
    bottomSupport: input.bottomSupport,
    extraWeightKg: Math.max(0, extra),
  };
}
