import assert from 'node:assert/strict';
import { calculatePecarn } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const high = calculatePecarn({
    ageGroup: 'under2',
    highRiskPresent: 'yes',
    intermediatePresent: null,
  });
  assert.equal(high.pathway, 'high');
}

{
  const example = calculatePecarn({
    ageGroup: WORKED_EXAMPLE.inputs.ageGroup,
    highRiskPresent: WORKED_EXAMPLE.inputs.highRiskPresent,
    intermediatePresent: WORKED_EXAMPLE.inputs.intermediatePresent,
  });
  assert.equal(example.pathway, WORKED_EXAMPLE.outputs.pathway);
  assert.equal(example.recommendation, WORKED_EXAMPLE.outputs.recommendation);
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
