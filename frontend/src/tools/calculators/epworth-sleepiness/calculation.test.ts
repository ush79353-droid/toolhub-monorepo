import assert from 'node:assert/strict';
import {
  bandForTotal,
  calculateEpworth,
  pointsFromAnswer,
} from './calculation';
import type { EpworthAnswer, EpworthInput } from './types';
import { createDefaultInput } from './types';
import { validateEpworthInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function fill(score: EpworthAnswer): EpworthInput {
  const base = createDefaultInput();
  return {
    reading: score,
    watchingTv: score,
    publicPlace: score,
    passenger: score,
    lyingDown: score,
    talking: score,
    afterLunch: score,
    inTraffic: score,
  };
}

assert.equal(pointsFromAnswer(''), null);
assert.equal(pointsFromAnswer('0'), 0);
assert.equal(pointsFromAnswer('3'), 3);

assert.equal(bandForTotal(0).bandId, 'lowerNormal');
assert.equal(bandForTotal(5).bandId, 'lowerNormal');
assert.equal(bandForTotal(6).bandId, 'higherNormal');
assert.equal(bandForTotal(10).bandId, 'higherNormal');
assert.equal(bandForTotal(11).bandId, 'mildExcessive');
assert.equal(bandForTotal(12).bandId, 'mildExcessive');
assert.equal(bandForTotal(13).bandId, 'moderateExcessive');
assert.equal(bandForTotal(15).bandId, 'moderateExcessive');
assert.equal(bandForTotal(16).bandId, 'severeExcessive');
assert.equal(bandForTotal(24).bandId, 'severeExcessive');

assert.equal(calculateEpworth(createDefaultInput()), null);

const allZero = calculateEpworth(fill('0'));
assert.ok(allZero);
assert.equal(allZero.total, 0);
assert.equal(allZero.bandId, 'lowerNormal');

const allThree = calculateEpworth(fill('3'));
assert.ok(allThree);
assert.equal(allThree.total, 24);
assert.equal(allThree.bandId, 'severeExcessive');

const mixed: EpworthInput = {
  reading: '1',
  watchingTv: '2',
  publicPlace: '0',
  passenger: '3',
  lyingDown: '1',
  talking: '0',
  afterLunch: '2',
  inTraffic: '1',
};
const mixedResult = calculateEpworth(mixed);
assert.ok(mixedResult);
assert.equal(mixedResult.total, 10);
assert.equal(mixedResult.bandId, 'higherNormal');

const partial = validateEpworthInput({
  ...createDefaultInput(),
  reading: '2',
  watchingTv: '1',
});
assert.equal(partial.isValid, false);
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 2);

const complete = validateEpworthInput(fill('2'));
assert.equal(complete.isValid, true);
assert.equal(complete.result?.total, 16);
assert.equal(complete.result?.bandId, 'severeExcessive');

// Worked example lock (SEO)
{
  const r = calculateEpworth({ ...WORKED_EXAMPLE.inputs })!;
  assert.equal(r.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r.bandId, WORKED_EXAMPLE.outputs.bandId);
  assert.equal(r.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('epworth-sleepiness calculation.test.ts: ok');
