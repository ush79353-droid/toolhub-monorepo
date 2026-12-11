import assert from 'node:assert/strict';
import { computeGorlinAreaCm2, AORTIC_K, MITRAL_K, toValveResult } from './calculation';
import { createExampleInput } from './types';
import { validateGorlinInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const ava = computeGorlinAreaCm2(5000, 75, 0.3, 40, AORTIC_K);
  assert.ok(ava != null);
  assert.ok(Math.abs(ava - 0.793) < 0.01);
  assert.equal(Number(ava.toFixed(2)), 0.79);
}

{
  assert.equal(computeGorlinAreaCm2(5000, 75, 0, 40, AORTIC_K), null);
  assert.equal(computeGorlinAreaCm2(5000, 0, 0.3, 40, AORTIC_K), null);
  assert.equal(computeGorlinAreaCm2(5000, 75, 0.3, 0, AORTIC_K), null);
}

{
  const mva = computeGorlinAreaCm2(5000, 75, 0.4, 10, MITRAL_K);
  assert.ok(mva != null && mva > 0);
}

{
  const v = validateGorlinInput(createExampleInput());
  assert.equal(v.isValid, true);
  assert.ok(v.result?.aortic);
  assert.equal(Number(v.result.aortic.areaCm2.toFixed(2)), 0.79);
  assert.equal(v.result.mitral, null);
}

{
  const example = computeGorlinAreaCm2(
    WORKED_EXAMPLE.inputs.coMlPerMin,
    WORKED_EXAMPLE.inputs.heartRateBpm,
    WORKED_EXAMPLE.inputs.periodSecPerBeat,
    WORKED_EXAMPLE.inputs.meanGradientMmHg,
    WORKED_EXAMPLE.inputs.empiricK,
  );
  assert.ok(example != null);
  assert.ok(Math.abs(example - WORKED_EXAMPLE.outputs.areaCm2) < 1e-6);
  assert.equal(
    toValveResult(example, 'cm2').formattedArea,
    WORKED_EXAMPLE.outputs.formattedArea,
  );
}

console.log('gorlin-formula calculation.test.ts: ok');
