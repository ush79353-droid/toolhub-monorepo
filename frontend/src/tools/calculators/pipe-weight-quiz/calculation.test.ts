import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { QUIZ_QUESTIONS, scoreQuiz } from './calculation';

describe('pipe-weight-quiz', () => {
  it('scores 7/7 for all correct answers', () => {
    const answers = QUIZ_QUESTIONS.map((q) => q.correct);
    const result = scoreQuiz(answers);
    assert.equal(result.score, 7);
    assert.equal(result.allAnswered, true);
  });

  it('requires all answers for complete score', () => {
    const result = scoreQuiz([null, null, null, null, null, null, null]);
    assert.equal(result.allAnswered, false);
    assert.equal(result.score, 0);
  });

  it('locks hollow-volume and PVC keys', () => {
    assert.equal(
      QUIZ_QUESTIONS[4].correct,
      'π × [(Do/2)² − (Di/2)²] × L',
    );
    assert.equal(QUIZ_QUESTIONS[5].correct, 'PVC');
  });
});
