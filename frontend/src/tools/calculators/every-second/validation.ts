import { getStatisticsSnapshot } from './calculation';
import type { EverySecondInput, EverySecondSnapshot } from './types';

/** Snapshot evaluation — configuration is category open-state only. */
export function evaluateEverySecond(
  _input: EverySecondInput,
  startedAtMs: number,
  asOfMs: number
): { snapshot: EverySecondSnapshot } {
  return { snapshot: getStatisticsSnapshot(startedAtMs, asOfMs) };
}
