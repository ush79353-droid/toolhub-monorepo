import assert from 'node:assert/strict';
import {
  calculateHammockHang,
  convertLength,
  estimatedSagOffsetM,
  fromMeters,
  horizontalSuspensionM,
  ridgelineRatio,
  roundN,
  suspensionLengthM,
  suspensionTensionN,
  suspensionVerticalDropM,
  toMeters,
  weightForceN,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHammockHang } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Defaults → valid geometry
{
  const { result, errors } = evaluateHammockHang(createEmptyInput());
  assert.equal(errors.anchorDistance, undefined);
  assert.ok(result);
  assert.equal(result!.geometryValid, true);
  assert.equal(roundN(result!.ridgelineRatioPct, 1), 83);
}

// Ridgeline ratio 8.3/10 = 0.83
assert.equal(roundN(ridgelineRatio(8.3, 10), 2), 0.83);

// Horizontal: (15 − 8.3) / 2 ft
{
  const spacing = toMeters(15, 'ft');
  const ridge = toMeters(8.3, 'ft');
  const h = horizontalSuspensionM(spacing, ridge);
  assert.equal(roundN(fromMeters(h, 'ft'), 2), 3.35);
}

// Suspension length / drop at 30°
{
  const horiz = toMeters(3.35, 'ft');
  const len = suspensionLengthM(horiz, 30);
  const drop = suspensionVerticalDropM(horiz, 30);
  assert.ok(Math.abs(fromMeters(len, 'ft') - 3.35 / Math.cos(Math.PI / 6)) < 1e-6);
  assert.ok(Math.abs(fromMeters(drop, 'ft') - 3.35 * Math.tan(Math.PI / 6)) < 1e-6);
}

// Sag offset for L=10, R=8.3 (ft → m)
{
  const sag = estimatedSagOffsetM(toMeters(10, 'ft'), toMeters(8.3, 'ft'));
  const expected = Math.sqrt((5) ** 2 - (4.15) ** 2) * 0.3048;
  assert.ok(Math.abs(sag - expected) < 1e-9);
}

// Tension: 180 lb → N, θ=30°
{
  const W = weightForceN(180 * 0.45359237);
  const T = suspensionTensionN(W, 30);
  assert.equal(roundN(T, 4), roundN(W / (2 * Math.sin(Math.PI / 6)), 4));
  assert.equal(roundN(W / 2, 4), roundN(W / 2, 4));
}

// Full calculate
{
  const r = calculateHammockHang({
    anchorSpacingM: toMeters(15, 'ft'),
    preferredSitHeightM: toMeters(18, 'in'),
    massKg: 180 * 0.45359237,
    hammockLengthM: toMeters(10, 'ft'),
    ridgelineM: toMeters(8.3, 'ft'),
    hangAngleDeg: 30,
  });
  assert.ok(r.geometryValid);
  assert.ok(r.anchorHeightM > toMeters(18, 'in'));
  assert.equal(r.tensionCompare.length, 7);
  assert.ok(r.tensionCompare[0]!.tensionN > r.tensionCompare[6]!.tensionN);
}

// Unit round-trip
assert.equal(roundN(convertLength(1, 'ft', 'in'), 6), 12);
assert.equal(roundN(toMeters(100, 'cm'), 6), 1);

// Invalid angle / spacing
{
  const input = createEmptyInput();
  input.hangAngleDeg = '0';
  assert.equal(evaluateHammockHang(input).result, null);
}
{
  const input = createEmptyInput();
  input.anchorDistance = '5';
  input.ridgelineLength = '8.3';
  assert.equal(evaluateHammockHang(input).result, null);
}
{
  const input = createEmptyInput();
  input.occupantWeight = '-1';
  assert.ok(evaluateHammockHang(input).errors.occupantWeight);
}

{
  const ratio = ridgelineRatio(
    WORKED_EXAMPLE.inputs.ridgeline,
    WORKED_EXAMPLE.inputs.hammockLength,
  );
  assert.ok(Math.abs(ratio - WORKED_EXAMPLE.outputs.ridgelineRatio) < 1e-6);
}

console.log('hammock-hang calculation.test.ts: ok');
