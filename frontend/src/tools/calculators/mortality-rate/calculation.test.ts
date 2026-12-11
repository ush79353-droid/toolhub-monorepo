import assert from 'node:assert/strict';
import { calculateMortalityRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateMortalityRate({
    mode: 'crude',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(r.value, 100);
}

{
  const infant = calculateMortalityRate({
    mode: 'infant',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(infant.value, 1);

  const maternal = calculateMortalityRate({
    mode: 'maternal',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(maternal.value, 100);

  const prop = calculateMortalityRate({
    mode: 'proportionate',
    numerator: 10,
    denominator: 10_000,
    scaleK: '100000',
  });
  assert.equal(prop.value, 0.1);
}

{
  const z = calculateMortalityRate({
    mode: 'crude',
    numerator: 5,
    denominator: 0,
    scaleK: '100000',
  });
  assert.equal(z.value, null);
  assert.ok(z.unavailableReason);
}

{
  const example = calculateMortalityRate({
    mode: WORKED_EXAMPLE.inputs.mode,
    numerator: WORKED_EXAMPLE.inputs.numerator,
    denominator: WORKED_EXAMPLE.inputs.denominator,
    scaleK: WORKED_EXAMPLE.inputs.scaleK,
  });
  assert.equal(example.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(example.value, WORKED_EXAMPLE.outputs.value);
  assert.equal(example.unitLabel, WORKED_EXAMPLE.outputs.unitLabel);
  assert.equal(example.unavailableReason, WORKED_EXAMPLE.outputs.unavailableReason);
  assert.equal(example.formulaNote, WORKED_EXAMPLE.outputs.formulaNote);
}

console.log('mortality-rate calculation.test.ts: ok');
