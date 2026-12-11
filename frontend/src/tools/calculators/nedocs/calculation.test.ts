import assert from 'node:assert/strict';
import { calculateNedocs, toHours } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(toHours(120, 'min'), 2);
assert.equal(toHours(2, 'hrs'), 2);

{
  const r = calculateNedocs({
    edBeds: 20,
    hospitalBeds: 200,
    edPatients: 40,
    criticalCare: 2,
    admits: 10,
    lastAdmitWaitHours: 4,
    longestWrWaitHours: 2,
  });
  assert.ok(!('error' in r));
  // -20 + 85.8*2 + 600*0.05 + 13.4*2 + 0.93*4 + 5.64*2
  // = -20 + 171.6 + 30 + 26.8 + 3.72 + 11.28 = 223.4
  assert.equal(r.score, 223.4);
}

{
  const z = calculateNedocs({
    edBeds: 0,
    hospitalBeds: 100,
    edPatients: 10,
    criticalCare: 0,
    admits: 0,
    lastAdmitWaitHours: 0,
    longestWrWaitHours: 0,
  });
  assert.ok('error' in z);
}

{
  const example = calculateNedocs({ ...WORKED_EXAMPLE.inputs });
  assert.ok(!('error' in example));
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('nedocs calculation.test.ts: ok');
