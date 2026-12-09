/**
 * Fundamental Counting Principle — product of stage choice counts.
 */

export const MODEL_NOTE =
  'Enter the number of independent choices at each stage. The total number of outcomes is the product of those counts.';

export const DISCLAIMER =
  'Educational counting helper. Assumes every choice at one stage can combine with every choice at the others (independent successive stages). Exact BigInt multiplication.';

export const MIN_STAGES = 1;
export const MAX_STAGES = 20;
export const MAX_CHOICE = 1_000_000;

export interface CountingStage {
  id: string;
  choices: string;
}

export interface FcpInput {
  stages: CountingStage[];
}

export interface FcpResult {
  values: readonly number[];
  product: string;
  productGrouped: string;
  formula: string;
  stageCount: number;
  primaryResult: string;
  steps: readonly string[];
  secondaryLines: readonly string[];
  explanation: string;
}

export type FcpFieldErrors = {
  form?: string;
  stages?: Record<string, string>;
};

let stageSeq = 0;
export function nextStageId(): string {
  stageSeq += 1;
  return `fcp-stage-${stageSeq}`;
}

export function makeStage(choices = ''): CountingStage {
  return { id: nextStageId(), choices };
}

export function createDefaultInput(): FcpInput {
  return {
    stages: [makeStage('4'), makeStage('3'), makeStage('2'), makeStage('1')],
  };
}

export function createBlankInput(): FcpInput {
  return {
    stages: [makeStage(), makeStage(), makeStage(), makeStage()],
  };
}

export function ordinalLabel(index: number): string {
  const n = index + 1;
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}
