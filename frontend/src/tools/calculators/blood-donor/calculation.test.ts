/**
 * Blood Donor — assert-based engine check.
 * Run: npx tsx src/tools/calculators/blood-donor/calculation.test.ts
 */
import nodeAssert from 'node:assert/strict';
import {
  calculateBloodDonor,
  compatibleBloodTypes,
  formatResultSummary,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const types = compatibleBloodTypes('donate', 'blood', 'O-');
  assert(types.length === 8, 'O- universal RBC donor');
}

{
  const types = compatibleBloodTypes('donate', 'plasma', 'AB+');
  assert(types.length === 8, 'AB universal plasma donor');
}

{
  const types = compatibleBloodTypes('receive', 'blood', 'AB+');
  assert(types.length === 8, 'AB+ universal RBC recipient');
}

{
  const types = compatibleBloodTypes('receive', 'plasma', 'O-');
  assert(types.length === 8, 'O- universal plasma recipient');
  const aNegPlasmaDonors = compatibleBloodTypes('receive', 'plasma', 'A-');
  assert(
    aNegPlasmaDonors.join(',') === 'A-,A+,AB-,AB+',
    `A- plasma donors ${aNegPlasmaDonors.join(',')}`,
  );
  assert(!aNegPlasmaDonors.includes('O-') && !aNegPlasmaDonors.includes('O+'), 'O plasma not for A recipient');
}

{
  const r = calculateBloodDonor({
    intent: 'donate',
    component: 'blood',
    bloodType: 'O-',
  });
  assert(r.compatibleTypes.length === 8, 'O- donate blood');
}

{
  const r = calculateBloodDonor(createDefaultInput());
  assert(r.compatibleTypes.length === 0, 'empty type');
}

{
  const input = createDefaultInput();
  const r = calculateBloodDonor(input);
  assert(
    formatResultSummary('Blood Donor Calculator', input, r, '/tools/x') === '',
    'empty blood type summary',
  );
}

{
  const input = {
    intent: 'donate' as const,
    component: 'blood' as const,
    bloodType: 'O+' as const,
  };
  const r = calculateBloodDonor(input);
  const summary = formatResultSummary(
    'Blood Donor Calculator',
    input,
    r,
    '/tools/blood-donor-calculator',
  );
  assert(summary.includes('O+'), 'summary includes blood type');
  assert(summary.startsWith('Blood Donor Calculator | Omega Calculators'), 'summary header');
}

{
  const worked = calculateBloodDonor({
    intent: WORKED_EXAMPLE.inputs.intent,
    component: WORKED_EXAMPLE.inputs.component,
    bloodType: WORKED_EXAMPLE.inputs.bloodType,
  });
  nodeAssert.deepEqual(
    worked.compatibleTypes,
    [...WORKED_EXAMPLE.outputs.compatibleTypes],
  );
  nodeAssert.equal(
    worked.statusHeadline,
    WORKED_EXAMPLE.outputs.statusHeadline,
  );
  nodeAssert.equal(worked.statusDetail, WORKED_EXAMPLE.outputs.statusDetail);
}

console.log('blood-donor calculation.test.ts: ok');
