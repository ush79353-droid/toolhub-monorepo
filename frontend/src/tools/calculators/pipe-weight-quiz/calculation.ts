/**
 * Pipe weight basics quiz (Omni Construction Pipe Weight Quiz).
 *
 * Seven MCQs; score /7 only when all answered.
 * Correct keys verified against hollow-cylinder physics and Omni density order.
 */

import type { PipeWeightQuizResult } from './types';

export const SOURCE_NOTE =
  'Educational quiz adapted from Omni Calculator pipe-weight learning content.';

export const DISCLAIMER =
  'Informational quiz only. Not a substitute for piping engineering study.';

export interface QuizQuestion {
  id: number;
  prompt: string;
  choices: readonly string[];
  correct: string;
  explanation: string;
}

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 1,
    prompt: 'Which factors directly affect the weight of a pipe?',
    choices: [
      'Pipe length and color',
      'Pipe material density and volume',
      'Pipe diameter only',
    ],
    correct: 'Pipe material density and volume',
    explanation:
      'Weight = density × volume of pipe material (and scales with length).',
  },
  {
    id: 2,
    prompt:
      'Two pipes have the same outer diameter and length, but one weighs more. What is the most likely reason?',
    choices: [
      'The heavier pipe has thicker walls',
      'The heavier pipe is shorter',
      'The heavier pipe has a lower density',
    ],
    correct: 'The heavier pipe has thicker walls',
    explanation:
      'Thicker walls increase material volume when outer diameter is fixed.',
  },
  {
    id: 3,
    prompt: 'What does “pipe weight per foot” (or per meter) represent?',
    choices: [
      'The total weight of the pipe',
      'The weight of one unit of pipe length',
      'The density of the pipe material',
    ],
    correct: 'The weight of one unit of pipe length',
    explanation:
      'Linear density (kg/m or lb/ft) is mass per unit length of pipe.',
  },
  {
    id: 4,
    prompt:
      'You increase the pipe length, keeping all other values the same. What happens to the pipe weight?',
    choices: [
      'It stays the same',
      'It decreases',
      'It increases proportionally',
    ],
    correct: 'It increases proportionally',
    explanation:
      'Hollow-cylinder volume and mass scale linearly with length.',
  },
  {
    id: 5,
    prompt: 'Which formula represents the volume of material in a hollow pipe?',
    choices: [
      'π × (Do − Di) × L',
      'π × [(Do/2)² − (Di/2)²] × L',
      'π × (Do² − Di²)',
    ],
    correct: 'π × [(Do/2)² − (Di/2)²] × L',
    explanation:
      'Subtract the inner cylinder area from the outer, then multiply by length.',
  },
  {
    id: 6,
    prompt: 'Which material listed below has the lowest density?',
    choices: ['Steel', 'Aluminum', 'PVC'],
    correct: 'PVC',
    explanation:
      'PVC (~1.4 g/cm³) is lighter than aluminum (~2.7) and steel (~7.8).',
  },
  {
    id: 7,
    prompt: 'Why is linear density useful in real projects?',
    choices: [
      'Because pipes are usually ordered by weight',
      'Because pipes often come in many different lengths',
      'Because density depends on pipe length',
    ],
    correct: 'Because pipes often come in many different lengths',
    explanation:
      'Knowing kg/m (or lb/ft) lets you scale total weight for any cut length.',
  },
] as const;

export function scoreQuiz(answers: (string | null)[]): PipeWeightQuizResult {
  let score = 0;
  for (let i = 0; i < QUIZ_QUESTIONS.length; i++) {
    if (answers[i] === QUIZ_QUESTIONS[i].correct) score += 1;
  }
  const allAnswered = answers.every((a) => a !== null && a !== '');
  return {
    score,
    total: QUIZ_QUESTIONS.length,
    allAnswered,
    interpretation: allAnswered
      ? `Score ${score} / ${QUIZ_QUESTIONS.length}.`
      : 'Answer every question before the score is shown.',
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
