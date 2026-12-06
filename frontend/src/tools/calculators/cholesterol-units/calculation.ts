/**
 * Cholesterol / triglyceride unit conversion (NCBI Bookshelf NBK83505 factors).
 * Cholesterol (total/HDL/LDL): mmol/L = mg/dL / 38.67
 * Triglycerides: mmol/L = mg/dL / 88.57
 */

export const CHOL_MG_PER_MMOL = 38.67;
export const TRIG_MG_PER_MMOL = 88.57;

export function cholMgToMmol(mgDl: number): number {
  return mgDl / CHOL_MG_PER_MMOL;
}
export function cholMmolToMg(mmolL: number): number {
  return mmolL * CHOL_MG_PER_MMOL;
}
export function trigMgToMmol(mgDl: number): number {
  return mgDl / TRIG_MG_PER_MMOL;
}
export function trigMmolToMg(mmolL: number): number {
  return mmolL * TRIG_MG_PER_MMOL;
}

export function formatConcentration(value: number, digits = 3): string {
  return String(Number(value.toFixed(digits)));
}
