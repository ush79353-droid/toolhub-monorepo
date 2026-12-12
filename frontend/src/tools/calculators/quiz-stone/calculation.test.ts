import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateQuizResult, scoreQuizAnswers } from './calculation';
import { QUIZ_QUESTIONS } from './questions';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('quiz-stone', () => {
  it('scores null until all five answers are set', () => {
    const input = createDefaultInput();
    const r = calculateQuizResult(input);
    assert.equal(r.complete, false);
    assert.equal(r.score, null);
    assert.equal(r.formattedScore, '/5');
  });

  it('scores 5/5 when all correct answers selected', () => {
    const input = createDefaultInput();
    for (const q of QUIZ_QUESTIONS) {
      input.answers[q.id] = q.correctAnswer;
    }
    const r = calculateQuizResult(input);
    assert.equal(r.complete, true);
    assert.equal(r.score, 5);
    assert.equal(r.formattedScore, '5/5');
    assert.equal(scoreQuizAnswers(input.answers), 5);
  });

  it('key answers match screenshot keys', () => {
    assert.equal(QUIZ_QUESTIONS[0]!.correctAnswer, 'A'); // >100 N/mm²
    assert.equal(QUIZ_QUESTIONS[1]!.correctAnswer, 'B'); // 4 cu in
    assert.equal(QUIZ_QUESTIONS[2]!.correctAnswer, 'C'); // 19
    assert.equal(QUIZ_QUESTIONS[3]!.correctAnswer, 'B'); // sandstone
    assert.equal(QUIZ_QUESTIONS[4]!.correctAnswer, 'A'); // bridges
  });
});

{
  const example = calculateQuizResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.complete, WORKED_EXAMPLE.outputs.complete);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.maxScore, WORKED_EXAMPLE.outputs.maxScore);
  assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
}
