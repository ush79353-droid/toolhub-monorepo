import assert from 'node:assert/strict';
import {
  calculateFutureValue,
  calculatePresentValue,
  calculateTimeValueOfMoney,
} from './calculation';
import { createDefaultInput } from './types';
import { validateTimeValueOfMoneyInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const fv = calculateFutureValue(10_000, 10, 2, 1);
  assert.ok(fv !== null);
  assert.ok(Math.abs(fv! - 12_100) < 1e-6);
}

{
  const pv = calculatePresentValue(12_100, 10, 2, 1);
  assert.ok(pv !== null);
  assert.ok(Math.abs(pv! - 10_000) < 1e-6);
}

{
  const res = calculateTimeValueOfMoney({
    interestRatePercent: 10,
    years: 2,
    months: 0,
    compounding: 'yearly',
    presentValue: 10_000,
    futureValue: 0,
    sourceField: 'presentValue',
    currency: 'PKR',
  });
  assert.ok(res);
  assert.ok(Math.abs(res.futureValue - 12_100) < 1e-6);
  assert.equal(res.formattedFutureValue, '12,100.00');
}

{
  const res = calculateTimeValueOfMoney({
    interestRatePercent: 10,
    years: 2,
    months: 0,
    compounding: 'yearly',
    presentValue: 0,
    futureValue: 12_100,
    sourceField: 'futureValue',
    currency: 'PKR',
  });
  assert.ok(res);
  assert.ok(Math.abs(res.presentValue - 10_000) < 1e-6);
}

{
  const zeroRate = calculateFutureValue(10_000, 0, 5, 12);
  assert.equal(zeroRate, 10_000);
  const zeroTerm = calculateFutureValue(10_000, 10, 0, 12);
  assert.equal(zeroTerm, 10_000);
}

{
  assert.equal(calculateFutureValue(10_000, -200, 1, 1), null);
  assert.equal(calculatePresentValue(-1, 10, 1, 1), null);
  assert.equal(
    calculateTimeValueOfMoney({
      interestRatePercent: Number.NaN,
      years: 2,
      months: 0,
      compounding: 'yearly',
      presentValue: 10_000,
      futureValue: 0,
      sourceField: 'presentValue',
      currency: 'PKR',
    }),
    null
  );
}

{
  const v = validateTimeValueOfMoneyInput(createDefaultInput());
  assert.equal(v.isValid, true);
  assert.ok(v.result != null);
  assert.ok(Math.abs(v.result!.futureValue - 12_100) < 1e-6);
}

{
  const bad = validateTimeValueOfMoneyInput({
    ...createDefaultInput(),
    presentValue: '-1',
  });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.presentValue);
}

{
  const worked = calculateTimeValueOfMoney({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  assert.equal(worked.presentValue, WORKED_EXAMPLE.outputs.presentValue);
  assert.ok(
    Math.abs(worked.futureValue - WORKED_EXAMPLE.outputs.futureValue) < 1e-6,
  );
  assert.equal(worked.termYears, WORKED_EXAMPLE.outputs.termYears);
  assert.equal(worked.compoundsPerYear, WORKED_EXAMPLE.outputs.compoundsPerYear);
  assert.equal(
    worked.formattedPresentValue,
    WORKED_EXAMPLE.outputs.formattedPresentValue,
  );
  assert.equal(
    worked.formattedFutureValue,
    WORKED_EXAMPLE.outputs.formattedFutureValue,
  );
}

console.log('time-value-of-money calculation.test ok');
