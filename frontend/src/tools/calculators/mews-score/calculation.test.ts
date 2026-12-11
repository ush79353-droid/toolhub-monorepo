import assert from 'node:assert/strict';
import {
  calculateMewsScore,
  scoreAvpu,
  scoreHr,
  scoreRr,
  scoreSbp,
  scoreTempC,
  scoreUrine,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(scoreSbp(70), 3);
assert.equal(scoreSbp(71), 2);
assert.equal(scoreSbp(100), 1);
assert.equal(scoreSbp(101), 0);
assert.equal(scoreSbp(199), 0);
assert.equal(scoreSbp(200), 2);

assert.equal(scoreHr(40), 2);
assert.equal(scoreHr(41), 1);
assert.equal(scoreHr(100), 0);
assert.equal(scoreHr(101), 1);
assert.equal(scoreHr(129), 2);
assert.equal(scoreHr(130), 3);

assert.equal(scoreRr(8), 2);
assert.equal(scoreRr(9), 0);
assert.equal(scoreRr(15), 1);
assert.equal(scoreRr(21), 2);
assert.equal(scoreRr(30), 3);

assert.equal(scoreTempC(35), 2);
assert.equal(scoreTempC(35.1), 1);
assert.equal(scoreTempC(37), 0);
assert.equal(scoreTempC(38.1), 1);
assert.equal(scoreTempC(38.6), 2);

assert.equal(scoreUrine('normal'), 0);
assert.equal(scoreUrine('reduced'), 2);
assert.equal(scoreUrine('none'), 3);

assert.equal(scoreAvpu('alert'), 0);
assert.equal(scoreAvpu('unresponsive'), 3);

{
  const normal = calculateMewsScore({
    sbp: 120,
    hr: 80,
    tempC: 37,
    rr: 12,
    urine: 'normal',
    avpu: 'alert',
  });
  assert.equal(normal.total, 0);

  const voice = calculateMewsScore({
    sbp: 120,
    hr: 80,
    tempC: 37,
    rr: 12,
    urine: 'normal',
    avpu: 'voice',
  });
  assert.equal(voice.total, 1);
}

{
  const example = calculateMewsScore(WORKED_EXAMPLE.inputs);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.components.sbp, WORKED_EXAMPLE.outputs.components.sbp);
  assert.equal(example.components.hr, WORKED_EXAMPLE.outputs.components.hr);
  assert.equal(example.components.temp, WORKED_EXAMPLE.outputs.components.temp);
  assert.equal(example.components.rr, WORKED_EXAMPLE.outputs.components.rr);
  assert.equal(example.components.urine, WORKED_EXAMPLE.outputs.components.urine);
  assert.equal(example.components.avpu, WORKED_EXAMPLE.outputs.components.avpu);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('mews-score calculation.test.ts: ok');
