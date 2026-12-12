import assert from 'node:assert/strict';
import {
  addDaysToIsoDate,
  ANXIETY_PEAK_DAYS,
  calculateSmokingRecovery,
  diabetesOffsetYears,
  HEART_DISEASE_YEARS,
  HEART_RATE_DROP_DAYS,
  intensityFactor,
  jhaLifeYearsGained,
  LUNG_CANCER_HALF_YEARS,
  packYears,
  PANCREATIC_CANCER_YEARS,
  SYMPTOMS_DIMINISH_DAYS,
  SYMPTOMS_DISAPPEAR_DAYS,
  TOOTH_LOSS_DROPS_YEARS,
  TOOTH_LOSS_LOWER_YEARS,
} from './calculation';
import type { SmokingRecoveryInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const screenshotQuit = '2026-11-26';

const base: SmokingRecoveryInput = {
  countryCode: 'US',
  sex: 'female',
  ageRaw: '40',
  cigarettesPerDayRaw: '20',
  yearsSmokedRaw: '20',
  quitDateIso: screenshotQuit,
};

const r = calculateSmokingRecovery(base);
assert.ok(r, 'screenshot fixture calculates');
assert.equal(r.heartRateDropIso, addDaysToIsoDate(screenshotQuit, HEART_RATE_DROP_DAYS));
assert.equal(r.anxietyPeakIso, '2026-11-28');
assert.equal(r.symptomsDiminishIso, '2026-12-09');
assert.equal(r.symptomsDisappearIso, '2026-12-23');
assert.equal(r.lungCancerHalfYear, 2026 + LUNG_CANCER_HALF_YEARS);
assert.equal(r.heartDiseaseYear, 2026 + HEART_DISEASE_YEARS);
assert.equal(r.pancreaticCancerYear, 2026 + PANCREATIC_CANCER_YEARS);
assert.equal(r.diabetesRiskYear, 2026 + diabetesOffsetYears('female'));
assert.equal(r.toothLossLowerYear, 2026 + TOOTH_LOSS_LOWER_YEARS);
assert.equal(r.toothLossDropsYear, 2026 + TOOTH_LOSS_DROPS_YEARS);
assert.equal(r.anxietyPeakIso, addDaysToIsoDate(screenshotQuit, ANXIETY_PEAK_DAYS));
assert.equal(
  r.symptomsDiminishIso,
  addDaysToIsoDate(screenshotQuit, SYMPTOMS_DIMINISH_DAYS),
);
assert.equal(
  r.symptomsDisappearIso,
  addDaysToIsoDate(screenshotQuit, SYMPTOMS_DISAPPEAR_DAYS),
);

assert.ok(r.lifeGain, 'US country unlocks life gain');
assert.equal(jhaLifeYearsGained(40), 9);
assert.equal(packYears(20, 20), 20);
assert.equal(intensityFactor(20), 1);
assert.equal(r.lifeGain.totalYears, 9);

const noCountry = calculateSmokingRecovery({ ...base, countryCode: '' });
assert.ok(noCountry);
assert.equal(noCountry.lifeGain, null);
assert.equal(noCountry.lifeGainUnavailableReason, 'missing_country');
assert.equal(noCountry.anxietyPeakIso, '2026-11-28');
assert.equal(noCountry.lungCancerHalfYear, 2036);

const male = calculateSmokingRecovery({ ...base, sex: 'male' });
assert.ok(male);
assert.equal(male.diabetesRiskYear, 2036);

const leap = calculateSmokingRecovery({
  ...base,
  quitDateIso: '2024-02-28',
});
assert.ok(leap);
assert.equal(leap.anxietyPeakIso, '2024-03-01');
assert.equal(addDaysToIsoDate('2024-02-28', 1), '2024-02-29');

{
  const we = calculateSmokingRecovery({ ...WORKED_EXAMPLE.inputs });
  assert.ok(we);
  assert.equal(we.packYears, WORKED_EXAMPLE.outputs.packYears);
  assert.ok(we.lifeGain);
  assert.equal(we.lifeGain.totalYears, WORKED_EXAMPLE.outputs.lifeGainTotalYears);
  assert.ok(
    Math.abs((we.countryLifeExpectancy ?? 0) - WORKED_EXAMPLE.outputs.countryLifeExpectancy) < 1e-6,
  );
  assert.equal(we.heartRateDropIso, WORKED_EXAMPLE.outputs.heartRateDropIso);
  assert.equal(we.anxietyPeakIso, WORKED_EXAMPLE.outputs.anxietyPeakIso);
  assert.equal(we.symptomsDiminishIso, WORKED_EXAMPLE.outputs.symptomsDiminishIso);
  assert.equal(we.symptomsDisappearIso, WORKED_EXAMPLE.outputs.symptomsDisappearIso);
  assert.equal(we.lungCancerHalfYear, WORKED_EXAMPLE.outputs.lungCancerHalfYear);
  assert.equal(we.heartDiseaseYear, WORKED_EXAMPLE.outputs.heartDiseaseYear);
  assert.equal(we.pancreaticCancerYear, WORKED_EXAMPLE.outputs.pancreaticCancerYear);
  assert.equal(we.diabetesRiskYear, WORKED_EXAMPLE.outputs.diabetesRiskYear);
  assert.equal(we.toothLossLowerYear, WORKED_EXAMPLE.outputs.toothLossLowerYear);
  assert.equal(we.toothLossDropsYear, WORKED_EXAMPLE.outputs.toothLossDropsYear);
}

console.log('smoking-recovery calculation.test.ts: ok');
