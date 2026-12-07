import type { QuizQuestion } from './types';

/** Five MCQs from Omni Quiz: Cat Age Calculator (screenshot wording). */
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt: 'At what age is a cat considered a senior?',
    options: [
      { id: 'A', label: 'Between 5-7 years' },
      { id: 'B', label: 'Between 8-10 years' },
      { id: 'C', label: 'Between 11-13 years' },
    ],
    correctAnswer: 'C',
    explanation:
      'Cats are commonly classed as seniors around 11–13 years (mature often starts earlier, ~7–10).',
  },
  {
    id: 'q2',
    number: 2,
    prompt: 'What human age can a 3-year-old cat be compared to?',
    options: [
      { id: 'A', label: 'A 15-year-old teenager' },
      { id: 'B', label: 'A 28-year-old young adult' },
      { id: 'C', label: 'A 39-year-old adult' },
    ],
    correctAnswer: 'B',
    explanation:
      'On the common chart, 3 cat years ≈ 28 human years (young adult).',
  },
  {
    id: 'q3',
    number: 3,
    prompt: 'What behavior is typical of a senior cat?',
    options: [
      { id: 'A', label: 'Becomes hyperactive' },
      { id: 'B', label: 'Eats more' },
      { id: 'C', label: 'Sleeps more and can becomes more cuddly' },
    ],
    correctAnswer: 'C',
    explanation:
      'Senior cats often sleep more and may seek more affection; sudden behaviour changes still need a vet check.',
  },
  {
    id: 'q4',
    number: 4,
    prompt: 'From what age should a cat see the veterinarian more regularly?',
    options: [
      { id: 'A', label: 'From the age of 3' },
      { id: 'B', label: 'From the age of 7' },
      { id: 'C', label: 'From the age of 10' },
    ],
    correctAnswer: 'B',
    explanation:
      'Many guidelines recommend more frequent wellness visits starting around age 7 (mature adult stage).',
  },
  {
    id: 'q5',
    number: 5,
    prompt: 'Why is it important to play with an adult cat?',
    options: [
      {
        id: 'A',
        label: 'To prevent them from gaining weight and getting bored',
      },
      { id: 'B', label: 'So that they become more affectionate' },
      { id: 'C', label: "Because they don't know how to play alone" },
    ],
    correctAnswer: 'A',
    explanation:
      'Play helps adult cats stay active, manage weight, and reduce boredom-related behaviour.',
  },
] as const;

export const QUIZ_MAX_SCORE = QUIZ_QUESTIONS.length;
