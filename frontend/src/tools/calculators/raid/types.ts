/**
 * RAID Calculator — usable capacity, redundancy, efficiency, fault tolerance.
 */

export const MODEL_NOTE =
  'Theoretical array capacity before filesystem overhead, spare allocation, and controller metadata. Equal-size disks assumed (smallest disk rules mixed sets). RAID is not a backup.';

export const DISCLAIMER =
  'Educational RAID capacity model. Rebuild windows, URE risk, and vendor layouts can reduce practical resilience. Keep independent backups.';

export const GUIDANCE_NOTE =
  'Pick a RAID level, enter disk count and equal disk size. Defaults: RAID 5 · 4 × 2 TB. Nested RAID 50/60 need disks-per-group.';

export type RaidLevel =
  | 'raid0'
  | 'raid1'
  | 'raid5'
  | 'raid6'
  | 'raid10'
  | 'raid0_1'
  | 'raid50'
  | 'raid60'
  | 'raid1e'
  | 'jbod';

export const RAID_OPTIONS: readonly {
  value: RaidLevel;
  label: string;
  minDisks: number;
}[] = [
  { value: 'raid0', label: 'RAID 0 — Striping', minDisks: 2 },
  { value: 'raid1', label: 'RAID 1 — Mirroring', minDisks: 2 },
  { value: 'raid5', label: 'RAID 5 — Distributed parity', minDisks: 3 },
  { value: 'raid6', label: 'RAID 6 — Dual distributed parity', minDisks: 4 },
  { value: 'raid10', label: 'RAID 10 — Mirrored striping', minDisks: 4 },
  { value: 'raid0_1', label: 'RAID 0+1 — Mirrored stripes', minDisks: 4 },
  { value: 'raid50', label: 'RAID 50 — Striped RAID 5', minDisks: 6 },
  { value: 'raid60', label: 'RAID 60 — Striped RAID 6', minDisks: 8 },
  { value: 'raid1e', label: 'RAID 1E — Enhanced mirroring', minDisks: 3 },
  { value: 'jbod', label: 'JBOD — Just a bunch of disks', minDisks: 1 },
];

export type StorageUnit =
  | 'B'
  | 'KB'
  | 'MB'
  | 'GB'
  | 'TB'
  | 'PB'
  | 'KiB'
  | 'MiB'
  | 'GiB'
  | 'TiB'
  | 'PiB';

export const STORAGE_UNITS: readonly {
  value: StorageUnit;
  label: string;
}[] = [
  { value: 'B', label: 'B' },
  { value: 'KB', label: 'KB' },
  { value: 'MB', label: 'MB' },
  { value: 'GB', label: 'GB' },
  { value: 'TB', label: 'TB' },
  { value: 'PB', label: 'PB' },
  { value: 'KiB', label: 'KiB' },
  { value: 'MiB', label: 'MiB' },
  { value: 'GiB', label: 'GiB' },
  { value: 'TiB', label: 'TiB' },
  { value: 'PiB', label: 'PiB' },
];

export interface RaidInput {
  level: RaidLevel;
  disks: string;
  diskCapacity: string;
  capacityUnit: StorageUnit;
  /** Disks per RAID 5/6 subgroup for RAID 50/60. */
  disksPerGroup: string;
  displayUnit: StorageUnit;
}

export interface RaidResult {
  level: RaidLevel;
  disks: number;
  diskBytes: number;
  rawBytes: number;
  usableBytes: number;
  redundantBytes: number;
  efficiencyPct: number;
  faultToleranceText: string;
  guaranteedFailures: number;
  disksPerGroup: number | null;
  groups: number | null;
  minDisks: number;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type RaidFieldErrors = {
  form?: string;
  disks?: string;
  diskCapacity?: string;
  disksPerGroup?: string;
};

export function createEmptyInput(): RaidInput {
  return {
    level: 'raid5',
    disks: '4',
    diskCapacity: '2',
    capacityUnit: 'TB',
    disksPerGroup: '3',
    displayUnit: 'TB',
  };
}

export function createBlankInput(): RaidInput {
  return {
    ...createEmptyInput(),
    disks: '',
    diskCapacity: '',
    disksPerGroup: '',
  };
}

export function getRaidMinimumDisks(level: RaidLevel): number {
  return RAID_OPTIONS.find((o) => o.value === level)?.minDisks ?? 1;
}
