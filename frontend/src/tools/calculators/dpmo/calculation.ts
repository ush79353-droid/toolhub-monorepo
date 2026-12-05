import {
  DISCLAIMER,
  MODEL_NOTE,
  type DpmoResult,
  type QualityBand,
} from './types';

export function calculateTotalOpportunities(
  units: number,
  opportunitiesPerUnit: number
): number {
  return units * opportunitiesPerUnit;
}

export function calculateDPO(
  defects: number,
  totalOpportunities: number
): number | null {
  if (!(totalOpportunities > 0) || !Number.isFinite(defects) || defects < 0) {
    return null;
  }
  return defects / totalOpportunities;
}

export function calculateDPMO(
  defects: number,
  units: number,
  opportunitiesPerUnit: number
): number | null {
  const total = calculateTotalOpportunities(units, opportunitiesPerUnit);
  const dpo = calculateDPO(defects, total);
  if (dpo == null) return null;
  return dpo * 1_000_000;
}

export function calculateDPU(defects: number, units: number): number | null {
  if (!(units > 0) || !Number.isFinite(defects) || defects < 0) return null;
  return defects / units;
}

export function calculateDefectPercentage(dpo: number): number {
  return dpo * 100;
}

export function calculateDefectFreePercentage(defectPct: number): number {
  return 100 - defectPct;
}

/**
 * Approximate inverse standard normal CDF (Acklam’s rational approximation).
 * Valid for p in (0, 1).
 */
export function inverseNormalCDF(p: number): number | null {
  if (!(p > 0) || !(p < 1) || !Number.isFinite(p)) return null;

  const a = [
    -3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2,
    1.383577459627691e2, -3.066479806614716e1, 2.506628277459239,
  ];
  const b = [
    -5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2,
    6.680131188771972e1, -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838,
    -2.549732539343734, 4.374664141464968, 2.938163982698783,
  ];
  const d = [
    7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996,
    3.754408661907416,
  ];

  const plow = 0.02425;
  const phigh = 1 - plow;

  if (p < plow) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (
      (((((c[0]! * q + c[1]!) * q + c[2]!) * q + c[3]!) * q + c[4]!) * q +
        c[5]!) /
      ((((d[0]! * q + d[1]!) * q + d[2]!) * q + d[3]!) * q + 1)
    );
  }
  if (p <= phigh) {
    const q = p - 0.5;
    const r = q * q;
    return (
      ((((((a[0]! * r + a[1]!) * r + a[2]!) * r + a[3]!) * r + a[4]!) * r +
        a[5]!) *
        q) /
      (((((b[0]! * r + b[1]!) * r + b[2]!) * r + b[3]!) * r + b[4]!) * r + 1)
    );
  }
  const q = Math.sqrt(-2 * Math.log(1 - p));
  return -(
    (((((c[0]! * q + c[1]!) * q + c[2]!) * q + c[3]!) * q + c[4]!) * q +
      c[5]!) /
    ((((d[0]! * q + d[1]!) * q + d[2]!) * q + d[3]!) * q + 1)
  );
}

/**
 * Estimated sigma with conventional +1.5 long-term shift.
 * Yield = 1 − DPMO/1e6; Sigma ≈ Φ⁻¹(Yield) + 1.5
 */
export function calculateSigmaLevel(dpmo: number): number | null {
  if (!Number.isFinite(dpmo) || dpmo < 0) return null;
  if (dpmo <= 0) {
    // Practically perfect sample — cap display rather than infinity
    return 6.0 + 1.5; // educational ceiling note handled by caller label
  }
  if (dpmo >= 1_000_000) return null;
  const yieldRate = 1 - dpmo / 1_000_000;
  // Clamp away from 0/1 for numerical stability
  const p = Math.min(1 - 1e-16, Math.max(1e-16, yieldRate));
  const z = inverseNormalCDF(p);
  if (z == null || !Number.isFinite(z)) return null;
  const sigma = z + 1.5;
  if (!Number.isFinite(sigma) || sigma < 0) return null;
  return sigma;
}

