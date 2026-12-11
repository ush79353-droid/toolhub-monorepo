import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  countPalindromeDates,
  findPalindromeDates,
  formatPalindromeDate,
  getNextPalindromeDate,
  getPreviousPalindromeDate,
  isPalindrome,
  isValidCalendarDate,
  palindromeDigitString,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePalindromeDate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('palindrome-date-finder', () => {
  it('detects basic palindromes and non-palindromes', () => {
    assert.equal(isPalindrome('02122021'), false);
    assert.equal(isPalindrome('12022021'), true);
    assert.equal(isPalindrome('20211202'), true);
    assert.equal(isPalindrome('12321'), true);
    assert.equal(isPalindrome('12345'), false);
  });

  it('strips separators before comparing', () => {
    assert.equal(isPalindrome('12-02-2021'), true);
    assert.equal(isPalindrome('2021-12-02'), true);
  });

  it('rejects empty digit strings', () => {
    assert.equal(isPalindrome(''), false);
    assert.equal(isPalindrome('--'), false);
  });

  it('formats DD-MM-YYYY / MM-DD-YYYY / YYYY-MM-DD', () => {
    assert.equal(
      formatPalindromeDate(2021, 12, 2, 'DD-MM-YYYY', 'FOUR_DIGIT'),
      '02-12-2021'
    );
    assert.equal(
      formatPalindromeDate(2021, 12, 2, 'MM-DD-YYYY', 'FOUR_DIGIT'),
      '12-02-2021'
    );
    assert.equal(
      formatPalindromeDate(2021, 12, 2, 'YYYY-MM-DD', 'FOUR_DIGIT'),
      '2021-12-02'
    );
  });

  it('formats two-digit years with year % 100', () => {
    assert.equal(
      formatPalindromeDate(2021, 11, 12, 'DD-MM-YYYY', 'TWO_DIGIT'),
      '12-11-21'
    );
    assert.equal(
      palindromeDigitString(2021, 11, 12, 'DD-MM-YYYY', 'TWO_DIGIT'),
      '121121'
    );
  });

  it('12-02-2021 is palindrome in DD-MM-YYYY four-digit', () => {
    const r = findPalindromeDates(
      '2021-01-01',
      '2021-12-31',
      'DD-MM-YYYY',
      'FOUR_DIGIT'
    );
    assert.ok(r.matches.some((m) => m.iso === '2021-02-12'));
    const hit = r.matches.find((m) => m.iso === '2021-02-12')!;
    assert.equal(hit.palindromeString, '12022021');
  });

  it('same day may miss other formats', () => {
    const dd = findPalindromeDates(
      '2021-02-12',
      '2021-02-12',
      'DD-MM-YYYY',
      'FOUR_DIGIT'
    );
    const ymd = findPalindromeDates(
      '2021-02-12',
      '2021-02-12',
      'YYYY-MM-DD',
      'FOUR_DIGIT'
    );
    assert.equal(dd.totalCount, 1);
    assert.equal(ymd.totalCount, 0);
  });

  it('YYYY-MM-DD four-digit: 2021-12-02', () => {
    const r = findPalindromeDates(
      '2021-01-01',
      '2021-12-31',
      'YYYY-MM-DD',
      'FOUR_DIGIT'
    );
    assert.ok(r.matches.some((m) => m.iso === '2021-12-02'));
    assert.equal(
      r.matches.find((m) => m.iso === '2021-12-02')!.palindromeString,
      '20211202'
    );
  });

  it('includes start and end boundary dates when they match', () => {
    const r = findPalindromeDates(
      '2021-02-12',
      '2021-02-12',
      'DD-MM-YYYY',
      'FOUR_DIGIT'
    );
    assert.equal(r.totalCount, 1);
    assert.equal(r.matches[0]?.iso, '2021-02-12');
  });

  it('validates leap years and rejects invalid dates', () => {
    assert.equal(isValidCalendarDate(2024, 2, 29), true);
    assert.equal(isValidCalendarDate(2023, 2, 29), false);
    assert.equal(isValidCalendarDate(2021, 13, 1), false);
  });

  it('month and year boundaries sort ascending without duplicates', () => {
    const r = findPalindromeDates(
      '2000-01-01',
      '2030-12-31',
      'YYYY-MM-DD',
      'FOUR_DIGIT'
    );
    for (let i = 1; i < r.matches.length; i++) {
      assert.ok(r.matches[i - 1]!.iso < r.matches[i]!.iso);
    }
    const isos = r.matches.map((m) => m.iso);
    assert.equal(new Set(isos).size, isos.length);
    assert.equal(countPalindromeDates(r.matches), r.totalCount);
  });

  it('historical and future ranges', () => {
    const past = findPalindromeDates(
      '1900-01-01',
      '1910-12-31',
      'MM-DD-YYYY',
      'FOUR_DIGIT'
    );
    const future = findPalindromeDates(
      '2090-01-01',
      '2099-12-31',
      'MM-DD-YYYY',
      'FOUR_DIGIT'
    );
    assert.ok(past.totalCount >= 0);
    assert.ok(future.totalCount >= 0);
  });

  it('two-digit DD-MM mode finds Nov dates with reverse day year', () => {
    // day=12 → yy=21, month=11 → 12-11-21
    const r = findPalindromeDates(
      '2021-01-01',
      '2021-12-31',
      'DD-MM-YYYY',
      'TWO_DIGIT'
    );
    assert.ok(r.matches.some((m) => m.iso === '2021-11-12'));
    assert.equal(
      r.matches.find((m) => m.iso === '2021-11-12')!.palindromeString,
      '121121'
    );
  });

  it('previous/next navigation and empty results', () => {
    const empty = findPalindromeDates(
      '2020-01-01',
      '2020-01-02',
      'YYYY-MM-DD',
      'FOUR_DIGIT'
    );
    assert.equal(empty.totalCount, 0);
    assert.equal(getNextPalindromeDate(empty.matches, 0), null);
    assert.equal(getPreviousPalindromeDate(empty.matches, 0), null);

    const r = findPalindromeDates(
      '2021-01-01',
      '2021-12-31',
      'YYYY-MM-DD',
      'FOUR_DIGIT'
    );
    assert.ok(r.totalCount >= 1);
    assert.equal(getPreviousPalindromeDate(r.matches, 0), null);
    if (r.totalCount >= 2) {
      assert.equal(getNextPalindromeDate(r.matches, 0)?.iso, r.matches[1]?.iso);
      assert.equal(
        getPreviousPalindromeDate(r.matches, 1)?.iso,
        r.matches[0]?.iso
      );
    }
  });

  it('evaluate rejects reverse ranges', () => {
    const bad = evaluatePalindromeDate({
      ...createEmptyInput('2026-01-01'),
      startDate: '2026-12-31',
      endDate: '2026-01-01',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.form);
  });

  it('evaluate default current-year range', () => {
    const ok = evaluatePalindromeDate(createEmptyInput('2021-06-15'));
    assert.ok(ok.result);
    assert.equal(ok.result?.startDate, '2021-01-01');
    assert.equal(ok.result?.endDate, '2021-12-31');
  });
});

{
  const example = findPalindromeDates(
    WORKED_EXAMPLE.inputs.startDate,
    WORKED_EXAMPLE.inputs.endDate,
    WORKED_EXAMPLE.inputs.dateFormat,
    WORKED_EXAMPLE.inputs.yearFormat,
  );
  assert.equal(example.totalCount, WORKED_EXAMPLE.outputs.totalCount);
  const hit = example.matches.find((m) => m.iso === WORKED_EXAMPLE.outputs.iso);
  assert.ok(hit);
  assert.equal(hit.formattedDate, WORKED_EXAMPLE.outputs.formattedDate);
  assert.equal(hit.palindromeString, WORKED_EXAMPLE.outputs.palindromeString);
}
