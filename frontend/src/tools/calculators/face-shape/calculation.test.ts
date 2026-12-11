/**
 * Run: cd frontend && npx tsx src/tools/calculators/face-shape/calculation.test.ts
 */
import { calculateFaceShape, classifyFaceShape, toCm } from './calculation';
import type { FaceShapeInput } from './types';
import { validateFaceShapeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const probe: FaceShapeInput = {
    sex: 'unset',
    foreheadText: '13.5',
    foreheadUnit: 'cm',
    cheeksText: '13.5',
    cheeksUnit: 'cm',
    jawlineText: '11.5',
    jawlineUnit: 'cm',
    faceLengthText: '19.5',
    faceLengthUnit: 'cm',
    sharpness: 'somewhat',
  };
  const r = calculateFaceShape(probe);
  assert(r.shapeId === 'heart', `Omni-style probe expected heart, got ${r.shapeId}`);
  assert(r.matchedRule === 1, `expected rule 1, got ${r.matchedRule}`);
}

{
  // Rule 1 threshold: forehead 5% above cheeks with narrow jaw and long face
  const c = classifyFaceShape(14.175, 13.5, 11.5, 19.5, 'somewhat');
  assert(c.shapeId === 'heart' && c.matchedRule === 1, 'explicit rule 1');
}

{
  const r = calculateFaceShape({
    sex: 'unset',
    foreheadText: '0',
    foreheadUnit: 'cm',
    cheeksText: '13',
    cheeksUnit: 'cm',
    jawlineText: '12',
    jawlineUnit: 'cm',
    faceLengthText: '18',
    faceLengthUnit: 'cm',
    sharpness: 'somewhat',
  });
  assert(r.shapeId === null, 'zero forehead');
  assert(r.statusHeadline === 'Invalid measurements', 'invalid headline');
}

{
  const v = validateFaceShapeInput({
    sex: 'unset',
    foreheadText: 'abc',
    foreheadUnit: 'cm',
    cheeksText: '13',
    cheeksUnit: 'cm',
    jawlineText: '12',
    jawlineUnit: 'cm',
    faceLengthText: '18',
    faceLengthUnit: 'cm',
    sharpness: 'somewhat',
  });
  assert(v.errors.foreheadText, 'parse error');
  assert(v.result === null, 'no result on error');
}

{
  const inches = 5;
  const cm = toCm(inches, 'in');
  assert(Math.abs(cm - inches * 2.54) < 1e-9, 'in→cm');
}

{
  const example = calculateFaceShape({
    sex: WORKED_EXAMPLE.inputs.sex,
    foreheadText: WORKED_EXAMPLE.inputs.foreheadText,
    foreheadUnit: WORKED_EXAMPLE.inputs.foreheadUnit,
    cheeksText: WORKED_EXAMPLE.inputs.cheeksText,
    cheeksUnit: WORKED_EXAMPLE.inputs.cheeksUnit,
    jawlineText: WORKED_EXAMPLE.inputs.jawlineText,
    jawlineUnit: WORKED_EXAMPLE.inputs.jawlineUnit,
    faceLengthText: WORKED_EXAMPLE.inputs.faceLengthText,
    faceLengthUnit: WORKED_EXAMPLE.inputs.faceLengthUnit,
    sharpness: WORKED_EXAMPLE.inputs.sharpness,
  });
  assert(example.foreheadCm === WORKED_EXAMPLE.outputs.foreheadCm, 'foreheadCm');
  assert(example.cheeksCm === WORKED_EXAMPLE.outputs.cheeksCm, 'cheeksCm');
  assert(example.jawlineCm === WORKED_EXAMPLE.outputs.jawlineCm, 'jawlineCm');
  assert(example.faceLengthCm === WORKED_EXAMPLE.outputs.faceLengthCm, 'faceLengthCm');
  assert(
    Math.abs((example.rLf ?? NaN) - WORKED_EXAMPLE.outputs.rLf) < 1e-6,
    'rLf',
  );
  assert(example.formattedRLf === WORKED_EXAMPLE.outputs.formattedRLf, 'formattedRLf');
  assert(example.widestZone === WORKED_EXAMPLE.outputs.widestZone, 'widestZone');
  assert(example.shapeId === WORKED_EXAMPLE.outputs.shapeId, 'shapeId');
  assert(example.shapeLabel === WORKED_EXAMPLE.outputs.shapeLabel, 'shapeLabel');
  assert(example.matchedRule === WORKED_EXAMPLE.outputs.matchedRule, 'matchedRule');
  assert(
    example.statusHeadline === WORKED_EXAMPLE.outputs.statusHeadline,
    'statusHeadline',
  );
}

console.log('face-shape calculation.test.ts: ok');
