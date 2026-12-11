/**
 * Run: cd frontend && npx tsx src/tools/calculators/bai/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateBai, calculateBaiPercent } from './calculation';
import { createDefaultInput } from './types';
import { validateBaiInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const bai = calculateBaiPercent(100, 1.75);
  const expected = 100 / Math.pow(1.75, 1.5) - 18;
  assert.ok(Math.abs(bai - expected) < 1e-12, `bai ${bai}`);

  const r = calculateBai({
    heightText: '1.75',
    heightUnit: 'm',
    hipText: '100',
    hipUnit: 'cm',
  });
  assert.ok(r.baiPercent != null && Math.abs(r.baiPercent - expected) < 1e-12, 'wired');
  assert.ok(r.formattedBai.length > 0, 'fmt');
}

{
  // Unit parity: 175 cm = 1.75 m
  const a = calculateBai({
    heightText: '175',
    heightUnit: 'cm',
    hipText: '100',
    hipUnit: 'cm',
  });
  const b = calculateBai({
    heightText: '1.75',
    heightUnit: 'm',
    hipText: '100',
    hipUnit: 'cm',
  });
  assert.ok(
    a.baiPercent != null &&
      b.baiPercent != null &&
      Math.abs(a.baiPercent - b.baiPercent) < 1e-12,
    'units',
  );
}

{
  let threw = false;
  try {
    calculateBaiPercent(100, 0);
  } catch {
    threw = true;
  }
  assert.ok(threw, 'zero height');
}

{
  const v = validateBaiInput(createDefaultInput());
  assert.ok(v.result != null && v.result.baiPercent == null, 'blank');
}

{
  const worked = calculateBai(WORKED_EXAMPLE.inputs);
  assert.equal(worked.heightMeters, WORKED_EXAMPLE.outputs.heightMeters);
  assert.equal(worked.hipCm, WORKED_EXAMPLE.outputs.hipCm);
  assert.ok(worked.baiPercent != null);
  assert.ok(Math.abs(worked.baiPercent - WORKED_EXAMPLE.outputs.baiPercent) < 1e-6);
  assert.equal(worked.formattedBai, WORKED_EXAMPLE.outputs.formattedBai);
}

console.log('bai calculation.test.ts: ok');
