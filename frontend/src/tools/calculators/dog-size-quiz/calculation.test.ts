import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogSizeQuiz, scoreQuizAnswers } from './calculation';
import { DOG_SIZE_QUIZ_QUESTIONS } from './questions';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('dog-size-quiz', () => {
  it('scores null until all five answers are set', () => {
    const r = calculateDogSizeQuiz(createDefaultInput());
    assert.equal(r.complete, false);
    assert.equal(r.score, null);
    assert.equal(r.formattedScore, '/5');
  });

  it('scores 5/5 when all correct', () => {
    const input = createDefaultInput();
    for (const q of DOG_SIZE_QUIZ_QUESTIONS) {
      input.answers[q.id] = q.correctAnswer;
    }
    const r = calculateDogSizeQuiz(input);
    assert.equal(r.complete, true);
    assert.equal(r.score, 5);
    assert.equal(scoreQuizAnswers(input.answers), 5);
  });

  it('Omni answer key C/B/C/B/A', () => {
    assert.equal(DOG_SIZE_QUIZ_QUESTIONS[0]!.correctAnswer, 'C');
    assert.equal(DOG_SIZE_QUIZ_QUESTIONS[1]!.correctAnswer, 'B');
    assert.equal(DOG_SIZE_QUIZ_QUESTIONS[2]!.correctAnswer, 'C');
    assert.equal(DOG_SIZE_QUIZ_QUESTIONS[3]!.correctAnswer, 'B');
    assert.equal(DOG_SIZE_QUIZ_QUESTIONS[4]!.correctAnswer, 'A');
  });
});

const example = calculateDogSizeQuiz(WORKED_EXAMPLE.inputs);
assert.equal(example.complete, WORKED_EXAMPLE.outputs.complete);
assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
assert.equal(example.maxScore, WORKED_EXAMPLE.outputs.maxScore);
assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);
