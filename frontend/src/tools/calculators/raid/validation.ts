import { convertRaid } from './calculation';
import {
  getRaidMinimumDisks,
  type RaidFieldErrors,
  type RaidInput,
  type RaidResult,
} from './types';

export function validateRAIDConfiguration(input: RaidInput): RaidFieldErrors {
  const errors: RaidFieldErrors = {};
  const min = getRaidMinimumDisks(input.level);

  const disksRaw = input.disks.trim();
  if (disksRaw === '') {
    errors.disks = 'Number of disks is required.';
  } else {
    const n = Number(disksRaw);
    if (!Number.isFinite(n) || !Number.isInteger(n)) {
      errors.disks = 'Disk count must be a whole number.';
    } else if (n < 1) {
      errors.disks = 'Disk count must be at least 1.';
    } else if (n < min) {
      errors.disks = `This level needs at least ${min} disks.`;
    } else if (
      (input.level === 'raid10' || input.level === 'raid0_1') &&
      n % 2 !== 0
    ) {
      errors.disks = 'This level requires an even disk count.';
    }
  }

  const capRaw = input.diskCapacity.trim();
  if (capRaw === '') {
    errors.diskCapacity = 'Disk capacity is required.';
  } else {
    const c = Number(capRaw);
    if (!Number.isFinite(c) || !(c > 0)) {
      errors.diskCapacity = 'Disk capacity must be greater than zero.';
    }
  }

  if (input.level === 'raid50' || input.level === 'raid60') {
    const kRaw = input.disksPerGroup.trim();
    if (kRaw === '') {
      errors.disksPerGroup = 'Disks per group is required.';
    } else {
      const k = Number(kRaw);
      const n = Number(input.disks);
      const minK = input.level === 'raid50' ? 3 : 4;
      if (!Number.isInteger(k) || k < minK) {
        errors.disksPerGroup = `Disks per group must be an integer ≥ ${minK}.`;
      } else if (Number.isInteger(n) && n % k !== 0) {
        errors.disksPerGroup = `Disk count must be divisible by ${k}.`;
      } else if (Number.isInteger(n) && n / k < 2) {
        errors.disksPerGroup = 'Need at least two subgroups.';
      }
    }
  }

  return errors;
}

export function evaluateRaid(input: RaidInput): {
  errors: RaidFieldErrors;
  result: RaidResult | null;
} {
  const errors = validateRAIDConfiguration(input);
  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const converted = convertRaid(input);
  if ('error' in converted) {
    errors.form = converted.error;
    return { errors, result: null };
  }

  return { errors, result: converted };
}
