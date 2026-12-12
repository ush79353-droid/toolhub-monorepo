import assert from 'node:assert/strict';
import { resolveStateTaxDestination } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = resolveStateTaxDestination('AL');
  assert.ok(r.state);
  assert.equal(r.available, true);
  assert.equal(r.href, '/tools/alabama-tax-calculator');
}

{
  const r = resolveStateTaxDestination('CA');
  assert.equal(r.href, '/tools/california-tax-calculator');
}

{
  const r = resolveStateTaxDestination('IL');
  assert.equal(r.href, '/tools/illinois-tax-calculator');
}

{
  const r = resolveStateTaxDestination('NY');
  assert.equal(r.available, true);
  assert.equal(r.href, '/tools/new-york-tax-calculator');
}

{
  const r = resolveStateTaxDestination('TX');
  assert.equal(r.available, true);
  assert.equal(r.href, '/tools/texas-tax-calculator');
}

{
  const r = resolveStateTaxDestination('ZZ');
  assert.equal(r.state, null);
  assert.equal(r.available, false);
}

{
  const example = resolveStateTaxDestination(WORKED_EXAMPLE.inputs.stateCode);
  assert.ok(example.state);
  assert.equal(example.state.code, WORKED_EXAMPLE.outputs.stateCode);
  assert.equal(example.state.name, WORKED_EXAMPLE.outputs.stateName);
  assert.equal(example.state.calculatorSlug, WORKED_EXAMPLE.outputs.calculatorSlug);
  assert.equal(example.available, WORKED_EXAMPLE.outputs.available);
  assert.equal(example.href, WORKED_EXAMPLE.outputs.href);
}

console.log('calculation.test.ts: ok');
