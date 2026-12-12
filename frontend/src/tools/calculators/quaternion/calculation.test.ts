/**
 * Quaternion fixtures.
 * Run: npx tsx src/tools/calculators/quaternion/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  addQuaternions,
  axisAngleToQuaternion,
  conjugateQuaternion,
  divideQuaternions,
  formatQuaternion,
  inverseQuaternion,
  magnitude,
  multiplyQuaternions,
  normalizeQuaternion,
  quaternionDotProduct,
  rotateVectorByQuaternion,
  subtractQuaternions,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateQuaternion } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = addQuaternions(
    { a: 1, b: 2, c: 3, d: 4 },
    { a: 2, b: 1, c: -1, d: 3 },
  );
  assert.deepEqual(r, { a: 3, b: 3, c: 2, d: 7 });
}

{
  const r = subtractQuaternions(
    { a: 3, b: 4, c: 2, d: 1 },
    { a: 1, b: 2, c: 1, d: 2 },
  );
  assert.deepEqual(r, { a: 2, b: 2, c: 1, d: -1 });
}

{
  const r = multiplyQuaternions(
    { a: 1, b: 1, c: 0, d: 0 },
    { a: 1, b: 0, c: 1, d: 0 },
  );
  assert.equal(formatQuaternion(r), '1 + i + j + k');
}

{
  const r = conjugateQuaternion({ a: 1, b: 2, c: 3, d: 4 });
  assert.deepEqual(r, { a: 1, b: -2, c: -3, d: -4 });
}

assert.equal(magnitude({ a: 1, b: 2, c: 2, d: 0 }), 3);

{
  const r = normalizeQuaternion({ a: 1, b: 1, c: 0, d: 0 });
  assert.ok(r);
  assert.ok(Math.abs(magnitude(r!) - 1) < 1e-9);
}

{
  const r = inverseQuaternion({ a: 1, b: 1, c: 0, d: 0 });
  assert.ok(r);
  assert.equal(formatQuaternion(r!), '0.5 − 0.5i');
}

assert.equal(
  quaternionDotProduct(
    { a: 1, b: 2, c: 3, d: 4 },
    { a: 2, b: 1, c: 0, d: 3 },
  ),
  16,
);

{
  const q1 = { a: 1, b: 2, c: 3, d: 4 };
  const q2 = { a: 2, b: 1, c: -1, d: 3 };
  const quot = divideQuaternions(q1, q2)!;
  const back = multiplyQuaternions(quot, q2);
  assert.ok(Math.abs(back.a - q1.a) < 1e-9);
  assert.ok(Math.abs(back.b - q1.b) < 1e-9);
}

{
  const q = axisAngleToQuaternion(90, 'degrees', 0, 0, 1)!;
  const v = rotateVectorByQuaternion(q, 1, 0, 0)!;
  assert.ok(Math.abs(v[0]) < 1e-9);
  assert.ok(Math.abs(v[1] - 1) < 1e-9);
  assert.ok(Math.abs(v[2]) < 1e-9);
}

{
  const e = evaluateQuaternion(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.operation, 'multiply');
}

{
  const e = evaluateQuaternion({
    ...createDefaultInput(),
    operation: 'divide',
    e: '0',
    f: '0',
    g: '0',
    h: '0',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.form);
}

{
  const worked = addQuaternions(
    { ...WORKED_EXAMPLE.inputs.q1 },
    { ...WORKED_EXAMPLE.inputs.q2 },
  );
  assert.equal(worked.a, WORKED_EXAMPLE.outputs.a);
  assert.equal(worked.b, WORKED_EXAMPLE.outputs.b);
  assert.equal(worked.c, WORKED_EXAMPLE.outputs.c);
  assert.equal(worked.d, WORKED_EXAMPLE.outputs.d);
  assert.equal(formatQuaternion(worked), WORKED_EXAMPLE.outputs.formatted);
}

console.log('quaternion calculation.test.ts: all assertions passed');
