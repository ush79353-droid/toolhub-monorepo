/**
 * FOIL fixtures.
 * Run: npx tsx src/tools/calculators/foil/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  multiplyGeneralBinomials,
  multiplyLinearBinomials,
  parseBinomial,
  reverseFoil,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateFoil } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function linear(
  a: number,
  b: number,
  c: number,
  d: number,
  expected: string,
) {
  const r = multiplyLinearBinomials(a, b, c, d);
  assert.equal(r.expanded, expected, `got ${r.expanded}`);
  assert.equal(r.verified, true);
}

linear(1, 2, 1, 3, 'x² + 5x + 6');
linear(1, -2, 1, 4, 'x² + 2x − 8');
linear(2, 3, 1, 5, '2x² + 13x + 15');
linear(3, -2, 2, 4, '6x² + 8x − 8');
linear(2, -3, 3, -4, '6x² − 17x + 12');
linear(1, -3, 1, -4, 'x² − 7x + 12');
linear(1, 5, 1, -5, 'x² − 25');
linear(2, 3, 2, -3, '4x² − 9');

// default evaluate
{
  const e = evaluateFoil(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.expanded, '2x² + 11x + 12');
}

// general multi-variable
{
  const r = multiplyGeneralBinomials('2x+3y', '4x-y');
  assert.ok(!('error' in r));
  if (!('error' in r)) {
    assert.match(r.expanded, /8x²/);
    assert.match(r.expanded, /10xy|−2?xy|12y/); // 2x*(-y)+3y*4x = -2xy+12xy = 10xy; 3y*(-y)=-3y²
    assert.ok(r.verified);
  }
}

{
  const b = parseBinomial('(x-3)');
  assert.ok(b);
  assert.equal(b![0]!.coeff, 1);
  assert.equal(b![1]!.coeff, -3);
}
{
  const b = parseBinomial('x+2+3');
  assert.equal(b, null); // three terms — not a binomial
}

// reverse
{
  const r = reverseFoil(1, 7, 12);
  assert.equal(r.factorable, true);
  assert.equal(r.expanded, '(x + 3)(x + 4)');
}
{
  const r = reverseFoil(1, 1, 1);
  assert.equal(r.factorable, false);
}

// invalid general
{
  const r = multiplyGeneralBinomials('2x', 'x+1');
  assert.ok('error' in r);
}

{
  const worked = multiplyLinearBinomials(
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
    WORKED_EXAMPLE.inputs.c,
    WORKED_EXAMPLE.inputs.d,
  );
  assert.equal(worked.expanded, WORKED_EXAMPLE.outputs.expanded);
  assert.equal(worked.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(worked.productDisplay, WORKED_EXAMPLE.outputs.productDisplay);
  assert.equal(worked.verified, WORKED_EXAMPLE.outputs.verified);
}

console.log('foil calculation.test.ts: all assertions passed');
