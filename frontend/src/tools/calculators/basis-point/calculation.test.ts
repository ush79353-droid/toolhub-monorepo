import assert from 'node:assert/strict';
import { calculateBpsOfAmount, conversionFromField } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const res = conversionFromField('decimal', 0.01);
  assert.ok(res);
  assert.equal(res.percent, 1);
  assert.equal(res.permille, 10);
  assert.equal(res.basisPoints, 100);
}

{
  const res = conversionFromField('basisPoints', 100);
  assert.ok(res);
  assert.equal(res.decimal, 0.01);
  assert.equal(res.formattedPercent, '1');
}

{
  const res = calculateBpsOfAmount(1.5, 65_000, 'PKR');
  assert.ok(res);
  assert.equal(res.equals, 9.75);
  assert.equal(res.formattedEquals, '9.75');
}

{
  assert.equal(conversionFromField('percent', Number.NaN), null);
  assert.equal(calculateBpsOfAmount(Number.POSITIVE_INFINITY, 100, 'PKR'), null);
}

{
  const example = conversionFromField(
    WORKED_EXAMPLE.inputs.field,
    WORKED_EXAMPLE.inputs.raw,
  );
  assert.ok(example);
  assert.ok(Math.abs(example.decimal - WORKED_EXAMPLE.outputs.decimal) < 1e-6);
  assert.ok(Math.abs(example.percent - WORKED_EXAMPLE.outputs.percent) < 1e-6);
  assert.ok(Math.abs(example.permille - WORKED_EXAMPLE.outputs.permille) < 1e-6);
  assert.ok(
    Math.abs(example.basisPoints - WORKED_EXAMPLE.outputs.basisPoints) < 1e-6,
  );
  assert.equal(example.formattedDecimal, WORKED_EXAMPLE.outputs.formattedDecimal);
  assert.equal(example.formattedPercent, WORKED_EXAMPLE.outputs.formattedPercent);
  assert.equal(example.formattedPermille, WORKED_EXAMPLE.outputs.formattedPermille);
  assert.equal(
    example.formattedBasisPoints,
    WORKED_EXAMPLE.outputs.formattedBasisPoints,
  );
}

console.log('basis-point calculation.test ok');
