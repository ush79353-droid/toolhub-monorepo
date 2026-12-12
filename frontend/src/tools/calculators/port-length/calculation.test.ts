/**
 * Independent fixtures for port-length engine.
 * Run: npx tsx src/tools/calculators/port-length/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculatePortLength,
  cmToLength,
  diameterToCm,
  formatFixed,
  litersToVolume,
  portLengthCm,
  totalPortAreaCm2,
  tuningFromLengthCm,
  volumeToLiters,
} from './calculation';
import { DEFAULT_END_CORRECTION, PORT_LENGTH_CONSTANT } from './types';
import { evaluatePortLength, validatePortLengthInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-9) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`,
  );
}

const base = {
  portCount: 1,
  diameterCm: 10,
  volumeL: 50,
  tuningHz: 35,
  endCorrection: DEFAULT_END_CORRECTION,
};

// TEST 1 — single circular port + Helmholtz consistency
{
  const L = portLengthCm(base);
  const expected =
    (PORT_LENGTH_CONSTANT * 100 * 1) / (50 * 35 * 35) -
    DEFAULT_END_CORRECTION * 10;
  approx(L, expected);
  approx(L, 31.14938775510204, 1e-9);
  const fb = tuningFromLengthCm({ ...base, lengthCm: L });
  approx(fb, 35, 1e-9);
  const r = calculatePortLength({
    portCount: '1',
    diameter: '10',
    diameterUnit: 'cm',
    volume: '50',
    volumeUnit: 'L',
    tuningHz: '35',
    endCorrection: String(DEFAULT_END_CORRECTION),
    lengthUnit: 'cm',
  });
  assert.equal(r.lengthLabel, `${formatFixed(L, 2)} cm`);
}

// TEST 2 — multiple ports increase numerator → longer L for same D
{
  const one = portLengthCm(base);
  const two = portLengthCm({ ...base, portCount: 2 });
  assert.ok(two > one);
  approx(totalPortAreaCm2(10, 2) / totalPortAreaCm2(10, 1), 2);
}

// TEST 3 — larger volume shortens port
{
  const fifty = portLengthCm(base);
  const hundred = portLengthCm({ ...base, volumeL: 100 });
  assert.ok(hundred < fifty);
}

// TEST 4 — higher Fb shortens port
{
  const f35 = portLengthCm(base);
  const f40 = portLengthCm({ ...base, tuningHz: 40 });
  assert.ok(f40 < f35);
}

// TEST 5 — diameter effect (constant K·D term + D² numerator)
{
  const d10 = portLengthCm(base);
  const d12 = portLengthCm({ ...base, diameterCm: 12 });
  assert.ok(Number.isFinite(d12));
  assert.notEqual(d10, d12);
}

// TEST 6 — larger K shortens physical length
{
  const kLow = portLengthCm({ ...base, endCorrection: 0.5 });
  const kHigh = portLengthCm({ ...base, endCorrection: 0.9 });
  assert.ok(kHigh < kLow);
}

// TEST 7 — unit conversions
{
  approx(diameterToCm(100, 'mm'), 10);
  approx(diameterToCm(1, 'in'), 2.54);
  approx(volumeToLiters(50000, 'cm3'), 50);
  approx(volumeToLiters(0.05, 'm3'), 50);
  approx(volumeToLiters(1, 'ft3'), 28.316846592);
  approx(litersToVolume(50, 'cm3'), 50000);
  approx(cmToLength(10, 'mm'), 100);
  approx(cmToLength(2.54, 'in'), 1);
  approx(cmToLength(30.48, 'ft'), 1);
}

// TEST 8 — display precision does not change engine
{
  const L = portLengthCm(base);
  assert.equal(formatFixed(L, 2), '31.15');
  assert.equal(formatFixed(L, 4), '31.1494');
  approx(L, 31.14938775510204, 1e-9);
}

// TEST 9 — invalid inputs / negative length
{
  const bad = validatePortLengthInput({
    portCount: '0',
    diameter: '-1',
    diameterUnit: 'cm',
    volume: '0',
    volumeUnit: 'L',
    tuningHz: '0',
    endCorrection: '-0.1',
    lengthUnit: 'cm',
  });
  assert.ok(bad.portCount);
  assert.ok(bad.diameter);
  assert.ok(bad.volume);
  assert.ok(bad.tuningHz);
  assert.ok(bad.endCorrection);

  const neg = evaluatePortLength({
    portCount: '1',
    diameter: '5',
    diameterUnit: 'cm',
    volume: '100',
    volumeUnit: 'L',
    tuningHz: '80',
    endCorrection: '2',
    lengthUnit: 'cm',
  });
  assert.equal(neg.result, null);
  assert.ok(neg.errors.form);
}

// TEST 10 — happy-path evaluate
{
  const ok = evaluatePortLength({
    portCount: '1',
    diameter: '10',
    diameterUnit: 'cm',
    volume: '50',
    volumeUnit: 'L',
    tuningHz: '35',
    endCorrection: '0.732',
    lengthUnit: 'cm',
  });
  assert.ok(ok.result);
  assert.equal(ok.result!.lengthLabel, '31.15 cm');
}

{
  const example = calculatePortLength(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(example.lengthCm - WORKED_EXAMPLE.outputs.lengthCm) < 1e-6,
  );
  assert.equal(example.lengthLabel, WORKED_EXAMPLE.outputs.lengthLabel);
  assert.equal(example.portCount, WORKED_EXAMPLE.outputs.portCount);
  assert.equal(example.diameterCm, WORKED_EXAMPLE.outputs.diameterCm);
  assert.equal(example.volumeL, WORKED_EXAMPLE.outputs.volumeL);
  assert.equal(example.tuningHz, WORKED_EXAMPLE.outputs.tuningHz);
  assert.equal(example.endCorrection, WORKED_EXAMPLE.outputs.endCorrection);
}

console.log('port-length calculation.test.ts: ok');
