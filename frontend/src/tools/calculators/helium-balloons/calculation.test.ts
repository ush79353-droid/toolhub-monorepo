import assert from 'node:assert/strict';
import {
  AIR_DENSITY_REF,
  HELIUM_DENSITY_REF,
  HYDROGEN_DENSITY_REF,
  calculateHeliumBalloon,
  ellipsoidVolumeM3,
  fromM3,
  roundN,
  sphereVolumeM3,
  toKg,
  toM3,
  toMeters,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHeliumBalloons } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Volumes
{
  const v = sphereVolumeM3(1);
  assert.ok(Math.abs(v - Math.PI / 6) < 1e-12);
}
assert.ok(Math.abs(ellipsoidVolumeM3(0.5, 0.5, 0.5) - Math.PI / 6) < 1e-12);

// Unit conversions
assert.equal(toM3(1000, 'L'), 1);
assert.ok(Math.abs(toM3(1, 'ft3') - 1 / 35.31466672148859) < 1e-12);
assert.equal(toMeters(1, 'in'), 0.0254);
assert.equal(toKg(1, 'lb'), 0.45359237);
assert.equal(fromM3(1, 'L'), 1000);

// Densities
assert.equal(AIR_DENSITY_REF, 1.225);
assert.equal(HELIUM_DENSITY_REF, 0.169);
assert.equal(HYDROGEN_DENSITY_REF, 0.085);

// Example A — 1 m sphere helium, 0.05 kg envelope
{
  const V = sphereVolumeM3(1);
  const r = calculateHeliumBalloon({
    payloadMassKg: 0.5,
    balloonVolumeM3: V,
    balloonEnvelopeMassKg: 0.05,
    attachmentMassKg: 0,
    airDensityKgM3: 1.225,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0,
  });
  assert.ok(Math.abs(r.grossLiftKg - (1.225 - 0.169) * V) < 1e-9);
  assert.ok(Math.abs(r.netLiftPerBalloonKg - (r.grossLiftKg - 0.05)) < 1e-9);
  assert.ok(Math.abs(r.netLiftPerBalloonKg - 0.503) < 0.002);
  assert.equal(r.requiredBalloonCount, 1);
  assert.ok(r.canLiftPayload);
}

// Example B — 10 g net → 100 balloons for 1 kg
{
  const r = calculateHeliumBalloon({
    payloadMassKg: 1,
    balloonVolumeM3: 1,
    balloonEnvelopeMassKg: 0,
    attachmentMassKg: 0,
    airDensityKgM3: 1.01,
    gasDensityKgM3: 1, // gross = 0.01 kg
    liftMarginFraction: 0,
  });
  assert.ok(Math.abs(r.netLiftPerBalloonKg - 0.01) < 1e-12);
  assert.equal(r.requiredBalloonCount, 100);
}

// Negative net lift
{
  const r = calculateHeliumBalloon({
    payloadMassKg: 1,
    balloonVolumeM3: sphereVolumeM3(0.2),
    balloonEnvelopeMassKg: 1,
    attachmentMassKg: 0,
    airDensityKgM3: 1.225,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0,
  });
  assert.ok(r.netLiftPerBalloonKg <= 0);
  assert.equal(r.requiredBalloonCount, null);
  assert.ok(r.impossibleReason);
  assert.equal(r.canLiftPayload, false);
}

// Zero payload
{
  const r = calculateHeliumBalloon({
    payloadMassKg: 0,
    balloonVolumeM3: 1,
    balloonEnvelopeMassKg: 0,
    attachmentMassKg: 0,
    airDensityKgM3: 1.225,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0,
  });
  assert.equal(r.requiredBalloonCount, 0);
}

// Lift margin increases count
{
  const base = calculateHeliumBalloon({
    payloadMassKg: 1,
    balloonVolumeM3: 1,
    balloonEnvelopeMassKg: 0,
    attachmentMassKg: 0,
    airDensityKgM3: 1.169,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0,
  });
  const margined = calculateHeliumBalloon({
    payloadMassKg: 1,
    balloonVolumeM3: 1,
    balloonEnvelopeMassKg: 0,
    attachmentMassKg: 0,
    airDensityKgM3: 1.169,
    gasDensityKgM3: 0.169,
    liftMarginFraction: 0.1,
  });
  assert.ok(
    (margined.requiredBalloonCount ?? 0) >= (base.requiredBalloonCount ?? 0)
  );
}

