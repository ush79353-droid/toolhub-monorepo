import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateQuizResult,
  scoreQuizAnswers,
} from './calculation';
import { QUIZ_QUESTIONS } from './questions';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('quiz-cat-age', () => {
  it('incomplete quiz has null score', () => {
    const r = calculateQuizResult(createDefaultInput());
    assert.equal(r.complete, false);
    assert.equal(r.score, null);
  });

  it('all correct → 5/5', () => {
    const answers = Object.fromEntries(
      QUIZ_QUESTIONS.map((q) => [q.id, q.correctAnswer]),
    ) as ReturnType<typeof createDefaultInput>['answers'];
    assert.equal(scoreQuizAnswers(answers), 5);
    const r = calculateQuizResult({ answers, showExplanations: true });
    assert.equal(r.formattedScore, '5/5');
  });

  it('3-year-old cat question correct is 28-year-old young adult', () => {
    const q2 = QUIZ_QUESTIONS.find((q) => q.id === 'q2');
    assert.equal(q2?.correctAnswer, 'B');
  });
});

{
  const example = calculateQuizResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.complete, WORKED_EXAMPLE.outputs.complete);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.maxScore, WORKED_EXAMPLE.outputs.maxScore);
  assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
}
