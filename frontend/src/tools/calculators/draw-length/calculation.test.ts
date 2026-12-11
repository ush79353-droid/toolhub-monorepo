/**
 * Focused draw-length engine self-check.
 * Run: npx tsx src/tools/calculators/draw-length/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateDrawLength,
  drawLengthFromWingspanCm,
  formatLength,
  fromCm,
  toCm,
  wingspanFromDrawLengthCm,
} from './calculation';
import { createDefaultInput } from './types';
import { validateDrawLengthInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

check(nearly(toCm(1, 'm'), 100), '1 m = 100 cm');
check(nearly(fromCm(100, 'm'), 1), '100 cm = 1 m');
check(nearly(drawLengthFromWingspanCm(toCm(70, 'in')), toCm(28, 'in')), '70→28 in');
check(nearly(wingspanFromDrawLengthCm(toCm(28, 'in')), toCm(70, 'in')), '28→70 in');

const forward = calculateDrawLength({
  wingspanText: '70',
  wingspanUnit: 'in',
  drawLengthText: '',
  drawLengthUnit: 'in',
  lastEdited: 'wingspan',
});
check(forward.formattedDrawLength === '28', 'format 28');

const metric = calculateDrawLength({
  wingspanText: '1',
  wingspanUnit: 'm',
  drawLengthText: '',
  drawLengthUnit: 'cm',
  lastEdited: 'wingspan',
});
check(nearly(metric.drawLengthCm!, 40), '1 m → 40 cm draw');
check(metric.formattedDrawLength === '40', 'display 40 cm');

const blank = calculateDrawLength(createDefaultInput());
check(blank.drawLengthCm === null, 'blank clears');

const invalid = validateDrawLengthInput({
  ...createDefaultInput(),
  wingspanText: 'abc',
  lastEdited: 'wingspan',
});
check(invalid.result === null, 'invalid blocks');

check(formatLength(28) === '28', 'format int');

{
  const wingspanCm = toCm(
    WORKED_EXAMPLE.inputs.wingspan,
    WORKED_EXAMPLE.inputs.wingspanUnit
  );
  const drawLengthCm = drawLengthFromWingspanCm(wingspanCm);
  assert.ok(Math.abs(wingspanCm - WORKED_EXAMPLE.outputs.wingspanCm) < 1e-6);
  assert.ok(
    Math.abs(drawLengthCm - WORKED_EXAMPLE.outputs.drawLengthCm) < 1e-6
  );
  assert.ok(
    Math.abs(
      fromCm(drawLengthCm, WORKED_EXAMPLE.inputs.drawLengthUnit) -
        WORKED_EXAMPLE.outputs.drawLengthIn
    ) < 1e-6
  );
  const r = calculateDrawLength({
    wingspanText: String(WORKED_EXAMPLE.inputs.wingspan),
    wingspanUnit: WORKED_EXAMPLE.inputs.wingspanUnit,
    drawLengthText: '',
    drawLengthUnit: WORKED_EXAMPLE.inputs.drawLengthUnit,
    lastEdited: 'wingspan',
  });
  assert.equal(
    r.formattedDrawLength,
    WORKED_EXAMPLE.outputs.formattedDrawLength
  );
}

console.log('draw-length calculation.test.ts: ok');
