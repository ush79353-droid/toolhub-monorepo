import assert from 'node:assert/strict';
import { formatResultSummary, getEidlProgramStatus } from './calculation';
import { validateEidlInput } from './validation';

{
  const status = getEidlProgramStatus();
  assert.equal(status.isExpired, true);
  assert.equal(status.maxAdvanceHistoricalAmount, 10000);
  assert.equal(status.currency, 'USD');
  assert.ok(status.programName.includes('EIDL'));
}

{
  const validation = validateEidlInput();
  assert.equal(validation.isValid, true);
  assert.deepEqual(validation.errors, {});
}

{
  assert.equal(formatResultSummary('EIDL Calculator', null), '');
  const text = formatResultSummary('EIDL Calculator', getEidlProgramStatus());
  assert.ok(text.includes('Omega Calculators'));
  assert.ok(text.includes('USD 10,000'));
  assert.ok(text.includes('Program closed'));
}

console.log('EIDL historical tool tests passed.');
