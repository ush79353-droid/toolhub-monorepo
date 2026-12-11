import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  YEARS_K_TO_GRADUATION,
  calculateGraduationYear,
  cutoffIsoForStartYear,
  findKindergartenStartYear,
  isEligibleForKindergarten,
  nthBirthdayIso,
} from './calculation';
import { JURISDICTIONS, getJurisdiction } from './jurisdictions';
import { evaluateGraduation } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('jurisdictions dataset', () => {
  it('covers 50 states + DC', () => {
    assert.equal(JURISDICTIONS.length, 51);
    assert.ok(getJurisdiction('TX'));
    assert.ok(getJurisdiction('DC'));
  });
});

describe('nthBirthdayIso', () => {
  it('handles leap-day birthdays', () => {
    assert.equal(nthBirthdayIso('2012-02-29', 5), '2017-02-28');
    assert.equal(nthBirthdayIso('2012-02-29', 4), '2016-02-29');
  });
});

describe('Texas Sept 1 onOrBefore', () => {
  const tx = getJurisdiction('TX')!;

  it('eligible when 5th birthday is on cutoff', () => {
    assert.equal(
      isEligibleForKindergarten('2013-09-01', 2018, tx),
      true
    );
  });

  it('not eligible the day after cutoff', () => {
    assert.equal(
      isEligibleForKindergarten('2013-09-02', 2018, tx),
      false
    );
  });

  it('finds kindergarten and graduation years around cutoff', () => {
    assert.equal(findKindergartenStartYear('2013-08-15', tx), 2018);
    assert.equal(calculateGraduationYear('2013-08-15', 'TX').graduationYear, 2031);

    assert.equal(findKindergartenStartYear('2013-09-02', tx), 2019);
    assert.equal(calculateGraduationYear('2013-09-02', 'TX').graduationYear, 2032);
  });

  it('sets high school entry at K+9', () => {
    const r = calculateGraduationYear('2013-08-15', 'TX');
    assert.equal(r.kindergartenStartYear, 2018);
    assert.equal(r.highSchoolStartYear, 2027);
    assert.equal(r.graduationYear, r.kindergartenStartYear + YEARS_K_TO_GRADUATION);
  });
});

describe('Arizona before Sept 1', () => {
  const az = getJurisdiction('AZ')!;

  it('Sept 1 birthday is not eligible that fall', () => {
    assert.equal(isEligibleForKindergarten('2013-09-01', 2018, az), false);
    assert.equal(findKindergartenStartYear('2013-09-01', az), 2019);
  });

  it('Aug 31 birthday is eligible', () => {
    assert.equal(isEligibleForKindergarten('2013-08-31', 2018, az), true);
    assert.equal(findKindergartenStartYear('2013-08-31', az), 2018);
  });
});

describe('Connecticut Jan 1 next-calendar-year cutoff', () => {
  const ct = getJurisdiction('CT')!;

  it('cutoff for fall 2018 is Jan 1 2019', () => {
    assert.equal(cutoffIsoForStartYear(ct, 2018), '2019-01-01');
  });

  it('born Jan 1 2014 eligible for fall 2018', () => {
    assert.equal(isEligibleForKindergarten('2014-01-01', 2018, ct), true);
    assert.equal(findKindergartenStartYear('2014-01-01', ct), 2018);
  });

  it('born Jan 2 2014 waits until fall 2019', () => {
    assert.equal(isEligibleForKindergarten('2014-01-02', 2018, ct), false);
    assert.equal(findKindergartenStartYear('2014-01-02', ct), 2019);
  });
});

describe('district discretion flags estimate', () => {
  it('marks Massachusetts as district estimate', () => {
    const r = calculateGraduationYear('2014-06-15', 'MA');
    assert.equal(r.isDistrictEstimate, true);
    assert.ok(r.notes);
  });
});

describe('validation', () => {
  it('requires jurisdiction and birth date', () => {
    const empty = evaluateGraduation(
      { jurisdictionId: '', birthDate: '' },
      '2026-03-01'
    );
    assert.equal(empty.result, null);
    assert.ok(empty.errors.jurisdictionId);
    assert.ok(empty.errors.birthDate);
  });

  it('rejects future birth dates', () => {
    const future = evaluateGraduation(
      { jurisdictionId: 'TX', birthDate: '2099-01-01' },
      '2026-03-01'
    );
    assert.equal(future.result, null);
    assert.ok(future.errors.birthDate);
  });

  it('returns a result for valid inputs', () => {
    const ok = evaluateGraduation(
      { jurisdictionId: 'CA', birthDate: '2015-03-10' },
      '2026-03-01'
    );
    assert.ok(ok.result);
    assert.equal(ok.result!.jurisdictionId, 'CA');
    assert.ok(ok.result!.graduationYear > 2020);
  });
});

{
  const example = calculateGraduationYear(
    WORKED_EXAMPLE.inputs.birthDateIso,
    WORKED_EXAMPLE.inputs.jurisdictionId,
  );
  assert.equal(
    example.kindergartenStartYear,
    WORKED_EXAMPLE.outputs.kindergartenStartYear,
  );
  assert.equal(
    example.highSchoolStartYear,
    WORKED_EXAMPLE.outputs.highSchoolStartYear,
  );
  assert.equal(example.graduationYear, WORKED_EXAMPLE.outputs.graduationYear);
}
