import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRequiredTotalThrustG,
  calculateThrustPerMotorG,
  calculateTotalDroneWeightG,
  convertGramsToUnit,
  convertWeightToGrams,
  generateDroneMotorResult,
} from './calculation';
import { evaluateDroneMotor } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('weight & thrust math', () => {
  it('TEST 1 — total weight 500+150+50 = 700 g', () => {
    assert.equal(calculateTotalDroneWeightG(500, 150, 50), 700);
  });

  it('TEST 2 — total thrust 700 × 2 = 1400 g', () => {
    assert.equal(calculateRequiredTotalThrustG(700, 2), 1400);
  });

  it('TEST 3 — per motor 1400 / 4 = 350 g', () => {
    assert.equal(calculateThrustPerMotorG(1400, 4), 350);
  });

  it('TEST 4 — 6 motors ≈ 233.333 g', () => {
    const t = calculateThrustPerMotorG(1400, 6);
    assert.ok(Math.abs(t - 1400 / 6) < 1e-9);
  });

  it('TEST 5 — 3:1 ratio → 2100 g / 525 g', () => {
    assert.equal(calculateRequiredTotalThrustG(700, 3), 2100);
    assert.equal(calculateThrustPerMotorG(2100, 4), 525);
  });

  it('TEST 6 — unit conversion', () => {
    assert.equal(convertWeightToGrams(1, 'kg'), 1000);
    assert.equal(convertGramsToUnit(1000, 'kg'), 1);
  });
});

describe('generateDroneMotorResult', () => {
  it('article example defaults', () => {
    const r = generateDroneMotorResult({
      droneG: 500,
      batteryG: 150,
      equipmentG: 50,
      thrustRatio: 2,
      motorCount: 4,
      totalUnit: 'g',
      thrustUnit: 'g',
    });
    assert.equal(r.totalWeightG, 700);
    assert.equal(r.totalThrustG, 1400);
    assert.equal(r.thrustPerMotorG, 350);
    assert.equal(r.displayRatio, '2:1');
    assert.equal(r.displayThrustPerMotor, '350 g');
  });
});

describe('evaluateDroneMotor', () => {
  it('defaults evaluate', () => {
    const { result, errors } = evaluateDroneMotor(createEmptyInput());
    assert.equal(errors.form, undefined);
    assert.ok(result);
    assert.equal(result!.thrustPerMotorG, 350);
  });

  it('zero motors → error', () => {
    const { result, errors } = evaluateDroneMotor({
      ...createEmptyInput(),
      motorCount: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.motorCount);
  });

  it('negative weight → error', () => {
    const { result, errors } = evaluateDroneMotor({
      ...createEmptyInput(),
      droneWeight: '-10',
    });
    assert.equal(result, null);
    assert.ok(errors.droneWeight);
  });

  it('mixed kg + g units', () => {
    const { result } = evaluateDroneMotor({
      ...createEmptyInput(),
      droneWeight: '0.5',
      droneUnit: 'kg',
      batteryWeight: '150',
      batteryUnit: 'g',
      equipmentWeight: '50',
      equipmentUnit: 'g',
    });
    assert.equal(result?.totalWeightG, 700);
  });
});

{
  const r = generateDroneMotorResult(WORKED_EXAMPLE.inputs);
  assert.equal(r.totalWeightG, WORKED_EXAMPLE.outputs.totalWeightG);
  assert.equal(r.totalThrustG, WORKED_EXAMPLE.outputs.totalThrustG);
  assert.equal(r.thrustPerMotorG, WORKED_EXAMPLE.outputs.thrustPerMotorG);
  assert.equal(r.displayTotalWeight, WORKED_EXAMPLE.outputs.displayTotalWeight);
  assert.equal(r.displayTotalThrust, WORKED_EXAMPLE.outputs.displayTotalThrust);
  assert.equal(r.displayThrustPerMotor, WORKED_EXAMPLE.outputs.displayThrustPerMotor);
  assert.equal(r.displayRatio, WORKED_EXAMPLE.outputs.displayRatio);
}
