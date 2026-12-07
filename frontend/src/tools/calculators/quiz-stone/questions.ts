import type { QuizQuestion } from './types';

/** Five MCQs from Omni Quiz: Stone Calculator screenshot. */
export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt: 'For a good building stone, how much is the required crushing strength?',
    options: [
      { id: 'A', label: 'Greater than 100 N/mm²' },
      { id: 'B', label: '10 N/mm²' },
      { id: 'C', label: 'Less than 50 N/mm²' },
    ],
    correctAnswer: 'A',
    explanation:
      'Crushing (compressive) strength of a good building stone should exceed 100 N/mm².',
  },
  {
    id: 'q2',
    number: 2,
    prompt:
      'A rectangular stone is 4 in long, 2 in wide, and 0.5 in thick. What is its volume?',
    options: [
      { id: 'A', label: '2 cu in' },
      { id: 'B', label: '4 cu in' },
      { id: 'C', label: '6 cu in' },
    ],
    correctAnswer: 'B',
    explanation: 'Volume = length × width × thickness = 4 × 2 × 0.5 = 4 cu in.',
  },
  {
    id: 'q3',
    number: 3,
    prompt:
      'The toughness index of a good stone for road construction should be more than:',
    options: [
      { id: 'A', label: '17' },
      { id: 'B', label: '13' },
      { id: 'C', label: '19' },
    ],
    correctAnswer: 'C',
    explanation:
      'Road-stone toughness is considered high when the toughness index exceeds 19.',
  },
  {
    id: 'q4',
    number: 4,
    prompt: 'Which of the following stones has the maximum fireproofing property?',
    options: [
      { id: 'A', label: 'Marble' },
      { id: 'B', label: 'Sandstone' },
      { id: 'C', label: 'Limestone' },
    ],
    correctAnswer: 'B',
    explanation:
      'Among marble, sandstone, and limestone, sandstone (especially fine-grained compact sandstone) resists fire best.',
  },
  {
    id: 'q5',
    number: 5,
    prompt: 'Hardness is an important parameter considered in the construction of:',
    options: [
      { id: 'A', label: 'Bridges' },
      { id: 'B', label: 'Slabs' },
      { id: 'C', label: 'Walls' },
    ],
    correctAnswer: 'A',
    explanation:
      'Hardness matters most for heavily loaded structures such as bridges.',
  },
] as const;

export const QUIZ_MAX_SCORE = QUIZ_QUESTIONS.length;
