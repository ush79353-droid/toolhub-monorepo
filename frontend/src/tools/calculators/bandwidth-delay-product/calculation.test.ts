import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBandwidthDelayProduct,
  convertBandwidthToBitsPerSecond,
  convertBitsToOutputUnit,
  convertRTTToSeconds,
  generateBdpResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBdp } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('BDP formulas (SI decimal)', () => {
  it('100 Mbit/s × 50 ms → 5 Mbit', () => {
    const bps = convertBandwidthToBitsPerSecond(100, 'Mbit/s');
    const s = convertRTTToSeconds(50, 'ms');
    const bits = calculateBandwidthDelayProduct(bps, s);
    assert.equal(bits, 5e6);
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 5);
  });

  it('1 Gbit/s × 100 ms → 100 Mbit', () => {
    const bits = calculateBandwidthDelayProduct(
      convertBandwidthToBitsPerSecond(1, 'Gbit/s'),
      convertRTTToSeconds(100, 'ms')
    );
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 100);
  });

  it('500 Mbit/s × 20 ms → 10 Mbit', () => {
    const bits = calculateBandwidthDelayProduct(
      convertBandwidthToBitsPerSecond(500, 'Mbit/s'),
      convertRTTToSeconds(20, 'ms')
    );
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 10);
  });

  it('10 Mbit/s × 100 ms → 1 Mbit', () => {
    const bits = calculateBandwidthDelayProduct(
      convertBandwidthToBitsPerSecond(10, 'Mbit/s'),
      convertRTTToSeconds(100, 'ms')
    );
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 1);
  });

  it('100 Mbit/s × 1 s → 100 Mbit', () => {
    const bits = calculateBandwidthDelayProduct(
      convertBandwidthToBitsPerSecond(100, 'Mbit/s'),
      convertRTTToSeconds(1, 's')
    );
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 100);
  });

  it('1 Gbit/s × 10 ms → 10 Mbit', () => {
    const bits = calculateBandwidthDelayProduct(
      convertBandwidthToBitsPerSecond(1, 'Gbit/s'),
      convertRTTToSeconds(10, 'ms')
    );
    assert.equal(convertBitsToOutputUnit(bits, 'Mbit'), 10);
  });

  it('5 Mbit = 625000 bytes = 625 KB', () => {
    const bits = 5e6;
    assert.equal(convertBitsToOutputUnit(bits, 'byte'), 625000);
    assert.equal(convertBitsToOutputUnit(bits, 'KB'), 625);
  });
});

describe('validation defaults', () => {
  it('100 Mbit/s × 50 ms → 5 Mbit', () => {
    const { result, errors } = evaluateBdp(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.displayValue, '5');
    assert.equal(result?.displayUnit, 'Mbit');
    assert.equal(result?.bdpBits, 5e6);
  });
});

{
  const bps = convertBandwidthToBitsPerSecond(
    WORKED_EXAMPLE.inputs.bandwidth,
    WORKED_EXAMPLE.inputs.bandwidthUnit,
  );
  const s = convertRTTToSeconds(
    WORKED_EXAMPLE.inputs.rtt,
    WORKED_EXAMPLE.inputs.rttUnit,
  );
  const example = generateBdpResult(bps, s, WORKED_EXAMPLE.inputs.bdpUnit);
  assert.equal(example.bdpBits, WORKED_EXAMPLE.outputs.bdpBits);
  assert.equal(example.displayValue, WORKED_EXAMPLE.outputs.displayValue);
  assert.equal(example.displayUnit, WORKED_EXAMPLE.outputs.displayUnit);
  assert.equal(example.equivalentBytes, WORKED_EXAMPLE.outputs.equivalentBytes);
}