// Default evaluate ≈ Example A path for 1 kg needs 2 balloons (~0.503 kg each)
{
  const { result, errors } = evaluateHeliumBalloons(createEmptyInput());
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.ok(Math.abs(result!.netLiftPerBalloonKg - 0.503) < 0.002);
  assert.equal(result!.requiredBalloonCount, 2);
  assert.ok(
    Math.abs(
      (result!.totalGasVolumeM3 ?? 0) - 2 * result!.balloonVolumeM3
    ) < 1e-9
  );
}

// 11-inch preset volume
{
  const input = createEmptyInput();
  input.sizePresetIn = '11';
  input.diameter = '11';
  input.diameterUnit = 'in';
  input.envelopeMass = '0';
  input.payload = '0';
  const { result } = evaluateHeliumBalloons(input);
  assert.ok(result);
  const expected = sphereVolumeM3(toMeters(11, 'in'));
  assert.ok(Math.abs(result!.balloonVolumeM3 - expected) < 1e-9);
}

// Invalid
{
  const input = createEmptyInput();
  input.diameter = '-1';
  assert.ok(evaluateHeliumBalloons(input).errors.diameter);
}
{
  const input = createEmptyInput();
  input.payload = 'abc';
  assert.ok(evaluateHeliumBalloons(input).errors.payload);
}

assert.ok(Number.isFinite(roundN(1.23456789, 4)));

{
  const example = calculateHeliumBalloon({
    payloadMassKg: WORKED_EXAMPLE.inputs.payloadMassKg,
    balloonVolumeM3: WORKED_EXAMPLE.inputs.balloonVolumeM3,
    balloonEnvelopeMassKg: WORKED_EXAMPLE.inputs.balloonEnvelopeMassKg,
    attachmentMassKg: WORKED_EXAMPLE.inputs.attachmentMassKg,
    airDensityKgM3: WORKED_EXAMPLE.inputs.airDensityKgM3,
    gasDensityKgM3: WORKED_EXAMPLE.inputs.gasDensityKgM3,
    liftMarginFraction: WORKED_EXAMPLE.inputs.liftMarginFraction,
  });
  assert.ok(Math.abs(example.buoyantForceN - WORKED_EXAMPLE.outputs.buoyantForceN) < 1e-6);
  assert.ok(Math.abs(example.gasMassKg - WORKED_EXAMPLE.outputs.gasMassKg) < 1e-6);
  assert.ok(Math.abs(example.displacedAirMassKg - WORKED_EXAMPLE.outputs.displacedAirMassKg) < 1e-6);
  assert.ok(Math.abs(example.grossLiftKg - WORKED_EXAMPLE.outputs.grossLiftKg) < 1e-6);
  assert.equal(example.envelopePlusAttachmentKg, WORKED_EXAMPLE.outputs.envelopePlusAttachmentKg);
  assert.ok(Math.abs(example.netLiftPerBalloonKg - WORKED_EXAMPLE.outputs.netLiftPerBalloonKg) < 1e-6);
  assert.ok(Math.abs(example.effectiveLiftPerBalloonKg - WORKED_EXAMPLE.outputs.effectiveLiftPerBalloonKg) < 1e-6);
  assert.equal(example.requiredBalloonCount, WORKED_EXAMPLE.outputs.requiredBalloonCount);
  assert.ok(Math.abs(example.totalGasVolumeM3 - WORKED_EXAMPLE.outputs.totalGasVolumeM3) < 1e-6);
  assert.ok(Math.abs(example.totalNetLiftKg - WORKED_EXAMPLE.outputs.totalNetLiftKg) < 1e-6);
  assert.ok(Math.abs(example.excessLiftKg - WORKED_EXAMPLE.outputs.excessLiftKg) < 1e-6);
  assert.equal(example.canLiftPayload, WORKED_EXAMPLE.outputs.canLiftPayload);
}

console.log('helium-balloons calculation.test.ts: ok');
