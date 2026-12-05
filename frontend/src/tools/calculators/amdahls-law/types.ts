/**
 * Amdahl's Law Calculator — theoretical speedup from parallelizing fraction P on N processors.
 *
 * S(N)=1/((1−P)+P/N). Max=1/(1−P) for P<1. Time units are labels only.
 */

export const MODEL_NOTE =
  'S(N)=1/((1−P)+P/N). Sequential Sf=1−P. Max speedup=1/Sf (∞ if P=1). Improved time=T₀/S. Time reduction≠performance improvement (S−1)×100%.';

export const DISCLAIMER =
  'Theoretical fixed-workload model. Real speedups are lower due to communication, synchronization, memory bandwidth, and uneven work.';

export const GUIDANCE_NOTE =
  'Enter parallelizable fraction P (0–1), processor count N, and original time. Defaults: P=0.9, N=2, T₀=1 s. Optional: sequential optimization K and multi-portion model.';

export type TimeUnit = 'ms' | 's' | 'min' | 'h';

export const TIME_UNITS: readonly TimeUnit[] = ['ms', 's', 'min', 'h'];

export interface ParallelPortion {
  /** Parallelizable fraction of total work (0–1). */
  p: string;
  /** Processors assigned to this portion (≥1). */
  n: string;
}

export interface AmdahlInput {
  furtherOpen: boolean;
  parallelOpen: boolean;
  parallelFraction: string;
  processors: string;
  originalTime: string;
  timeUnit: TimeUnit;
  /** Sequential optimization factor K (≥1 typical). */
  seqOptEnabled: boolean;
  seqOptFactor: string;
  /** Multi-portion extension (portions + residual sequential). */
  multiEnabled: boolean;
  portions: ParallelPortion[];
}

export interface AmdahlResult {
  parallelFraction: number;
  sequentialFraction: number;
  processors: number;
  speedup: number;
  maxSpeedup: number | null; // null → unbounded
  originalTime: number;
  timeUnit: TimeUnit;
  improvedTime: number;
  timeReductionPercent: number;
  performanceImprovementPercent: number;
  seqOptEnabled: boolean;
  seqOptFactor: number;
  seqOptNormalizedTime: number | null;
  seqOptImprovedTime: number | null;
  seqOptSpeedup: number | null;
  multiEnabled: boolean;
  multiSpeedup: number | null;
  multiSequentialFraction: number | null;
  displaySpeedup: string;
  displayMaxSpeedup: string;
  displayImprovedTime: string;
  displayTimeReduction: string;
  displayPerfImprovement: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type AlFieldErrors = {
  form?: string;
  parallelFraction?: string;
  processors?: string;
  originalTime?: string;
  seqOptFactor?: string;
  portions?: string;
};

export function createEmptyInput(): AmdahlInput {
  return {
    furtherOpen: true,
    parallelOpen: false,
    parallelFraction: '0.9',
    processors: '2',
    originalTime: '1',
    timeUnit: 's',
    seqOptEnabled: false,
    seqOptFactor: '2',
    multiEnabled: false,
    portions: [
      { p: '0.4', n: '2' },
      { p: '0.4', n: '4' },
    ],
  };
}

export function createBlankInput(): AmdahlInput {
  return {
    furtherOpen: true,
    parallelOpen: false,
    parallelFraction: '',
    processors: '',
    originalTime: '',
    timeUnit: 's',
    seqOptEnabled: false,
    seqOptFactor: '2',
    multiEnabled: false,
    portions: [
      { p: '', n: '' },
      { p: '', n: '' },
    ],
  };
}
