/**
 * Self-check: Head Circumference Percentile (WHO HCFA 0–60, CDC 25–36 mo).
 * Run: npx tsx src/tools/calculators/head-circumference-percentile/calculation.test.ts
 */

import {
  WHO_HCFA_LMS_BOYS,
  WHO_HCFA_LMS_GIRLS,
} from './datasets';
import { CDC_HCAGEINF_ROWS } from './cdc-hcageinf-lms';
import {
  WHO_HCFA_LMS_BOYS as BABY_BOYS,
  WHO_HCFA_LMS_GIRLS as BABY_GIRLS,
} from '../baby-percentile/datasets';
import {
  buildWhoChartCurves,
  calculateHeadCircumferencePercentile,
  headCircToCm,
  lookupWhoHcfaLms,
  selectGrowthStandard,
} from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateHeadCircumferencePercentileInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, tol = 1e-6): boolean {
  return Math.abs(a - b) <= tol;
}

assert(WHO_HCFA_LMS_BOYS.length === 61, 'boys table length');
assert(WHO_HCFA_LMS_GIRLS.length === 61, 'girls table length');
assert(CDC_HCAGEINF_ROWS.length === 76, 'cdc rows');

// 0–24 mo matches baby-percentile HCFA slice
for (let i = 0; i <= 24; i += 1) {
  assert(
    nearly(WHO_HCFA_LMS_BOYS[i]!.M, BABY_BOYS[i]!.M),
    `boy M month ${i}`,
  );
  assert(
    nearly(WHO_HCFA_LMS_GIRLS[i]!.M, BABY_GIRLS[i]!.M),
    `girl M month ${i}`,
  );
}

assert(nearly(WHO_HCFA_LMS_BOYS[0]!.M, 34.4618), 'boy birth M');
assert(nearly(WHO_HCFA_LMS_GIRLS[12]!.M, 44.8965), 'girl 12mo M');
assert(nearly(WHO_HCFA_LMS_BOYS[60]!.M, 50.7375), 'boy 60mo M');

assert(selectGrowthStandard(12) === 'who', '12mo who');
assert(selectGrowthStandard(25) === 'cdc', '25mo cdc');
assert(selectGrowthStandard(40) === 'who', '40mo who');

const med = calculateHeadCircumferencePercentile({
  ageMonths: 12,
  sex: 'girl',
  headCircCm: WHO_HCFA_LMS_GIRLS[12]!.M,
});
assert(nearly(med.percentile, 50, 0.2), `median ~50 got ${med.percentile}`);
assert(med.standard === 'who', '12mo standard');

const cdcBoy30 = CDC_HCAGEINF_ROWS.find(
  (r) => r.sex === 1 && r.agemos === 30.5,
)!;
const cdcMed = calculateHeadCircumferencePercentile({
  ageMonths: 30,
  sex: 'boy',
  headCircCm: cdcBoy30.M,
});
assert(cdcMed.standard === 'cdc', '30mo cdc standard');
assert(nearly(cdcMed.percentile, 50, 0.2), 'cdc median ~50');

const example = validateHeadCircumferencePercentileInput(createExampleInput());
assert(example.isValid && example.result, 'example valid');
assert(nearly(example.result!.percentile, 50, 0.2), 'example ~50th');

const empty = validateHeadCircumferencePercentileInput(createDefaultInput());
assert(empty.isValid && empty.result === null, 'blank → no result');

const over = validateHeadCircumferencePercentileInput({
  ...createDefaultInput(),
  age: '61',
  ageUnit: 'mos',
  headCirc: '40',
});
assert(!over.isValid && over.errors.age, 'age 61 rejected');

const cm = validateHeadCircumferencePercentileInput({
  age: '6',
  ageUnit: 'mos',
  sex: 'boy',
  headCirc: '43.3306',
  headCircUnit: 'cm',
});
const inch = validateHeadCircumferencePercentileInput({
  age: '6',
  ageUnit: 'mos',
  sex: 'boy',
  headCirc: String(43.3306 / 2.54),
  headCircUnit: 'in',
});
assert(cm.result && inch.result, 'unit results');
assert(
  nearly(cm.result!.percentile, inch.result!.percentile, 0.05),
  'cm/in parity',
);

const curves = buildWhoChartCurves('girl');
assert(curves.length === 5, 'chart curve count');
assert(curves[2]!.percentile === 50, '50th curve');
assert(curves[2]!.points.length === 61, '61 age points');

const lms24 = lookupWhoHcfaLms(24, 'boy');
assert(nearly(lms24.M, WHO_HCFA_LMS_BOYS[24]!.M), 'interp exact month');

assert(nearly(headCircToCm(10, 'in'), 25.4), 'in→cm');

{
  const worked = calculateHeadCircumferencePercentile(WORKED_EXAMPLE.inputs);
  assert(worked.zScore === WORKED_EXAMPLE.outputs.zScore, 'worked z');
  assert(
    Math.abs(worked.percentile - WORKED_EXAMPLE.outputs.percentile) < 1e-6,
    'worked percentile',
  );
  assert(
    Math.abs(worked.medianHeadCm - WORKED_EXAMPLE.outputs.medianHeadCm) < 1e-6,
    'worked median',
  );
  assert(worked.standard === WORKED_EXAMPLE.outputs.standard, 'worked standard');
  assert(
    worked.formattedHeadCm === WORKED_EXAMPLE.outputs.formattedHeadCm,
    'worked fmt head',
  );
  assert(
    worked.formattedZScore === WORKED_EXAMPLE.outputs.formattedZScore,
    'worked fmt z',
  );
  assert(
    worked.formattedPercentile === WORKED_EXAMPLE.outputs.formattedPercentile,
    'worked fmt pct',
  );
  assert(
    worked.formattedMedian === WORKED_EXAMPLE.outputs.formattedMedian,
    'worked fmt median',
  );
}

console.log('head-circumference-percentile calculation.test.ts: ok');