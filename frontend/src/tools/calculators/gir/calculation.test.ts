import assert from 'node:assert/strict';
import { calculateGir } from './calculation';
import { validateGirInput } from './validation';
import { createDefaultInput, emptyStream } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// D10 @ 6 mL/hr, 2 kg → 5
{
  const r = calculateGir(2, [{ concentrationPercent: 10, rateMlHr: 6 }]);
  assert.equal(r.girMgPerKgPerMin, 5);
}

// Equal-concentration streams sum
{
  const r = calculateGir(2, [
    { concentrationPercent: 10, rateMlHr: 3 },
    { concentrationPercent: 10, rateMlHr: 3 },
  ]);
  assert.equal(r.girMgPerKgPerMin, 5);
}

// Defaults blank → null
{
  const v = validateGirInput(createDefaultInput());
  assert.equal(v.result, null);
}

// Single mode validation path
{
  const v = validateGirInput({
    weightKgRaw: '2',
    mode: 'single',
    streams: [
      { concentrationPercentRaw: '10', rateMlHrRaw: '6' },
      emptyStream(),
      emptyStream(),
    ],
  });
  assert.ok(v.result);
  assert.equal(v.result.girMgPerKgPerMin, 5);
}

{
  const r = calculateGir(
    WORKED_EXAMPLE.inputs.weightKg,
    [...WORKED_EXAMPLE.inputs.streams],
  );
  assert.equal(r.girMgPerKgPerMin, WORKED_EXAMPLE.outputs.girMgPerKgPerMin);
  assert.equal(r.streamsUsed, WORKED_EXAMPLE.outputs.streamsUsed);
}

console.log('gir calculation.test.ts: ok');

