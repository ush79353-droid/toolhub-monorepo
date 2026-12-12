import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  appendDecision,
  calculateDecisionStatistics,
  createDecisionEntry,
  emptyResult,
  formatCopyAnswer,
  formatDecision,
  generateYesOrNo,
  limitDecisionHistory,
  type RandomBitSource,
} from './calculation';
import { MAX_HISTORY } from './types';
import { WORKED_EXAMPLE } from './worked-example';
import { validateQuestion } from './validation';

describe('yes-or-no', () => {
  it('returns only YES or NO from mocked bits', () => {
    assert.equal(generateYesOrNo(() => 0), 'YES');
    assert.equal(generateYesOrNo(() => 1), 'NO');
  });

  it('allows consecutive identical answers', () => {
    const alwaysYes: RandomBitSource = () => 0;
    assert.equal(generateYesOrNo(alwaysYes), 'YES');
    assert.equal(generateYesOrNo(alwaysYes), 'YES');
    assert.equal(generateYesOrNo(alwaysYes), 'YES');
  });

  it('does not depend on question wording', () => {
    const bit: RandomBitSource = () => 1;
    assert.equal(generateYesOrNo(bit), 'NO');
    // Question is not an argument — independence is structural
    assert.equal(generateYesOrNo(bit), 'NO');
  });

  it('does not force alternation', () => {
    let i = 0;
    const seq: RandomBitSource = () => ((i++ % 2 === 0 ? 0 : 0) as 0 | 1);
    assert.deepEqual(
      [generateYesOrNo(seq), generateYesOrNo(seq), generateYesOrNo(seq)],
      ['YES', 'YES', 'YES']
    );
  });

  it('both results are possible with alternating bits', () => {
    let i = 0;
    const alt: RandomBitSource = () => ((i++ & 1) === 0 ? 0 : 1);
    const a = generateYesOrNo(alt);
    const b = generateYesOrNo(alt);
    assert.notEqual(a, b);
    assert.ok(a === 'YES' || a === 'NO');
    assert.ok(b === 'YES' || b === 'NO');
  });

  it('statistics update correctly and avoid divide-by-zero', () => {
    const empty = calculateDecisionStatistics([]);
    assert.equal(empty.total, 0);
    assert.equal(empty.yesPercentage, 0);
    assert.equal(empty.noPercentage, 0);

    const h = [
      createDecisionEntry('a', 'YES', 1),
      createDecisionEntry('b', 'NO', 2),
      createDecisionEntry('', 'YES', 3),
    ];
    const s = calculateDecisionStatistics(h);
    assert.equal(s.total, 3);
    assert.equal(s.yesCount, 2);
    assert.equal(s.noCount, 1);
    assert.equal(s.yesPercentage, 66.67);
    assert.equal(s.noPercentage, 33.33);
  });

  it('appendDecision prepends and caps history', () => {
    let state = emptyResult();
    state = appendDecision(state, 'Q1', 'YES');
    state = appendDecision(state, 'Q2', 'NO');
    assert.equal(state.currentAnswer, 'NO');
    assert.equal(state.history[0]!.answer, 'NO');
    assert.equal(state.history[0]!.question, 'Q2');
    assert.equal(state.stats.total, 2);

    for (let n = 0; n < MAX_HISTORY + 10; n++) {
      state = appendDecision(state, `q${n}`, n % 2 === 0 ? 'YES' : 'NO');
    }
    assert.equal(state.history.length, MAX_HISTORY);
    assert.equal(limitDecisionHistory(state.history).length, MAX_HISTORY);
  });

  it('format helpers', () => {
    assert.equal(formatDecision('YES'), 'YES!');
    assert.equal(formatCopyAnswer('', 'YES'), 'YES!');
    assert.equal(
      formatCopyAnswer('Should I?', 'NO'),
      'Question: Should I?\nAnswer: NO!'
    );
  });

  it('validateQuestion rejects oversized text', () => {
    assert.deepEqual(validateQuestion('ok'), {});
    assert.ok(validateQuestion('x'.repeat(501)).question);
  });

  it('live crypto source returns YES or NO', () => {
    const a = generateYesOrNo();
    assert.ok(a === 'YES' || a === 'NO');
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const answer = generateYesOrNo(
      () => WORKED_EXAMPLE.inputs.bit as 0 | 1,
    );
    assert.equal(answer, WORKED_EXAMPLE.outputs.answer);
    const state = appendDecision(
      emptyResult(),
      WORKED_EXAMPLE.inputs.question,
      answer,
    );
    assert.equal(state.stats.total, WORKED_EXAMPLE.outputs.stats.total);
    assert.equal(state.stats.yesCount, WORKED_EXAMPLE.outputs.stats.yesCount);
    assert.equal(state.stats.noCount, WORKED_EXAMPLE.outputs.stats.noCount);
    assert.equal(
      state.stats.yesPercentage,
      WORKED_EXAMPLE.outputs.stats.yesPercentage,
    );
    assert.equal(
      state.stats.noPercentage,
      WORKED_EXAMPLE.outputs.stats.noPercentage,
    );
  });
});
