/**
 * Independent mathematical fixtures for Vertical Exaggeration Calculator.
 * Run: npx tsx src/tools/calculators/vertical-exaggeration/calculation.test.ts
 */

import {
  classifyVe,
  parseMapScale,
  verticalExaggeration,
} from './calculation';
import {
  applyVerticalExaggerationEdit,
  evaluateVerticalExaggeration,
} from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(
  actual: number,
  expected: number,
  tol: number,
  label: string,
): void {
  assert(
    Number.isFinite(actual) && Math.abs(actual - expected) <= tol,
    `${label}: expected ~${expected}, got ${actual}`,
  );
}

// TEST 1 — standard exaggeration 1/200 over 1/4000
{
  const vs = parseMapScale('1/200')!;
  const hs = parseMapScale('1/4000')!;
  approx(vs.value, 0.005, 1e-12, 'VS');
  approx(hs.value, 0.00025, 1e-12, 'HS');
  approx(verticalExaggeration(vs.value, hs.value), 20, 1e-12, 'VE 20');
}

// TEST 2 — no exaggeration
{
  approx(
    verticalExaggeration(
      parseMapScale('1/1000')!.value,
      parseMapScale('1/1000')!.value,
    ),
    1,
    1e-12,
    'VE 1',
  );
  assert(classifyVe(1) === 'equal', 'equal kind');
}

// TEST 3 — compression
{
  approx(
    verticalExaggeration(
      parseMapScale('1/2000')!.value,
      parseMapScale('1/1000')!.value,
    ),
    0.5,
    1e-12,
    'VE 0.5',
  );
  assert(classifyVe(0.5) === 'compression', 'compression kind');
}

// TEST 4 — decimal input
{
  approx(
    verticalExaggeration(
      parseMapScale('0.005')!.value,
      parseMapScale('0.001')!.value,
    ),
    5,
    1e-12,
    'VE 5',
  );
}

// TEST 5 — fraction parsing
{
  approx(parseMapScale('1/200')!.value, 0.005, 1e-12, '1/200');
  approx(parseMapScale('1/400')!.value, 0.0025, 1e-12, '1/400');
  approx(parseMapScale('1/1000')!.value, 0.001, 1e-12, '1/1000');
  approx(parseMapScale('1/4000')!.value, 0.00025, 1e-12, '1/4000');
  approx(parseMapScale('1:250000')!.value, 1 / 250000, 1e-15, '1:250000');
}

// TEST 6 — denominator-only
{
  const p = parseMapScale('200')!;
  assert(p.form === 'denominator', 'den form');
  approx(p.value, 0.005, 1e-12, '200 → 1/200');
  assert(p.numerator === 1 && p.denominator === 200, '1/200 parts');
}

// TEST 7 — invalid
{
  assert(parseMapScale('') == null, 'empty');
  assert(parseMapScale('1/0') == null, 'zero den');
  assert(parseMapScale('-1/200') == null, 'neg');
  assert(parseMapScale('1/200/3') == null, 'multi');
  assert(parseMapScale('abc') == null, 'alpha');
  assert(parseMapScale('0') == null, 'zero');
  assert(
    evaluateVerticalExaggeration(
      applyVerticalExaggerationEdit(createDefaultInput(), {
        verticalScale: '1/0',
      }),
    ).result == null,
    'eval reject',
  );
}

// TEST 8 — dynamic updates
{
  const base = evaluateVerticalExaggeration(createDefaultInput());
  assert(base.result != null && base.result.ve === 20, 'default 20×');
  const next = evaluateVerticalExaggeration(
    applyVerticalExaggerationEdit(createDefaultInput(), {
      horizontalScale: '1/200',
    }),
  );
  assert(next.result != null && next.result.ve === 1, 'updated to 1');
}

// TEST 9 — interpretation kinds
{
  assert(classifyVe(20) === 'exaggeration', '>1');
  assert(classifyVe(1) === 'equal', '=1');
  assert(classifyVe(0.5) === 'compression', '<1');
  assert(classifyVe(1 + 1e-12) === 'equal', 'tol equal');
}

// TEST 10 — checkbox does not change math
{
  const a = evaluateVerticalExaggeration(createDefaultInput());
  const b = evaluateVerticalExaggeration(
    applyVerticalExaggerationEdit(createDefaultInput(), {
      showScaleDetails: true,
    }),
  );
  assert(a.result != null && b.result != null, 'both');
  assert(a.result!.ve === b.result!.ve, 'same VE');
}

{
  const vs = parseMapScale(WORKED_EXAMPLE.inputs.verticalScale)!;
  const hs = parseMapScale(WORKED_EXAMPLE.inputs.horizontalScale)!;
  const worked = evaluateVerticalExaggeration({
    ...createDefaultInput(),
    verticalScale: WORKED_EXAMPLE.inputs.verticalScale,
    horizontalScale: WORKED_EXAMPLE.inputs.horizontalScale,
  }).result!;
  assert(worked.ve === WORKED_EXAMPLE.outputs.ve, 'worked ve');
  assert(worked.veLabel === WORKED_EXAMPLE.outputs.veLabel, 'worked label');
  assert(worked.kind === WORKED_EXAMPLE.outputs.kind, 'worked kind');
  assert(
    verticalExaggeration(vs.value, hs.value) === WORKED_EXAMPLE.outputs.ve,
    'engine path',
  );
}

console.log('vertical-exaggeration calculation.test.ts: all fixtures passed');
