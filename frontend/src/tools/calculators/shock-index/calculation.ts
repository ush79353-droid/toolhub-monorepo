/**
 * SI = HR / SBP
 * MAP ≈ (SBP + 2×DBP) / 3
 * MSI = HR / MAP
 * Age-adjusted SI = age_years × SI (when disclosed)
 */

export function meanArterialPressure(sbp: number, dbp: number): number {
  return (sbp + 2 * dbp) / 3;
}

export function calculateShockIndex(params: {
  hr: number;
  sbp: number;
  dbp: number | null;
  ageYears: number | null;
}): {
  si: number;
  map: number | null;
  msi: number | null;
  ageSi: number | null;
  formulaNote: string;
  disclaimer: string;
} {
  const si = params.hr / params.sbp;
  let map: number | null = null;
  let msi: number | null = null;
  if (params.dbp != null) {
    map = meanArterialPressure(params.sbp, params.dbp);
    msi = params.hr / map;
  }
  const ageSi =
    params.ageYears != null ? params.ageYears * si : null;
  return {
    si: Math.round(si * 1000) / 1000,
    map: map == null ? null : Math.round(map * 10) / 10,
    msi: msi == null ? null : Math.round(msi * 1000) / 1000,
    ageSi: ageSi == null ? null : Math.round(ageSi * 1000) / 1000,
    formulaNote:
      'SI = HR/SBP. MAP ≈ (SBP+2×DBP)/3. MSI = HR/MAP. Age SI = age×SI when disclosed.',
    disclaimer:
      'Educational vital-sign ratio — not a shock diagnosis or triage protocol.',
  };
}
