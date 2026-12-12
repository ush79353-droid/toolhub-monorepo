import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateClockCycleTime,
  calculateMemoryBandwidth,
  calculateMemoryClock,
  calculateRAMLatency,
  casLatencyNs,
  convertRamLatency,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { toDataRateMTs } from './units';
import { evaluateRamLatency } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ram latency', () => {
  it('TEST 1 — DDR4-3200 CL16 → 10 ns', () => {
    assert.equal(casLatencyNs(16, 3200), 10);
  });

  it('TEST 2 — DDR4-3600 CL18 → 10 ns', () => {
    assert.equal(casLatencyNs(18, 3600), 10);
  });

  it('TEST 3 — DDR4-3600 CL16 → 8.889… ns', () => {
    assert.ok(Math.abs(casLatencyNs(16, 3600) - (16 * 2000) / 3600) < 1e-12);
  });

  it('TEST 4 — DDR5-4800 CL40 → 16.667… ns', () => {
    assert.ok(Math.abs(casLatencyNs(40, 4800) - (40 * 2000) / 4800) < 1e-12);
  });

  it('TEST 5 — DDR5-5600 CL36', () => {
    assert.ok(Math.abs(casLatencyNs(36, 5600) - (36 * 2000) / 5600) < 1e-12);
  });

  it('TEST 6 — DDR5-6000 CL30 → 10 ns', () => {
    assert.equal(casLatencyNs(30, 6000), 10);
  });

  it('TEST 7 — DDR5-6400 CL32 → 10 ns', () => {
    assert.equal(casLatencyNs(32, 6400), 10);
  });

  it('TEST 8 — additional timings DDR4-3200', () => {
    const r = convertRamLatency({
      ...createEmptyInput(),
      tRCD: '18',
      tRP: '18',
      tRAS: '36',
    });
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.casLatencyNs, 10);
    assert.equal(r.tRCDNs, 11.25);
    assert.equal(r.tRPNs, 11.25);
    assert.equal(r.tRASNs, 22.5);
    assert.equal(r.timingSumCycles, 16 + 18 + 18 + 36);
  });

  it('TEST 9 — clock cycle', () => {
    assert.equal(calculateMemoryClock(3200), 1600);
    assert.equal(calculateClockCycleTime(1600), 0.625);
  });

  it('TEST 10 — bandwidth', () => {
    assert.equal(calculateMemoryBandwidth(3200), 25600);
  });

  it('TEST 11 — validation', () => {
    assert.equal(evaluateRamLatency(createBlankInput()).result, null);
    assert.equal(
      evaluateRamLatency({ ...createEmptyInput(), frequency: '0' }).result,
      null
    );
    assert.equal(
      evaluateRamLatency({ ...createEmptyInput(), casLatency: '-1' }).result,
      null
    );
    assert.equal(
      evaluateRamLatency({ ...createEmptyInput(), tRCD: '-2' }).result,
      null
    );
  });

  it('MHz clock unit doubles to MT/s', () => {
    assert.equal(toDataRateMTs(1600, 'mhz'), 3200);
    const r = convertRamLatency({
      ...createEmptyInput(),
      frequency: '1600',
      frequencyUnit: 'mhz',
    });
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.dataRateMTs, 3200);
    assert.equal(r.casLatencyNs, 10);
  });

  it('defaults evaluate', () => {
    const e = evaluateRamLatency(createEmptyInput());
    assert.equal(Object.keys(e.errors).length, 0);
    assert.equal(e.result?.casLatencyNs, 10);
  });

  it('formula identity CL×tCK', () => {
    assert.ok(
      Math.abs(
        calculateRAMLatency(16, 3200) -
          16 * calculateClockCycleTime(calculateMemoryClock(3200))
      ) < 1e-12
    );
  });
});

{
  const example = convertRamLatency({ ...WORKED_EXAMPLE.inputs });
  assert.ok(!('error' in example));
  if (!('error' in example)) {
    assert.equal(example.dataRateMTs, WORKED_EXAMPLE.outputs.dataRateMTs);
    assert.equal(example.clockMhz, WORKED_EXAMPLE.outputs.clockMhz);
    assert.ok(Math.abs(example.tckNs - WORKED_EXAMPLE.outputs.tckNs) < 1e-6);
    assert.equal(example.casLatencyCycles, WORKED_EXAMPLE.outputs.casLatencyCycles);
    assert.equal(example.casLatencyNs, WORKED_EXAMPLE.outputs.casLatencyNs);
    assert.equal(example.bandwidthMBps, WORKED_EXAMPLE.outputs.bandwidthMBps);
  }
}
