/**
 * RAID capacity engine — pure formulas (equal disk size S).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  getRaidMinimumDisks,
  type RaidInput,
  type RaidLevel,
  type RaidResult,
  type StorageUnit,
} from './types';
import { bytesToStorage, storageToBytes } from './units';

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

export function calculateRawCapacity(n: number, sBytes: number): number {
  return n * sBytes;
}

export interface RaidCapacityParts {
  usableBytes: number;
  redundantBytes: number;
  efficiencyPct: number;
  guaranteedFailures: number;
  faultToleranceText: string;
  disksPerGroup: number | null;
  groups: number | null;
}

export function calculateUsableCapacity(
  level: RaidLevel,
  n: number,
  sBytes: number,
  disksPerGroup?: number
): RaidCapacityParts {
  const raw = n * sBytes;

  switch (level) {
    case 'raid0':
      return {
        usableBytes: raw,
        redundantBytes: 0,
        efficiencyPct: 100,
        guaranteedFailures: 0,
        faultToleranceText:
          '0 guaranteed — any single disk failure destroys the array.',
        disksPerGroup: null,
        groups: null,
      };
    case 'raid1':
      return {
        usableBytes: sBytes,
        redundantBytes: (n - 1) * sBytes,
        efficiencyPct: 100 / n,
        guaranteedFailures: n - 1,
        faultToleranceText: `Up to ${n - 1} failures while one valid mirror copy remains.`,
        disksPerGroup: null,
        groups: null,
      };
    case 'raid5':
      return {
        usableBytes: (n - 1) * sBytes,
        redundantBytes: sBytes,
        efficiencyPct: ((n - 1) / n) * 100,
        guaranteedFailures: 1,
        faultToleranceText: '1 disk failure (rebuild required; URE risk remains).',
        disksPerGroup: null,
        groups: null,
      };
    case 'raid6':
      return {
        usableBytes: (n - 2) * sBytes,
        redundantBytes: 2 * sBytes,
        efficiencyPct: ((n - 2) / n) * 100,
        guaranteedFailures: 2,
        faultToleranceText: '2 concurrent disk failures.',
        disksPerGroup: null,
        groups: null,
      };
    case 'raid10': {
      if (n % 2 !== 0) {
        throw new Error('RAID 10 requires an even number of disks.');
      }
      return {
        usableBytes: (n / 2) * sBytes,
        redundantBytes: (n / 2) * sBytes,
        efficiencyPct: 50,
        guaranteedFailures: 1,
        faultToleranceText:
          '≥1 guaranteed; multiple failures possible if they hit different mirror pairs (not unconditional).',
        disksPerGroup: 2,
        groups: n / 2,
      };
    }
    case 'raid0_1': {
      if (n % 2 !== 0) {
        throw new Error('RAID 0+1 requires an even number of disks.');
      }
      return {
        usableBytes: (n / 2) * sBytes,
        redundantBytes: (n / 2) * sBytes,
        efficiencyPct: 50,
        guaranteedFailures: 1,
        faultToleranceText:
          'Depends on which side fails — not identical to RAID 10 pair isolation.',
        disksPerGroup: n / 2,
        groups: 2,
      };
    }
    case 'raid50': {
      const k = disksPerGroup ?? 0;
      if (!(k >= 3) || n % k !== 0) {
        throw new Error(
          'RAID 50 needs N divisible by disks-per-group K, with K ≥ 3.'
        );
      }
      const m = n / k;
      if (m < 2) {
        throw new Error('RAID 50 needs at least two RAID 5 subgroups.');
      }
      const usable = m * (k - 1) * sBytes;
      return {
        usableBytes: usable,
        redundantBytes: raw - usable,
        efficiencyPct: (usable / raw) * 100,
        guaranteedFailures: 1,
        faultToleranceText:
          '≥1 per RAID 5 subgroup if no subgroup loses more than one disk.',
        disksPerGroup: k,
        groups: m,
      };
    }
    case 'raid60': {
      const k = disksPerGroup ?? 0;
      if (!(k >= 4) || n % k !== 0) {
        throw new Error(
          'RAID 60 needs N divisible by disks-per-group K, with K ≥ 4.'
        );
      }
      const m = n / k;
      if (m < 2) {
        throw new Error('RAID 60 needs at least two RAID 6 subgroups.');
      }
      const usable = m * (k - 2) * sBytes;
      return {
        usableBytes: usable,
        redundantBytes: raw - usable,
        efficiencyPct: (usable / raw) * 100,
        guaranteedFailures: 2,
        faultToleranceText:
          'Up to 2 failures per RAID 6 subgroup (layout-dependent across groups).',
        disksPerGroup: k,
        groups: m,
      };
    }
    case 'raid1e': {
      const usable = Math.floor(n / 2) * sBytes;
      return {
        usableBytes: usable,
        redundantBytes: raw - usable,
        efficiencyPct: (usable / raw) * 100,
        guaranteedFailures: 1,
        faultToleranceText:
          'Typically ≥1; exact tolerance is layout-dependent (enhanced mirror).',
        disksPerGroup: null,
        groups: null,
      };
    }
    case 'jbod':
      return {
        usableBytes: raw,
        redundantBytes: 0,
        efficiencyPct: 100,
        guaranteedFailures: 0,
        faultToleranceText:
          'No RAID redundancy — each disk failure loses that disk’s data only (JBOD ≠ RAID).',
        disksPerGroup: null,
        groups: null,
      };
  }
}

export function convertRaid(input: RaidInput): RaidResult | { error: string } {
  const n = Number(input.disks);
  const cap = Number(input.diskCapacity);
  const kRaw = Number(input.disksPerGroup);
  const min = getRaidMinimumDisks(input.level);

  if (!Number.isInteger(n) || !(n >= 1)) {
    return { error: 'Number of disks must be a positive integer.' };
  }
  if (!(cap > 0) || !Number.isFinite(cap)) {
    return { error: 'Disk capacity must be greater than zero.' };
  }
  if (n < min) {
    return {
      error: `${input.level} requires at least ${min} disks (got ${n}).`,
    };
  }

  const sBytes = storageToBytes(cap, input.capacityUnit);
  let parts: RaidCapacityParts;
  try {
    const needsGroup =
      input.level === 'raid50' || input.level === 'raid60';
    parts = calculateUsableCapacity(
      input.level,
      n,
      sBytes,
      needsGroup ? kRaw : undefined
    );
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'RAID calculation failed.',
    };
  }

  const rawBytes = calculateRawCapacity(n, sBytes);
  const levelLabel =
    input.level === 'jbod'
      ? 'JBOD'
      : input.level === 'raid0_1'
        ? 'RAID 0+1'
        : input.level.toUpperCase().replace('RAID', 'RAID ');

  return {
    level: input.level,
    disks: n,
    diskBytes: sBytes,
    rawBytes,
    usableBytes: parts.usableBytes,
    redundantBytes: parts.redundantBytes,
    efficiencyPct: parts.efficiencyPct,
    faultToleranceText: parts.faultToleranceText,
    guaranteedFailures: parts.guaranteedFailures,
    disksPerGroup: parts.disksPerGroup,
    groups: parts.groups,
    minDisks: min,
    summaryText: [
      'RAID Calculator',
      `Level: ${levelLabel}`,
      `Disks: ${n} × ${trimNum(cap)} ${input.capacityUnit}`,
      `Raw: ${trimNum(bytesToStorage(rawBytes, input.displayUnit))} ${input.displayUnit}`,
      `Usable: ${trimNum(bytesToStorage(parts.usableBytes, input.displayUnit))} ${input.displayUnit}`,
      `Redundant: ${trimNum(bytesToStorage(parts.redundantBytes, input.displayUnit))} ${input.displayUnit}`,
      `Efficiency: ${trimNum(parts.efficiencyPct)}%`,
      `Fault tolerance: ${parts.faultToleranceText}`,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: RaidResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatStorage(
  bytes: number,
  unit: StorageUnit
): string {
  return `${trimNum(bytesToStorage(bytes, unit))} ${unit}`;
}

export function formatPct(n: number): string {
  return `${trimNum(n)}%`;
}
