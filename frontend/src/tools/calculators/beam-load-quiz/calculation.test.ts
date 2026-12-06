import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { QUIZ_QUESTIONS, scoreQuiz } from './calculation';

describe('Beam load quiz', () => {
  it('scores 5/5 for all correct answers', () => {
    const answers = QUIZ_QUESTIONS.map((q) => q.correct);
    const result = scoreQuiz(answers);
    assert.equal(result.score, 5);
    assert.equal(result.allAnswered, true);
  });

  it('scores 0 when answers are wrong or blank', () => {
    const result = scoreQuiz([null, null, null, null, null]);
    assert.equal(result.score, 0);
    assert.equal(result.allAnswered, false);
  });

  it('locked correct keys match prompt', () => {
    assert.equal(QUIZ_QUESTIONS[0].correct, 'The span');
    assert.equal(QUIZ_QUESTIONS[1].correct, 'Pinned and Roller');
    assert.equal(QUIZ_QUESTIONS[3].correct, 'The weight is split equally between both supports');
  });
});
