import assert from 'node:assert/strict';
import {
  calculateConductorResistance,
  calculateCrossSectionalArea,
  calculateParallelResistance,
  calculateResistorColorCode,
  calculateSeriesResistance,
  diameterToMeters,
  formatOhms,
  lengthToMeters,
  parseResistanceValues,
} from './calculation';
import { createDefaultColorInput } from './types';
import { evaluateColorCode, evaluateParallel, evaluateSeries } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — Brown Black Red Gold → 1 kΩ ±5%
{
  const r = calculateResistorColorCode({
    ...createDefaultColorInput(),
    bandCount: 4,
    band1: 'brown',
    band2: 'black',
    multiplier: 'red',
    tolerance: 'gold',
  });
  assert.equal(r.resistanceOhms, 1000);
  assert.equal(r.tolerancePercent, 5);
  assert.equal(r.minOhms, 950);
  assert.equal(r.maxOhms, 1050);
}

// TEST 2 — 5-band Brown Black Black Red Brown → 10 kΩ ±1%
{
  const r = calculateResistorColorCode({
    ...createDefaultColorInput(),
    bandCount: 5,
    band1: 'brown',
    band2: 'black',
    band3: 'black',
    multiplier: 'red',
    tolerance: 'brown',
  });
  assert.equal(r.resistanceOhms, 10_000);
  assert.equal(r.tolerancePercent, 1);
}

// TEST 3 — 6-band includes temp coeff
{
  const r = calculateResistorColorCode({
    ...createDefaultColorInput(),
    bandCount: 6,
    band1: 'brown',
    band2: 'black',
    band3: 'black',
    multiplier: 'red',
    tolerance: 'brown',
    tempCoeff: 'red',
  });
  assert.equal(r.resistanceOhms, 10_000);
  assert.equal(r.tempCoeffPpm, 50);
}

// 3-band implies ±20%
{
  const r = calculateResistorColorCode({
    ...createDefaultColorInput(),
    bandCount: 3,
    band1: 'yellow',
    band2: 'violet',
    multiplier: 'brown',
  });
  assert.equal(r.resistanceOhms, 470);
  assert.equal(r.tolerancePercent, 20);
}

// Gold multiplier
{
  const r = calculateResistorColorCode({
    ...createDefaultColorInput(),
    bandCount: 4,
    band1: 'red',
    band2: 'red',
    multiplier: 'gold',
    tolerance: 'gold',
  });
  assert.equal(r.resistanceOhms, 2.2);
}

// TEST 4 — parallel 10,20,30
{
  const r = calculateParallelResistance([10, 20, 30]);
  assert.ok(Math.abs(r.totalOhms - 5.454545) < 1e-4);
}

// TEST 5 — series 10,20,30
{
  const r = calculateSeriesResistance([10, 20, 30]);
  assert.equal(r.totalOhms, 60);
}

assert.throws(() => calculateParallelResistance([10]));
assert.throws(() => parseResistanceValues('10, -5'));
assert.throws(() => parseResistanceValues('10, abc'));

// TEST 6 — conductor
{
  const lengthM = lengthToMeters(100, 'm');
  const diameterM = diameterToMeters(0.05, 'cm');
  assert.equal(lengthM, 100);
  assert.ok(Math.abs(diameterM - 0.0005) < 1e-12);
  const area = calculateCrossSectionalArea(diameterM);
  const expectedR = 100 / (59_600_000 * area);
  const r = calculateConductorResistance({
    lengthM,
    diameterM,
    conductivity: 59_600_000,
    material: 'copper',
  });
  assert.ok(Math.abs(r.resistanceOhms - expectedR) < 1e-9);
  assert.ok(r.resistanceOhms > 8 && r.resistanceOhms < 9);
}

assert.equal(formatOhms(1000), '1 kΩ');
assert.equal(formatOhms(1_000_000), '1 MΩ');

{
  const evaled = evaluateColorCode({
    ...createDefaultColorInput(),
    band1: 'brown',
    band2: 'black',
    multiplier: 'red',
    tolerance: 'gold',
  });
  assert.ok(evaled.result);
  assert.equal(evaled.result!.resistanceOhms, 1000);
}

{
  const p = evaluateParallel({ valuesText: '10, 20, 30' });
  assert.ok(p.result);
  assert.ok(Math.abs(p.result!.totalOhms - 5.454545) < 1e-4);
  const s = evaluateSeries({ valuesText: '10\n20\n30' });
  assert.equal(s.result?.totalOhms, 60);
}

{
  const example = calculateResistorColorCode({
    ...createDefaultColorInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.equal(example.resistanceOhms, WORKED_EXAMPLE.outputs.resistanceOhms);
  assert.equal(
    example.resistanceFormatted,
    WORKED_EXAMPLE.outputs.resistanceFormatted,
  );
  assert.equal(example.tolerancePercent, WORKED_EXAMPLE.outputs.tolerancePercent);
  assert.equal(example.toleranceLabel, WORKED_EXAMPLE.outputs.toleranceLabel);
  assert.equal(example.minOhms, WORKED_EXAMPLE.outputs.minOhms);
  assert.equal(example.maxOhms, WORKED_EXAMPLE.outputs.maxOhms);
  assert.equal(example.minFormatted, WORKED_EXAMPLE.outputs.minFormatted);
  assert.equal(example.maxFormatted, WORKED_EXAMPLE.outputs.maxFormatted);
  assert.equal(example.bandSummary, WORKED_EXAMPLE.outputs.bandSummary);
}

console.log('resistor calculation.test.ts: ok');
