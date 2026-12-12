import assert from 'node:assert/strict';
import {
  bilirubinMgToUmol,
  calculateSofaScore,
  creatinineMgToUmol,
  gradeCreatinineMgDl,
  gradeMapMmHg,
  pointsFor,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const normal = calculateSofaScore(createDefaultInput());
assert.ok(normal);
assert.equal(normal.total, 0);

const maxed = calculateSofaScore({
  respiratory: 'lt100_support',
  coagulation: 'lt20',
  liver: 'gt12',
  cardiovascular: 'dop_gt15_epi_gt01',
  cns: 'gcs_lt6',
  renal: 'cr_gt5_or_uop',
});
assert.ok(maxed);
assert.equal(maxed.total, 24);

assert.equal(pointsFor('cardiovascular', 'map_ge70'), 0);
assert.equal(pointsFor('cardiovascular', 'map_lt70'), 1);
assert.equal(gradeMapMmHg(70), 0);
assert.equal(gradeMapMmHg(69.9), 1);

assert.equal(gradeCreatinineMgDl(1.19), 0);
assert.equal(gradeCreatinineMgDl(1.2), 1);
assert.equal(gradeCreatinineMgDl(3.4), 2);
assert.equal(gradeCreatinineMgDl(3.5), 3);
assert.equal(gradeCreatinineMgDl(5.0), 4);
assert.equal(creatinineMgToUmol(1.2), 106);
assert.equal(bilirubinMgToUmol(1.2), 20.5);

assert.equal(pointsFor('respiratory', 'lt200_support'), 3);
assert.equal(pointsFor('renal', 'cr_3_5_4_9_or_uop'), 3);

assert.equal(calculateSofaScore({ ...createDefaultInput(), respiratory: '' }), null);

{
  const example = calculateSofaScore(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.respiratory, WORKED_EXAMPLE.outputs.respiratory);
  assert.equal(example.coagulation, WORKED_EXAMPLE.outputs.coagulation);
  assert.equal(example.liver, WORKED_EXAMPLE.outputs.liver);
  assert.equal(example.cardiovascular, WORKED_EXAMPLE.outputs.cardiovascular);
  assert.equal(example.cns, WORKED_EXAMPLE.outputs.cns);
  assert.equal(example.renal, WORKED_EXAMPLE.outputs.renal);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
}

console.log('sofa-score calculation.test.ts: ok');
