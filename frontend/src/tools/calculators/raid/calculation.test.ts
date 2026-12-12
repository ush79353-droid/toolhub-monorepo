import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateUsableCapacity, convertRaid } from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { storageToBytes, bytesToStorage } from './units';
import { evaluateRaid } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const TB2 = storageToBytes(2, 'TB');

describe('raid calculator', () => {
  it('TEST 1 — RAID 0 · 4×2 TB → 8 TB', () => {
    const p = calculateUsableCapacity('raid0', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(8, 'TB'));
  });

  it('TEST 2 — RAID 1 · 2×2 TB → 2 TB', () => {
    const p = calculateUsableCapacity('raid1', 2, TB2);
    assert.equal(p.usableBytes, TB2);
    assert.equal(p.guaranteedFailures, 1);
  });

  it('TEST 3 — four-way RAID 1 · 4×2 TB → 2 TB', () => {
    const p = calculateUsableCapacity('raid1', 4, TB2);
    assert.equal(p.usableBytes, TB2);
    assert.equal(p.guaranteedFailures, 3);
  });

  it('TEST 4 — RAID 5 · 4×2 TB → 6 TB', () => {
    const p = calculateUsableCapacity('raid5', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(6, 'TB'));
  });

  it('TEST 5 — RAID 6 · 4×2 TB → 4 TB', () => {
    const p = calculateUsableCapacity('raid6', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(4, 'TB'));
  });

  it('TEST 6 — RAID 10 · 4×2 TB → 4 TB', () => {
    const p = calculateUsableCapacity('raid10', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(4, 'TB'));
  });

  it('TEST 7 — RAID 50 · 6×2 TB · K=3 → 8 TB', () => {
    const p = calculateUsableCapacity('raid50', 6, TB2, 3);
    assert.equal(p.usableBytes, storageToBytes(8, 'TB'));
    assert.equal(p.groups, 2);
  });

  it('TEST 8 — RAID 60 · 8×2 TB · K=4 → 8 TB', () => {
    const p = calculateUsableCapacity('raid60', 8, TB2, 4);
    assert.equal(p.usableBytes, storageToBytes(8, 'TB'));
  });

  it('TEST 9 — RAID 0+1 · 4×2 TB → 4 TB', () => {
    const p = calculateUsableCapacity('raid0_1', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(4, 'TB'));
  });

  it('TEST 10 — JBOD · 4×2 TB → 8 TB', () => {
    const p = calculateUsableCapacity('jbod', 4, TB2);
    assert.equal(p.usableBytes, storageToBytes(8, 'TB'));
  });

  it('RAID 1E · 3×2 TB → 2 TB', () => {
    const p = calculateUsableCapacity('raid1e', 3, TB2);
    assert.equal(p.usableBytes, TB2);
  });

  it('TEST 11 — unit conversion TB/TiB', () => {
    assert.equal(storageToBytes(1, 'TB'), 1e12);
    assert.equal(storageToBytes(1, 'TiB'), 1024 ** 4);
    assert.ok(Math.abs(bytesToStorage(1e12, 'GB') - 1000) < 1e-9);
  });

  it('TEST 12 — validation', () => {
    assert.equal(evaluateRaid(createBlankInput()).result, null);
    assert.equal(
      evaluateRaid({ ...createEmptyInput(), disks: '2' }).result,
      null
    ); // RAID 5 needs 3
    assert.equal(
      evaluateRaid({
        ...createEmptyInput(),
        level: 'raid10',
        disks: '5',
      }).result,
      null
    );
    const ok = evaluateRaid(createEmptyInput());
    assert.ok(ok.result != null);
    assert.equal(ok.result?.usableBytes, storageToBytes(6, 'TB'));
  });

  it('live convertRaid defaults', () => {
    const r = convertRaid(createEmptyInput());
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.efficiencyPct, 75);
  });
});

{
  const worked = calculateUsableCapacity(
    WORKED_EXAMPLE.inputs.level,
    WORKED_EXAMPLE.inputs.disks,
    WORKED_EXAMPLE.inputs.diskCapacityBytes,
  );
  assert.equal(worked.usableBytes, WORKED_EXAMPLE.outputs.usableBytes);
  assert.equal(worked.redundantBytes, WORKED_EXAMPLE.outputs.redundantBytes);
  assert.ok(Math.abs(worked.efficiencyPct - WORKED_EXAMPLE.outputs.efficiencyPct) < 1e-6);
  assert.equal(worked.guaranteedFailures, WORKED_EXAMPLE.outputs.guaranteedFailures);
}
