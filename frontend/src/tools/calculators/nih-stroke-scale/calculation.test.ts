import assert from 'node:assert/strict';
import { calculateNihss, interpretNihss } from './calculation';
import { createDefaultInput, type NihssInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(interpretNihss(0), 'No stroke symptoms (0)');
assert.equal(interpretNihss(4), 'Minor stroke (1–4)');
assert.equal(interpretNihss(5), 'Moderate stroke (5–15)');
assert.equal(interpretNihss(16), 'Moderate to severe stroke (16–20)');
assert.equal(interpretNihss(21), 'Severe stroke (21–42)');

assert.equal(calculateNihss(createDefaultInput()), null);

const allZero: NihssInput = {
  loc1a: '0',
  loc1b: '0',
  loc1c: '0',
  gaze: '0',
  visual: '0',
  facial: '0',
  armLeft: '0',
  armRight: '0',
  legLeft: '0',
  legRight: '0',
  ataxia: '0',
  sensory: '0',
  language: '0',
  dysarthria: '0',
  extinction: '0',
};
assert.equal(calculateNihss(allZero)?.total, 0);

const allMax: NihssInput = {
  loc1a: '3',
  loc1b: '2',
  loc1c: '2',
  gaze: '2',
  visual: '3',
  facial: '3',
  armLeft: '4',
  armRight: '4',
  legLeft: '4',
  legRight: '4',
  ataxia: '2',
  sensory: '2',
  language: '3',
  dysarthria: '2',
  extinction: '2',
};
assert.equal(calculateNihss(allMax)?.total, 42);

const withUn: NihssInput = { ...allZero, armLeft: 'UN', dysarthria: 'UN' };
assert.equal(calculateNihss(withUn)?.total, 0);

{
  const we = calculateNihss(WORKED_EXAMPLE.inputs);
  assert.ok(we);
  assert.equal(we.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(we.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('nih-stroke-scale calculation.test.ts: ok');
