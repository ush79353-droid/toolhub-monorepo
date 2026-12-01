import assert from 'node:assert/strict';
import {
  addDays,
  calculateMaxVaccineImmunity,
  formatIso,
  parseIsoDate,
} from './calculation';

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

console.log('max-vaccine-immunity calculation.test.ts: ok');
