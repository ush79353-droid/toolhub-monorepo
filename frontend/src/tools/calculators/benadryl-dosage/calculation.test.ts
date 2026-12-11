import assert from 'node:assert/strict';
import {
  calculateBenadrylDosage,
  formatResultSummary,
  parseAgeYears,
} from './calculation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function run() {
  assert.equal(parseAgeYears(''), null);
  assert.equal(parseAgeYears('30'), 30);
  assert.equal(parseAgeYears('abc'), 'invalid');
  assert.equal(parseAgeYears('-1'), 'invalid');

  const empty = calculateBenadrylDosage(createEmptyInput());
  assert.equal(empty.status, 'awaiting_age');
  assert.equal(empty.maxDosesPer24Hours, 6);
  assert.match(empty.indicationHtmlSafe, /hay fever/);
  assert.match(empty.maxDosesNote ?? '', /6 doses/);

  const adult = calculateBenadrylDosage({
    ...createEmptyInput(),
    ageYearsText: '30',
  });
  assert.equal(adult.status, 'labeled_dose');
  assert.equal(adult.doseLine, '1 to 2 tablets');

  const child = calculateBenadrylDosage({
    ...createEmptyInput(),
    ageYearsText: '8',
  });
  assert.equal(child.doseLine, '1 tablet');

  const toddler = calculateBenadrylDosage({
    ...createEmptyInput(),
    ageYearsText: '4',
  });
  assert.equal(toddler.status, 'do_not_use');

  const extraYoung = calculateBenadrylDosage({
    ...createEmptyInput(),
    productId: 'extraStrength',
    ageYearsText: '10',
  });
  assert.equal(extraYoung.status, 'do_not_use');

  const liquid = calculateBenadrylDosage({
    ...createEmptyInput(),
    productId: 'childrensLiquid',
    ageYearsText: '7',
  });
  assert.equal(liquid.doseLine, '5 mL to 10 mL');

  const liquidAdult = calculateBenadrylDosage({
    ...createEmptyInput(),
    productId: 'dyeFreeLiquid',
    ageYearsText: '40',
  });
  assert.equal(liquidAdult.status, 'not_labeled_for_age');

  assert.equal(
    formatResultSummary('Benadryl Dosage Calculator', createEmptyInput(), empty),
    '',
  );
  const adultInput = { ...createEmptyInput(), ageYearsText: '30' };
  const adultSummary = formatResultSummary(
    'Benadryl Dosage Calculator',
    adultInput,
    adult,
    'https://example.com/tools/benadryl-dosage',
  );
  assert.match(adultSummary, /^Benadryl Dosage Calculator \| Omega Calculators/);
  assert.match(adultSummary, /Age: 30 yrs/);
  assert.match(adultSummary, /Label dose: 1 to 2 tablets/);
  assert.match(adultSummary, /Not medical advice/);

  const worked = calculateBenadrylDosage({
    ...createEmptyInput(),
    productId: WORKED_EXAMPLE.inputs.productId,
    ageYearsText: WORKED_EXAMPLE.inputs.ageYearsText,
  });
  assert.equal(worked.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(worked.doseLine, WORKED_EXAMPLE.outputs.doseLine);
  assert.equal(worked.ageYears, WORKED_EXAMPLE.outputs.ageYears);
  assert.equal(worked.productLabel, WORKED_EXAMPLE.outputs.productLabel);
  assert.equal(
    worked.maxDosesPer24Hours,
    WORKED_EXAMPLE.outputs.maxDosesPer24Hours,
  );

  console.log('benadryl-dosage calculation.test.ts: ok');
}

run();
