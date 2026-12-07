export type DogSizeQuizAnswerId = 'A' | 'B' | 'C';
export type DogSizeQuizQuestionId = 'q1' | 'q2' | 'q3' | 'q4' | 'q5';

export interface DogSizeQuizOption {
  id: DogSizeQuizAnswerId;
  label: string;
}

export interface DogSizeQuizQuestion {
  id: DogSizeQuizQuestionId;
  number: number;
  prompt: string;
  options: readonly DogSizeQuizOption[];
  correctAnswer: DogSizeQuizAnswerId;
  explanation: string;
}

/** Omni Dog Size Quiz — answer key uses option value 1. */
export const DOG_SIZE_QUIZ_QUESTIONS: readonly DogSizeQuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    prompt:
      'If a puppy weighs 10 lbs at 10 weeks old, what is its predicted adult weight?',
    options: [
      { id: 'A', label: '40 lbs' },
      { id: 'B', label: '100 lbs' },
      { id: 'C', label: '52 lbs' },
    ],
    correctAnswer: 'C',
    explanation: '(10 ÷ 10) × 52 = 52 lbs.',
  },
  {
    id: 'q2',
    number: 2,
    prompt:
      'Why do puppies get the “zoomies” (FRAP) more often as they grow toward adolescence?',
    options: [
      { id: 'A', label: 'They are trying to dry their fur after a walk.' },
      {
        id: 'B',
        label:
          'It is a “system reboot” to release pent-up neurological energy.',
      },
      {
        id: 'C',
        label: 'They have “forgotten” their training commands.',
      },
    ],
    correctAnswer: 'B',
    explanation:
      'Zoomies/FRAP are often described as a neurological “system reboot” releasing pent-up energy.',
  },
  {
    id: 'q3',
    number: 3,
    prompt:
      'At what dose (mg/kg) does chocolate ingestion typically become potentially fatal for a dog?',
    options: [
      { id: 'A', label: '15 mg/kg' },
      { id: 'B', label: '34 mg/kg' },
      { id: 'C', label: '55 mg/kg' },
    ],
    correctAnswer: 'C',
    explanation:
      'Around 55 mg/kg methylxanthines is commonly cited as a potentially lethal band.',
  },
  {
    id: 'q4',
    number: 4,
    prompt:
      'What is a “growth plate”, and why does it matter for your puppy’s exercise?',
    options: [
      {
        id: 'A',
        label:
          'It’s a specialized food bowl that helps large breeds eat more slowly.',
      },
      {
        id: 'B',
        label:
          'It’s an area of developing cartilage that can be easily injured by overexertion.',
      },
      {
        id: 'C',
        label:
          'It’s a protective layer of skin on a dog’s paws that thickens as they age.',
      },
    ],
    correctAnswer: 'B',
    explanation:
      'Growth plates are developing cartilage that can be injured by overexertion before they close.',
  },
  {
    id: 'q5',
    number: 5,
    prompt:
      'Why should you recalculate your dog’s medication dosage (like Benadryl) as they grow?',
    options: [
      {
        id: 'A',
        label: 'Because safe doses are determined by exact weight, not by age.',
      },
      {
        id: 'B',
        label:
          'Because dogs develop a “tolerance” to medicine as they get older.',
      },
      {
        id: 'C',
        label:
          'Because the flavor of the medicine needs to change as their taste buds mature.',
      },
    ],
    correctAnswer: 'A',
    explanation:
      'Safe doses track current body weight, so growing dogs need dose updates.',
  },
] as const;

export const DOG_SIZE_QUIZ_MAX = DOG_SIZE_QUIZ_QUESTIONS.length;
