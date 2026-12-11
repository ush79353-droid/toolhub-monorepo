import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateKoreanAge,
  calculateKoreanAgeFromBirthYear,
  calculateKoreanAgeFromCurrentAge,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateKoreanAge } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('korean-age', () => {
  it('birth year 2000 / 2026 = 27', () => {
    assert.equal(calculateKoreanAgeFromBirthYear(2026, 2000), 27);
  });

  it('birth year fixtures', () => {
    assert.equal(calculateKoreanAgeFromBirthYear(2026, 2005), 22);
    assert.equal(calculateKoreanAgeFromBirthYear(2026, 1995), 32);
    assert.equal(calculateKoreanAgeFromBirthYear(2026, 2010), 17);
  });

  it('current age + 1', () => {
    assert.equal(calculateKoreanAgeFromCurrentAge(18), 19);
    assert.equal(calculateKoreanAgeFromCurrentAge(25), 26);
    assert.equal(calculateKoreanAgeFromCurrentAge(30), 31);
    assert.equal(calculateKoreanAgeFromCurrentAge(0), 1);
  });

  it('dispatcher', () => {
    assert.equal(
      calculateKoreanAge({
        method: 'birth-year',
        currentYear: 2026,
        birthYear: 2000,
      }).koreanAge,
      27
    );
    assert.equal(
      calculateKoreanAge({
        method: 'current-age',
        currentYear: 2026,
        currentAge: 24,
      }).koreanAge,
      25
    );
  });

  it('empty birth year', () => {
    const input = createEmptyInput(2026);
    const ev = evaluateKoreanAge(input);
    assert.equal(ev.result, null);
    assert.match(ev.errors.birthYear ?? '', /year of birth/i);
  });

  it('future birth year', () => {
    const input = createEmptyInput(2026);
    input.birthYear = '2030';
    const ev = evaluateKoreanAge(input);
    assert.equal(ev.result, null);
    assert.match(ev.errors.birthYear ?? '', /future/i);
  });

  it('negative current age', () => {
    const input = createEmptyInput(2026);
    input.method = 'current-age';
    input.currentAge = '-3';
    const ev = evaluateKoreanAge(input);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.currentAge);
  });

  it('valid birth-year evaluation', () => {
    const input = createEmptyInput(2026);
    input.birthYear = '2000';
    const ev = evaluateKoreanAge(input);
    assert.ok(ev.result);
    assert.equal(ev.result!.koreanAge, 27);
    assert.match(ev.result!.primaryLabel, /27/);
  });

  it('valid current-age evaluation', () => {
    const input = createEmptyInput(2026);
    input.method = 'current-age';
    input.currentAge = '24';
    const ev = evaluateKoreanAge(input);
    assert.ok(ev.result);
    assert.equal(ev.result!.koreanAge, 25);
  });

  it('invalid current year characters', () => {
    const input = createEmptyInput(2026);
    input.currentYear = 'abc';
    input.birthYear = '2000';
    const ev = evaluateKoreanAge(input);
    assert.equal(ev.result, null);
    assert.ok(ev.errors.currentYear);
  });

});

{
  const example = calculateKoreanAgeFromBirthYear(
    WORKED_EXAMPLE.inputs.currentYear,
    WORKED_EXAMPLE.inputs.birthYear,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.koreanAge);
}

console.log('korean-age calculation.test.ts: ok');
