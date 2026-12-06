/**
 * Beam Balance Challenge quiz scoring.
 *
 * Five multiple-choice questions from the Omni construction beam-load quiz.
 * One point per correct answer.
 */

import type { BeamLoadQuizResult } from './types';

export const SOURCE_NOTE =
  'Educational quiz adapted from Omni Calculator beam-load learning content.';

export const DISCLAIMER =
  'Informational quiz only. Not a substitute for structural engineering study.';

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
    prompt:
      'In construction, what do we call the distance between two supports on a beam?',
    choices: ['The span', 'The height', 'The depth'],
    correct: 'The span',
    explanation:
      'Span is the clear distance between supports along the beam axis.',
  },
  {
    id: 2,
    prompt:
      'In a simply-supported beam, what two types of supports are typically found at the ends?',
    choices: ['Fixed and Roller', 'Two Fixed supports', 'Pinned and Roller'],
    correct: 'Pinned and Roller',
    explanation:
      'A pin (or hinge) and a roller allow rotation while preventing vertical settlement and providing horizontal restraint at one end.',
  },
  {
    id: 3,
    prompt:
      'True or False: A point load is a weight that is concentrated at one specific spot on the beam.',
    choices: ['True', 'False'],
    correct: 'True',
    explanation:
      'Point loads idealize forces applied at a discrete location rather than spread over a length.',
  },
  {
    id: 4,
    prompt:
      'If a beam is simply supported with a load placed exactly in the middle, how is the weight distributed?',
    choices: [
      'The left support carries all the weight',
      'The weight is split equally between both supports',
      'The beam carries the weight without needing the supports',
    ],
    correct: 'The weight is split equally between both supports',
    explanation:
      'For a midspan point load, each support reaction equals half the load.',
  },
  {
    id: 5,
    prompt:
      'True or False: For a beam to stay perfectly still, the supports must push up with the same amount of force that the weight pushes down.',
    choices: ['True', 'False'],
    correct: 'True',
    explanation:
      'Vertical equilibrium requires the support reactions to balance the applied downward loads.',
  },
] as const;

export function scoreQuiz(answers: (string | null)[]): BeamLoadQuizResult {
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
