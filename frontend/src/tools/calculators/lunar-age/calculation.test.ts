import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  chineseNewYearHasOccurred,
  convertGregorianToHijriDate,
  parseIsoDate,
} from './calendars';
import {
  calculateChineseAgeFromCurrentAge,
  calculateChineseTraditionalAge,
  calculateHijriAge,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLunarAge } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('lunar-age', () => {
  it('simplified Chinese age +1 / +2', () => {
    assert.equal(calculateChineseAgeFromCurrentAge(24, true), 25);
    assert.equal(calculateChineseAgeFromCurrentAge(24, false), 26);
  });

  it('traditional Chinese from DOB around CNY 2024', () => {
    const before = parseIsoDate('2024-02-09')!;
    const after = parseIsoDate('2024-02-10')!;
    assert.equal(chineseNewYearHasOccurred(before), false);
    assert.equal(chineseNewYearHasOccurred(after), true);

    const birth = parseIsoDate('2000-06-15')!;
    const a = calculateChineseTraditionalAge(birth, after);
    const b = calculateChineseTraditionalAge(birth, before);
    assert.equal(a.age, b.age + 1);
  });

  it('Hijri completed years positive and independent of CNY', () => {
    const birth = parseIsoDate('2000-01-01')!;
    const cur = parseIsoDate('2024-06-15')!;
    const h = calculateHijriAge(birth, cur);
    assert.ok(h.age >= 24 && h.age <= 26);
    const g = convertGregorianToHijriDate(birth);
    assert.ok(g.year >= 1420 && g.year <= 1421);
  });

  it('evaluate chinese current-age', () => {
    const input = createEmptyInput('2024-06-15', true);
    input.currentAge = '24';
    const ev = evaluateLunarAge(input, '2024-06-15');
    assert.equal(ev.result?.age, 25);
    assert.match(ev.result?.calculationMethod ?? '', /simplified/i);
  });

  it('evaluate chinese birth-date', () => {
    const input = createEmptyInput('2024-06-15', true);
    input.chineseMode = 'birth-date';
    input.birthDate = '2000-06-15';
    input.currentDate = '2024-06-15';
    const ev = evaluateLunarAge(input, '2024-06-15');
    assert.ok(ev.result);
    assert.equal(ev.result!.calendarType, 'chinese');
    assert.ok(ev.result!.age >= 24);
  });

  it('evaluate hijri birth-date ignores CNY checkbox', () => {
    const input = createEmptyInput('2024-06-15', false);
    input.calendarType = 'hijri';
    input.chineseNewYearOccurred = false;
    input.birthDate = '2000-01-01';
    input.currentDate = '2024-06-15';
    const ev = evaluateLunarAge(input, '2024-06-15');
    assert.equal(ev.result?.calendarType, 'hijri');
    assert.match(ev.result?.calculationMethod ?? '', /Hijri/i);
  });

  it('validation: empty / negative / decimal age', () => {
    const a = createEmptyInput();
    assert.ok(evaluateLunarAge(a).errors.currentAge);

    a.currentAge = '-1';
    assert.ok(evaluateLunarAge(a).errors.currentAge);

    a.currentAge = '24.5';
    assert.ok(evaluateLunarAge(a).errors.currentAge);
  });

  it('validation: future birth date', () => {
    const input = createEmptyInput('2024-06-15');
    input.chineseMode = 'birth-date';
    input.birthDate = '2030-01-01';
    input.currentDate = '2024-06-15';
    const ev = evaluateLunarAge(input, '2024-06-15');
    assert.match(ev.errors.birthDate ?? '', /future/i);
  });
});

assert.equal(
  calculateChineseAgeFromCurrentAge(
    WORKED_EXAMPLE.inputs.currentAge,
    WORKED_EXAMPLE.inputs.chineseNewYearOccurred,
  ),
  WORKED_EXAMPLE.outputs.chineseAge,
);

console.log('lunar-age calculation.test.ts: ok');
