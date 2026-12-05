/**
 * Calculated free & bioavailable testosterone — Vermeulen et al. 1999.
 *
 * Ka(albumin) = 3.6×10⁴ L/mol
 * Kt(SHBG) = 1×10⁹ L/mol
 * N = 1 + Ka × [albumin mol/L]
 * Solve for free T F (mol/L):
 *   Kt·N·F² + [Kt·(SHBG − TT) + N]·F − TT = 0  (positive root)
 * Albumin-bound T = (N − 1)·F
 * Bioavailable T (CBAT) = N·F
 * FT% = 100·F/TT ; CBAT% = 100·N·F/TT
 *
 * Source: Vermeulen A, Verdonck L, Kaufman JM. Clin Chem. 1999;45:100–104.
 * Educational estimate — not a direct free-T assay; caution in pregnancy /
 * competing steroids.
 */

import type {
  AlbuminUnit,
  FreeTestosteroneResult,
  ShbgUnit,
  TestosteroneUnit,
} from './types';

export const KA_ALBUMIN = 3.6e4;
export const KT_SHBG = 1e9;
/** Conventional albumin molecular weight (g/mol) used with Vermeulen. */
export const ALBUMIN_MW = 69000;
/** Testosterone molecular weight (g/mol). */
export const TESTOSTERONE_MW = 288.42;
/** ng/dL → nmol/L factor for testosterone. */
export const NGDL_TO_NMOL_L = 10 / TESTOSTERONE_MW; // ≈ 0.03467

export function albuminToMolPerL(value: number, unit: AlbuminUnit): number {
  const gPerL = unit === 'g/dL' ? value * 10 : value;
  return gPerL / ALBUMIN_MW;
}

export function albuminFromMolPerL(
  molPerL: number,
  unit: AlbuminUnit,
): number {
  const gPerL = molPerL * ALBUMIN_MW;
  return unit === 'g/dL' ? gPerL / 10 : gPerL;
}

export function testosteroneToMolPerL(
  value: number,
  unit: TestosteroneUnit,
): number {
  let nmolPerL: number;
  if (unit === 'ng/dL') nmolPerL = value * NGDL_TO_NMOL_L;
  else if (unit === 'ng/mL') nmolPerL = value * 100 * NGDL_TO_NMOL_L;
  else nmolPerL = value;
  return nmolPerL * 1e-9;
}

export function testosteroneFromMolPerL(
  molPerL: number,
  unit: TestosteroneUnit,
): number {
  const nmolPerL = molPerL * 1e9;
  if (unit === 'ng/dL') return nmolPerL / NGDL_TO_NMOL_L;
  if (unit === 'ng/mL') return nmolPerL / NGDL_TO_NMOL_L / 100;
  return nmolPerL;
}

export function shbgToMolPerL(value: number, unit: ShbgUnit): number {
  // SHBG ≈ 100 kDa; µg/mL → nmol/L ≈ ×10 (common clinical approximation).
  const nmolPerL = unit === 'µg/mL' ? value * 10 : value;
  return nmolPerL * 1e-9;
}

export function shbgFromMolPerL(molPerL: number, unit: ShbgUnit): number {
  const nmolPerL = molPerL * 1e9;
  return unit === 'µg/mL' ? nmolPerL / 10 : nmolPerL;
}

export function solveFreeTestosteroneMolPerL(
  ttMolPerL: number,
  shbgMolPerL: number,
  albuminMolPerL: number,
): number | null {
  if (
    !(ttMolPerL > 0) ||
    !(shbgMolPerL >= 0) ||
    !(albuminMolPerL > 0) ||
    !Number.isFinite(ttMolPerL) ||
    !Number.isFinite(shbgMolPerL) ||
    !Number.isFinite(albuminMolPerL)
  ) {
    return null;
  }

  const N = 1 + KA_ALBUMIN * albuminMolPerL;
  const a = KT_SHBG * N;
  const b = KT_SHBG * (shbgMolPerL - ttMolPerL) + N;
  const c = -ttMolPerL;
  const disc = b * b - 4 * a * c;
  if (!(disc >= 0) || !(a > 0)) return null;
  const F = (-b + Math.sqrt(disc)) / (2 * a);
  if (!(F > 0) || !Number.isFinite(F) || F > ttMolPerL) return null;
  return F;
}

export function roundDisplay(value: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(value * f) / f;
}

export function calculateFreeTestosterone(input: {
  albumin: number;
  albuminUnit: AlbuminUnit;
  totalTestosterone: number;
  testosteroneUnit: TestosteroneUnit;
  shbg: number;
  shbgUnit: ShbgUnit;
}): FreeTestosteroneResult | null {
  const albMol = albuminToMolPerL(input.albumin, input.albuminUnit);
  const ttMol = testosteroneToMolPerL(
    input.totalTestosterone,
    input.testosteroneUnit,
  );
  const shbgMol = shbgToMolPerL(input.shbg, input.shbgUnit);
  const freeMol = solveFreeTestosteroneMolPerL(ttMol, shbgMol, albMol);
  if (freeMol === null) return null;

  const N = 1 + KA_ALBUMIN * albMol;
  const bioMol = N * freeMol;
  const freeNgDl = testosteroneFromMolPerL(freeMol, 'ng/dL');
  const bioNgDl = testosteroneFromMolPerL(bioMol, 'ng/dL');
  const freePercent = (100 * freeMol) / ttMol;
  const bioPercent = (100 * bioMol) / ttMol;

  return {
    freeNgDl,
    freePercent,
    bioavailableNgDl: bioNgDl,
    bioavailablePercent: bioPercent,
    formattedFree: roundDisplay(freeNgDl, 2).toFixed(2),
    formattedBioavailable: roundDisplay(bioNgDl, 2).toFixed(2),
    formattedFreePercent: roundDisplay(freePercent, 2).toFixed(2),
    formattedBioavailablePercent: roundDisplay(bioPercent, 2).toFixed(2),
    disclaimer:
      'Vermeulen mass-action estimate of free and bioavailable testosterone — not a direct free-T assay. Binding assumptions fail with pregnancy or competing steroids; interpret with a clinician.',
  };
}
