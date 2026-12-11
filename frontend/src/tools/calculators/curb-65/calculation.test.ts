import nodeAssert from 'node:assert/strict';
import { calculateCurb65, bunToUreaMmol } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(
  Math.abs(bunToUreaMmol(19.6, 'mg_dl_bun') - 7) < 1e-9,
  '19.6 mg/dL BUN → 7 mmol/L',
);

const base = {
  ...createDefaultInput(),
  confusion: 'no' as const,
  bunText: '15',
  bunUnit: 'mg_dl_bun' as const,
  respiratoryRateText: '20',
  systolicBpText: '110',
  diastolicBpText: '70',
  ageText: '65',
};

const age65 = calculateCurb65(base);
assert(age65.score === 1, `age 65 alone → 1, got ${age65.score}`);
assert(age65.points?.age === 1, 'age point');

const sbp90 = calculateCurb65({ ...base, ageText: '40', systolicBpText: '90' });
assert(sbp90.score === 0, `SBP 90 alone → 0, got ${sbp90.score}`);

const sbp89 = calculateCurb65({ ...base, ageText: '40', systolicBpText: '89' });
assert(sbp89.score === 1, `SBP 89 → 1, got ${sbp89.score}`);

const dbp60 = calculateCurb65({
  ...base,
  ageText: '40',
  systolicBpText: '110',
  diastolicBpText: '60',
});
assert(dbp60.score === 1, `DBP 60 → 1, got ${dbp60.score}`);

const bothBp = calculateCurb65({
  ...base,
  ageText: '40',
  systolicBpText: '80',
  diastolicBpText: '50',
});
assert(bothBp.score === 1, `both BP abnormal still 1 point, got ${bothBp.score}`);

const urea = calculateCurb65({
  ...base,
  ageText: '40',
  bunText: '20',
});
assert(urea.points?.urea === 1, 'BUN 20 > 19.6 threshold');

const worked = calculateCurb65({
  ...createDefaultInput(),
  ...WORKED_EXAMPLE.inputs,
});
nodeAssert.equal(worked.score, WORKED_EXAMPLE.outputs.score);
nodeAssert.equal(worked.points?.confusion, WORKED_EXAMPLE.outputs.points.confusion);
nodeAssert.equal(worked.points?.urea, WORKED_EXAMPLE.outputs.points.urea);
nodeAssert.equal(worked.points?.respiratory, WORKED_EXAMPLE.outputs.points.respiratory);
nodeAssert.equal(worked.points?.bloodPressure, WORKED_EXAMPLE.outputs.points.bloodPressure);
nodeAssert.equal(worked.points?.age, WORKED_EXAMPLE.outputs.points.age);
nodeAssert.equal(worked.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
nodeAssert.equal(worked.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
nodeAssert.equal(worked.statusDetail, WORKED_EXAMPLE.outputs.statusDetail);

console.log('curb-65 calculation.test.ts: ok');
