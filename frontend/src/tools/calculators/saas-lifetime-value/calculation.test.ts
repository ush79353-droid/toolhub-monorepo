import assert from 'node:assert/strict';
import { calculateSaasLifetimeValue } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateSaasLifetimeValue({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.ok(Math.abs(example.arpa - WORKED_EXAMPLE.outputs.arpa) < 1e-6);
  assert.equal(
    example.grossMarginPercent,
    WORKED_EXAMPLE.outputs.grossMarginPercent,
  );
  assert.equal(example.churnPercent, WORKED_EXAMPLE.outputs.churnPercent);
  assert.ok(
    Math.abs(
      example.accountExpansion - WORKED_EXAMPLE.outputs.accountExpansion,
    ) < 1e-6,
  );
  assert.ok(example.customerLifetimeValue !== null);
  assert.ok(
    Math.abs(
      example.customerLifetimeValue! -
        WORKED_EXAMPLE.outputs.customerLifetimeValue,
    ) < 1e-6,
  );
  assert.equal(example.currency, WORKED_EXAMPLE.outputs.currency);
  assert.equal(
    example.derivedFromRevenue,
    WORKED_EXAMPLE.outputs.derivedFromRevenue,
  );
}

console.log('saas-lifetime-value calculation.test.ts: ok');
