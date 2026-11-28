import assert from 'node:assert/strict';
import { calculatePecarn } from './calculation';

{
  const high = calculatePecarn({
    ageGroup: 'under2',
    highRiskPresent: 'yes',
    intermediatePresent: null,
  });
  assert.equal(high.pathway, 'high');
}

{
  const mid = calculatePecarn({
    ageGroup: 'age2plus',
    highRiskPresent: 'no',
    intermediatePresent: 'yes',
  });
  assert.equal(mid.pathway, 'intermediate');
  assert.match(mid.recommendation, /observation/i);
}

{
  const low = calculatePecarn({
    ageGroup: 'under2',
    highRiskPresent: 'no',
    intermediatePresent: 'no',
  });
  assert.equal(low.pathway, 'low');
  assert.match(low.recommendation, /not recommended/i);
}

console.log('pecarn calculation.test.ts: ok');
