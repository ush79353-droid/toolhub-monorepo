/**
 * Fertility by Age — assert-based engine check.
 * Run: npx tsx src/tools/calculators/fertility-by-age/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  findBand,
  FECUNDABILITY_BANDS,
  calculateFertilityByAge,
} from './calculation';
import { validateFertilityByAgeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(findBand(20)?.percent, 24);
assert.equal(findBand(24)?.percent, 24);
assert.equal(findBand(25)?.percent, 20);
assert.equal(findBand(34)?.percent, 17);
assert.equal(findBand(35)?.percent, 12);
assert.equal(findBand(44)?.percent, 6);
assert.equal(findBand(19), null);
assert.equal(findBand(45), null);

{
  const v = validateFertilityByAgeInput({ ageYears: '' });
  assert.equal(v.isValid, false);
  assert.ok(!v.result);
}

{
  const v = validateFertilityByAgeInput({ ageYears: '30' });
  assert.equal(v.isValid, true);
  assert.equal(v.result?.chancePerCyclePercent, 17);
  assert.equal(v.result?.formattedPercent, '17');
}

assert.equal(FECUNDABILITY_BANDS.length, 5);

{
  const band = findBand(WORKED_EXAMPLE.inputs.ageYears);
  assert.ok(band);
  const worked = calculateFertilityByAge(
    { ageYears: String(WORKED_EXAMPLE.inputs.ageYears) },
    WORKED_EXAMPLE.inputs.ageYears,
    band,
  );
  assert.equal(worked.ageYears, WORKED_EXAMPLE.outputs.ageYears);
  assert.equal(worked.ageBandLabel, WORKED_EXAMPLE.outputs.ageBandLabel);
  assert.equal(
    worked.chancePerCyclePercent,
    WORKED_EXAMPLE.outputs.chancePerCyclePercent,
  );
  assert.equal(
    worked.formattedPercent,
    WORKED_EXAMPLE.outputs.formattedPercent,
  );
  assert.equal(worked.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('fertility-by-age calculation.test.ts: ok');
