/**
 * NEDOCS — Weiss et al., Acad Emerg Med 2004;11:38-50.
 *
 * score = −20
 *   + 85.8 × (ED patients / ED beds)
 *   + 600 × (ED admits / hospital beds)
 *   + 13.4 × (critical care patients)
 *   + 0.93 × (waiting time of longest admitted / boarding patient, hours)
 *   + 5.64 × (waiting time of longest waiting-room / door-to-bed patient, hours)
 *
 * Coefficient binding follows the Weiss publication (and MDCalc mapping):
 *   0.93 → admit boarding wait (screenshot: “last admitted patient”)
 *   5.64 → waiting-room / door-to-bed wait (screenshot: “longest waiting room patient”)
 * Omni’s prose occasionally swaps those English labels relative to the coefficients;
 * this module binds coefficients to Weiss meanings, not the swapped prose.
 *
 * Zero ED beds or hospital beds → undefined (division by zero).
 */

import type { NedocsResult, TimeUnit } from './types';

export const SOURCE_NOTE =
  'Weiss et al. NEDOCS (Acad Emerg Med 2004). 0.93× longest admit/boarding wait (h); 5.64× longest WR/door-to-bed wait (h). Labels reconciled to the publication, not swapped Omni prose.';

export const DISCLAIMER =
  'Educational overcrowding index. This tool cannot always account for all causes of overcrowding and is not a staffing order.';

export function toHours(value: number, unit: TimeUnit): number {
  return unit === 'hrs' ? value : value / 60;
}

export function interpretNedocs(score: number): string {
  if (score <= 20) return 'Not busy (0–20)';
  if (score <= 60) return 'Busy (21–60)';
  if (score <= 100) return 'Extremely busy but not overcrowded (61–100)';
  if (score <= 140) return 'Overcrowded (101–140)';
  if (score <= 180) return 'Severely overcrowded (141–180)';
  return 'Dangerously overcrowded (≥181)';
}

export function calculateNedocs(params: {
  edBeds: number;
  hospitalBeds: number;
  edPatients: number;
  criticalCare: number;
  admits: number;
  lastAdmitWaitHours: number;
  longestWrWaitHours: number;
}): NedocsResult | { error: string } {
  if (params.edBeds === 0 || params.hospitalBeds === 0) {
    return {
      error:
        'NEDOCS is undefined when ED beds or hospital beds are zero (division by zero).',
    };
  }

  const score =
    -20 +
    85.8 * (params.edPatients / params.edBeds) +
    600 * (params.admits / params.hospitalBeds) +
    13.4 * params.criticalCare +
    0.93 * params.lastAdmitWaitHours +
    5.64 * params.longestWrWaitHours;

  const rounded = Math.round(score * 10) / 10;
  return {
    score: rounded,
    bandLabel: interpretNedocs(rounded),
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
