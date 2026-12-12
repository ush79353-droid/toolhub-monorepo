import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBaseAreaIn2,
  calculateSandMassLb,
  calculateSandbagCount,
  calculateSandboxVolumeIn3,
  generateSandboxResult,
  lengthToInches,
} from './calculation';
import { createEmptyInput, DEFAULT_DENSITY_LB_PER_IN3 } from './types';
import { evaluateSandbox } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sandbox-calculator', () => {
  it('round volume π r² h', () => {
    const r = 10;
    const h = 2.5;
    const area = calculateBaseAreaIn2({
      shape: 'round',
      radiusIn: r,
      lengthIn: 0,
      widthIn: 0,
      sideIn: 0,
      areaIn2: 0,
    });
    assert.ok(Math.abs(area - Math.PI * 100) < 1e-9);
    const v = calculateSandboxVolumeIn3(area, h);
    assert.ok(Math.abs(v - Math.PI * 100 * 2.5) < 1e-9);
  });

  it('rect / square / pentagon / hexagon / custom areas', () => {
    assert.equal(
      calculateBaseAreaIn2({
        shape: 'rect',
        radiusIn: 0,
        lengthIn: 10,
        widthIn: 8,
        sideIn: 0,
        areaIn2: 0,
      }),
      80
    );
    const pent = calculateBaseAreaIn2({
      shape: 'pentagon',
      radiusIn: 0,
      lengthIn: 0,
      widthIn: 0,
      sideIn: 10,
      areaIn2: 0,
    });
    const expectedPent = (5 * 100) / (4 * Math.tan(Math.PI / 5));
    assert.ok(Math.abs(pent - expectedPent) < 1e-9);

    const hex = calculateBaseAreaIn2({
      shape: 'hexagon',
      radiusIn: 0,
      lengthIn: 0,
      widthIn: 0,
      sideIn: 10,
      areaIn2: 0,
    });
    assert.ok(Math.abs(hex - (3 * Math.sqrt(3) * 100) / 2) < 1e-9);

    assert.equal(
      calculateBaseAreaIn2({
        shape: 'custom',
        radiusIn: 0,
        lengthIn: 0,
        widthIn: 0,
        sideIn: 0,
        areaIn2: 144,
      }),
      144
    );
  });

  it('sand mass and bag ceiling', () => {
    const mass = calculateSandMassLb(1000, DEFAULT_DENSITY_LB_PER_IN3);
    assert.ok(Math.abs(mass - 87.874) < 1e-6);
    assert.equal(calculateSandbagCount(100, 50), 2);
    assert.equal(calculateSandbagCount(50, 50), 1);
    assert.equal(calculateSandbagCount(50.1, 50), 2);
  });

  it('infant depth 2.5 in = 6.35 cm; default fixture evaluates', () => {
    assert.equal(lengthToInches(6.35, 'cm'), 2.5);
    const ok = evaluateSandbox(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.shape, 'round');
    assert.ok(ok.result!.bagsNeeded >= 1);
    assert.ok(ok.result!.volumeIn3 > 0);

    const bad = evaluateSandbox({
      ...createEmptyInput(),
      radius: '0',
    });
    assert.equal(bad.result, null);
  });
});

const example = generateSandboxResult({ ...WORKED_EXAMPLE.inputs });
assert.ok(Math.abs(example.depthInches - WORKED_EXAMPLE.outputs.depthInches) < 1e-6);
assert.equal(example.depthDisplay, WORKED_EXAMPLE.outputs.depthDisplay);
assert.ok(Math.abs(example.baseAreaIn2 - WORKED_EXAMPLE.outputs.baseAreaIn2) < 1e-6);
assert.ok(Math.abs(example.volumeIn3 - WORKED_EXAMPLE.outputs.volumeIn3) < 1e-6);
assert.equal(example.volumeDisplay, WORKED_EXAMPLE.outputs.volumeDisplay);
assert.ok(Math.abs(example.sandMassLb - WORKED_EXAMPLE.outputs.sandMassLb) < 1e-6);
assert.equal(example.sandMassDisplay, WORKED_EXAMPLE.outputs.sandMassDisplay);
assert.equal(example.bagsNeeded, WORKED_EXAMPLE.outputs.bagsNeeded);

console.log('sandbox calculation.test.ts: worked example locked');
