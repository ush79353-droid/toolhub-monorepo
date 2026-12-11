/**
 * Self-check: Height Percentile (WHO LHFA 0–60 mo).
 * Run: npx tsx src/tools/calculators/height-percentile/calculation.test.ts
 */

import {
  WHO_LHFA_LMS_BOYS,
  WHO_LHFA_LMS_GIRLS,
} from './datasets';
import {
  WHO_LHFA_LMS_BOYS as BABY_BOYS,
  WHO_LHFA_LMS_GIRLS as BABY_GIRLS,
} from '../baby-percentile/datasets';
import {
  buildWhoChartCurves,
  calculateHeightPercentile,
  heightToCm,
  lookupWhoLhfaLms,
  measurementModeForAge,
} from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateHeightPercentileInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, tol = 1e-6): boolean {
  return Math.abs(a - b) <= tol;
}

let testCount = 0;
function check(cond: unknown, msg: string): void {
  testCount += 1;
  assert(cond, msg);
}

check(WHO_LHFA_LMS_BOYS.length === 61, 'boys table length');
check(WHO_LHFA_LMS_GIRLS.length === 61, 'girls table length');

for (let i = 0; i <= 24; i += 1) {
  check(
    nearly(WHO_LHFA_LMS_BOYS[i]!.M, BABY_BOYS[i]!.M),
    `boy M month ${i}`,
  );
  check(
    nearly(WHO_LHFA_LMS_GIRLS[i]!.M, BABY_GIRLS[i]!.M),
    `girl M month ${i}`,
  );
}

check(nearly(WHO_LHFA_LMS_BOYS[0]!.M, 49.8842), 'boy birth M');
check(nearly(WHO_LHFA_LMS_GIRLS[12]!.M, 74.015), 'girl 12mo M');
check(nearly(WHO_LHFA_LMS_BOYS[60]!.M, 109.9638), 'boy 60mo M');

check(measurementModeForAge(23.9) === 'length', '23.9 length');
check(measurementModeForAge(24) === 'height', '24 height');
check(measurementModeForAge(36) === 'height', '36 height');

const med = calculateHeightPercentile({
  ageMonths: 12,
  sex: 'girl',
  heightCm: WHO_LHFA_LMS_GIRLS[12]!.M,
});
check(nearly(med.percentile, 50, 0.2), `median ~50 got ${med.percentile}`);
check(med.measurementMode === 'length', '12mo length mode');

const med24 = calculateHeightPercentile({
  ageMonths: 24,
  sex: 'boy',
  heightCm: WHO_LHFA_LMS_BOYS[24]!.M,
});
check(nearly(med24.percentile, 50, 0.2), '24mo median ~50');
check(med24.measurementMode === 'height', '24mo height mode');

const example = validateHeightPercentileInput(createExampleInput());
check(example.isValid && example.result, 'example valid');
check(nearly(example.result!.percentile, 50, 0.2), 'example ~50th');

const empty = validateHeightPercentileInput(createDefaultInput());
check(empty.isValid && empty.result === null, 'blank → no result');

const over = validateHeightPercentileInput({
  ...createDefaultInput(),
  age: '61',
  ageUnit: 'mos',
  height: '80',
});
check(!over.isValid && over.errors.age, 'age 61 rejected');

const cm = validateHeightPercentileInput({
  age: '6',
  ageUnit: 'mos',
  sex: 'boy',
  height: '67.6236',
  heightUnit: 'cm',
});
const inch = validateHeightPercentileInput({
  age: '6',
  ageUnit: 'mos',
  sex: 'boy',
  height: String(67.6236 / 2.54),
  heightUnit: 'in',
});
check(cm.result && inch.result, 'unit results');
check(
  nearly(cm.result!.percentile, inch.result!.percentile, 0.05),
  'cm/in parity',
);

const curves = buildWhoChartCurves('girl');
check(curves.length === 5, 'chart curve count');
check(curves[2]!.percentile === 50, '50th curve');
check(curves[2]!.points.length === 61, '61 age points');

const lms24 = lookupWhoLhfaLms(24, 'boy');
check(nearly(lms24.M, WHO_LHFA_LMS_BOYS[24]!.M), 'interp exact month');

check(nearly(heightToCm(40, 'in'), 101.6), 'in→cm');

// Omni article example: ~14 mo boy 78 cm → between 50th and 75th (educational fixture)
const omni = calculateHeightPercentile({
  ageMonths: 14,
  sex: 'boy',
  heightCm: 78,
});
check(omni.percentile > 48 && omni.percentile < 85, `14mo boy 78cm pct ${omni.percentile}`);

{
  const worked = calculateHeightPercentile({
    ageMonths: WORKED_EXAMPLE.inputs.ageMonths,
    sex: WORKED_EXAMPLE.inputs.sex,
    heightCm: WORKED_EXAMPLE.inputs.heightCm,
  });
  check(worked.measurementMode === WORKED_EXAMPLE.outputs.measurementMode, 'worked mode');
  check(worked.zScore === WORKED_EXAMPLE.outputs.zScore, 'worked z');
  check(
    nearly(worked.percentile, WORKED_EXAMPLE.outputs.percentile),
    'worked percentile',
  );
  check(
    nearly(worked.medianHeightCm, WORKED_EXAMPLE.outputs.medianHeightCm),
    'worked median',
  );
  check(
    worked.formattedHeightCm === WORKED_EXAMPLE.outputs.formattedHeightCm,
    'worked formatted height',
  );
  check(
    worked.formattedZScore === WORKED_EXAMPLE.outputs.formattedZScore,
    'worked formatted z',
  );
  check(
    worked.formattedPercentile === WORKED_EXAMPLE.outputs.formattedPercentile,
    'worked formatted pct',
  );
  check(
    worked.formattedMedian === WORKED_EXAMPLE.outputs.formattedMedian,
    'worked formatted median',
  );
}

console.log(`height-percentile calculation.test.ts: ok (${testCount} checks)`);