export function getQualityInterpretation(dpmo: number): {
  band: QualityBand;
  label: string;
  explanation: string;
} {
  if (!(dpmo >= 0) || !Number.isFinite(dpmo)) {
    return {
      band: 'very-high',
      label: 'Invalid / undefined',
      explanation: 'Enter valid non-negative defects and positive denominators.',
    };
  }
  if (dpmo <= 3.4) {
    return {
      band: 'very-low',
      label: 'Very low defect rate',
      explanation: `${formatDpmo(dpmo)} DPMO is near the conventional 6σ (~3.4) benchmark under the 1.5-shift table—still sample-specific.`,
    };
  }
  if (dpmo <= 233) {
    return {
      band: 'low',
      label: 'Low defect rate',
      explanation: `${formatDpmo(dpmo)} DPMO is in a low range (near conventional 5σ benchmarks). Continue monitoring process stability.`,
    };
  }
  if (dpmo <= 6210) {
    return {
      band: 'moderate',
      label: 'Moderate defect rate',
      explanation: `${formatDpmo(dpmo)} DPMO suggests a moderate opportunity defect rate (around conventional 4σ territory). Improvement may still help.`,
    };
  }
  if (dpmo <= 66807) {
    return {
      band: 'high',
      label: 'High defect rate',
      explanation: `${formatDpmo(dpmo)} DPMO indicates a high defect opportunity rate. Investigate root causes and process controls.`,
    };
  }
  return {
    band: 'very-high',
    label: 'Very high defect rate',
    explanation: `${formatDpmo(dpmo)} DPMO is very high relative to common Six Sigma benchmarks. Prioritize process analysis.`,
  };
}

export function formatDpmo(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n >= 1000) return n.toFixed(1);
  if (n >= 10) return n.toFixed(2);
  if (n >= 1) return n.toFixed(3);
  return n.toPrecision(4);
}

export function formatRate(n: number): string {
  if (!Number.isFinite(n)) return '—';
  if (n === 0) return '0';
  if (n >= 0.01) return n.toFixed(4);
  return n.toExponential(3);
}

export function generateDpmoResult(args: {
  defects: number;
  units: number;
  opportunitiesPerUnit: number;
}): DpmoResult {
  const totalOpportunities = calculateTotalOpportunities(
    args.units,
    args.opportunitiesPerUnit
  );
  const dpo = calculateDPO(args.defects, totalOpportunities)!;
  const dpmo = dpo * 1_000_000;
  const dpu = calculateDPU(args.defects, args.units)!;
  const defectPercentage = calculateDefectPercentage(dpo);
  const defectFreePercentage =
    calculateDefectFreePercentage(defectPercentage);

  let sigmaLevel: number | null = null;
  let sigmaNote =
    'Estimated with Φ⁻¹(1 − DPMO/1e6) + 1.5 (long-term shift convention).';
  if (args.defects === 0) {
    sigmaLevel = 7.5; // display cap: “practically defect-free sample”
    sigmaNote =
      'Zero defects in the sample: sigma is capped for display (not infinite). Larger samples can still reveal defects.';
  } else if (dpmo >= 1_000_000) {
    sigmaLevel = null;
    sigmaNote =
      'DPMO at or above 1,000,000: yield ≤ 0 under this definition — sigma level not reported.';
  } else {
    sigmaLevel = calculateSigmaLevel(dpmo);
    if (sigmaLevel != null && args.defects === 0) {
      // unreachable
    }
  }

  const quality = getQualityInterpretation(dpmo);

  const summaryText = [
    `${formatDpmo(dpmo)} DPMO`,
    `DPO ${formatRate(dpo)}`,
    `DPU ${formatRate(dpu)}`,
    sigmaLevel != null ? `σ≈${sigmaLevel.toFixed(2)} (1.5-shift)` : null,
    quality.label,
  ]
    .filter(Boolean)
    .join(' · ');

  return {
    defects: args.defects,
    units: args.units,
    opportunitiesPerUnit: args.opportunitiesPerUnit,
    totalOpportunities,
    dpmo,
    dpo,
    dpu,
    defectPercentage,
    defectFreePercentage,
    defectsPerMillion: dpmo,
    sigmaLevel,
    sigmaNote,
    qualityBand: quality.band,
    qualityLabel: quality.label,
    qualityExplanation: quality.explanation,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: DpmoResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}
