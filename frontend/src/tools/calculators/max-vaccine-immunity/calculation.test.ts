import assert from 'node:assert/strict';
import {
  addDays,
  calculateMaxVaccineImmunity,
  formatIso,
  parseIsoDate,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const first = parseIsoDate('2021-01-01');
  assert.ok(first);
  const r = calculateMaxVaccineImmunity({
    brand: 'pfizer',
    firstDose: first,
    secondOnSchedule: true,
    secondDose: null,
  });
  assert.equal(r.finalDoseIso, '2021-01-22');
  assert.equal(r.maxImmunityIso, '2021-02-05');
  assert.equal(r.daysFromFirst, 35);
}

{
  const first = parseIsoDate('2021-01-01');
  assert.ok(first);
  const r = calculateMaxVaccineImmunity({
    brand: 'moderna',
    firstDose: first,
    secondOnSchedule: true,
    secondDose: null,
  });
  assert.equal(r.daysFromFirst, 42);
}

{
  const first = parseIsoDate('2020-02-28');
  assert.ok(first);
  const r = calculateMaxVaccineImmunity({
    brand: 'jj',
    firstDose: first,
    secondOnSchedule: true,
    secondDose: null,
  });
  assert.equal(r.maxImmunityIso, '2020-03-13');
  assert.equal(r.daysFromFirst, 14);
}

{
  const first = parseIsoDate('2020-02-28');
  assert.ok(first);
  const second = parseIsoDate('2020-03-20');
  assert.ok(second);
  const r = calculateMaxVaccineImmunity({
    brand: 'pfizer',
    firstDose: first,
    secondOnSchedule: false,
    secondDose: second,
  });
  assert.equal(r.maxImmunityIso, formatIso(addDays(second, 14)));
}

assert.equal(parseIsoDate('2020-02-30'), null);
assert.ok(parseIsoDate('2020-02-29'));

{
  const first = parseIsoDate(WORKED_EXAMPLE.inputs.firstDose);
  assert.ok(first);
  const example = calculateMaxVaccineImmunity({
    brand: WORKED_EXAMPLE.inputs.brand,
    firstDose: first,
    secondOnSchedule: WORKED_EXAMPLE.inputs.secondOnSchedule,
    secondDose: WORKED_EXAMPLE.inputs.secondDose,
  });
  assert.equal(example.brand, WORKED_EXAMPLE.outputs.brand);
  assert.equal(example.brandLabel, WORKED_EXAMPLE.outputs.brandLabel);
  assert.equal(example.firstDoseIso, WORKED_EXAMPLE.outputs.firstDoseIso);
  assert.equal(example.finalDoseIso, WORKED_EXAMPLE.outputs.finalDoseIso);
  assert.equal(example.maxImmunityIso, WORKED_EXAMPLE.outputs.maxImmunityIso);
  assert.equal(example.daysFromFirst, WORKED_EXAMPLE.outputs.daysFromFirst);
  assert.equal(example.postFinalDoseDays, WORKED_EXAMPLE.outputs.postFinalDoseDays);
  assert.equal(example.singleDose, WORKED_EXAMPLE.outputs.singleDose);
}

console.log('max-vaccine-immunity calculation.test.ts: ok');
