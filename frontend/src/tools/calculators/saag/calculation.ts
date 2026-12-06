/**
 * Serum–ascites albumin gradient (SAAG).
 *
 * SAAG = serum albumin − ascitic fluid albumin (same units).
 *
 * Classic portal-hypertension threshold (Runyon BA et al., teaching / AASLD
 * ascites guidance lineage):
 *   SAAG ≥ 1.1 g/dL (≥ 11 g/L) → high gradient (portal hypertension likely)
 *   SAAG < 1.1 g/dL → low gradient
 *
 * Prompt wording “high >1.1 / low <1.1” leaves equality ambiguous; this module
 * follows the widely cited ≥ 1.1 g/dL high-gradient cutoff.
 *
 * Conversion: 1 g/dL = 10 g/L.
 *
 * Educational only — SAAG supports classification of ascites; it does not
 * diagnose the underlying cause alone.
 */

import type { AlbuminUnit, SaagBand, SaagResult } from './types';

export const HIGH_GRADIENT_G_DL = 1.1;
export const G_PER_L_PER_G_DL = 10;

export const SOURCE_NOTE =
  'SAAG = serum albumin − ascitic albumin. High-gradient cutoff SAAG ≥ 1.1 g/dL follows common Runyon / AASLD ascites teaching. Convert g/L ÷ 10 to g/dL before classifying.';

export const DISCLAIMER =
  'Educational laboratory worksheet only. Use paired serum and ascitic albumin from the same clinical episode. SAAG does not by itself diagnose the cause of ascites. Patient values are not stored.';

export function albuminToGPerDl(value: number, unit: AlbuminUnit): number {
  return unit === 'g/L' ? value / G_PER_L_PER_G_DL : value;
}

export function albuminFromGPerDl(gDl: number, unit: AlbuminUnit): number {
  return unit === 'g/L' ? gDl * G_PER_L_PER_G_DL : gDl;
}

export function saagGPerDl(serumGDl: number, asciticGDl: number): number {
  return serumGDl - asciticGDl;
}

export function classifySaag(saagGDl: number): SaagBand | null {
  if (!Number.isFinite(saagGDl)) return null;
  return saagGDl >= HIGH_GRADIENT_G_DL ? 'high' : 'low';
}

export function formatSaag(value: number, unit: AlbuminUnit): string {
  const display = unit === 'g/L' ? value * G_PER_L_PER_G_DL : value;
  const rounded = Math.round(display * 1000) / 1000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function calculateSaag(
  serum: number,
  ascitic: number,
  unit: AlbuminUnit,
): SaagResult | null {
  if (
    !Number.isFinite(serum) ||
    !Number.isFinite(ascitic) ||
    serum < 0 ||
    ascitic < 0
  ) {
    return null;
  }
  const serumGDl = albuminToGPerDl(serum, unit);
  const asciticGDl = albuminToGPerDl(ascitic, unit);
  const saag = saagGPerDl(serumGDl, asciticGDl);
  const band = classifySaag(saag);
  if (!band) return null;

  return {
    saagGPerDl: saag,
    formattedSaag: formatSaag(saag, unit),
    unit,
    band,
    bandLabel: band === 'high' ? 'High gradient' : 'Low gradient',
    interpretation:
      band === 'high'
        ? `SAAG ${formatSaag(saag, unit)} ${unit} is ≥ 1.1 g/dL (high gradient) — portal hypertension is more likely among ascites causes, pending clinical correlation.`
        : `SAAG ${formatSaag(saag, unit)} ${unit} is < 1.1 g/dL (low gradient) — portal hypertension is less likely; consider other ascites etiologies with clinical correlation.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
