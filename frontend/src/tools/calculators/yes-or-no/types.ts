/**
 * Yes or No Generator — client-side 50/50 decision tool (entertainment / low-stakes).
 */

export type YesNoAnswer = 'YES' | 'NO';

export const MAX_HISTORY = 50;
export const MAX_QUESTION_CHARS = 500;

export const MODEL_NOTE =
  'Each click is an independent 50/50 draw using cryptographic randomness when available. Short samples can look uneven. For entertainment and low-stakes choices only—not prediction, and not a substitute for informed judgment on medical, financial, legal, or safety decisions.';

export interface DecisionEntry {
  id: string;
  question: string;
  answer: YesNoAnswer;
  createdAt: number;
}

export interface YesNoStatistics {
  total: number;
  yesCount: number;
  noCount: number;
  yesPercentage: number;
  noPercentage: number;
}

export interface YesNoGeneratorInput {
  question: string;
  historyOpen: boolean;
}

/** Snapshot used for copy/share/display (not live-derived from typing alone). */
export interface YesNoGeneratorResult {
  currentAnswer: YesNoAnswer | null;
  history: DecisionEntry[];
  stats: YesNoStatistics;
  modelNote: string;
}

export type YesNoFieldErrors = {
  form?: string;
  question?: string;
};

export function createEmptyInput(): YesNoGeneratorInput {
  return {
    question: '',
    historyOpen: true,
  };
}

export function createBlankInput(): YesNoGeneratorInput {
  return createEmptyInput();
}

export const QUESTION_EXAMPLES = [
  { id: 'q1', label: 'Walk?', text: 'Should I go for a walk?' },
  { id: 'q2', label: 'Movie?', text: 'Should I watch a movie?' },
  { id: 'q3', label: 'Break?', text: 'Should I take a short break?' },
  { id: 'q4', label: 'New hobby?', text: 'Should I try something new?' },
  { id: 'q5', label: 'Read?', text: 'Should I start reading a book?' },
  { id: 'q6', label: 'Eat out?', text: 'Should we eat out tonight?' },
] as const;

export const QUESTION_IDEAS: readonly {
  category: string;
  questions: readonly string[];
}[] = [
  {
    category: 'Fun',
    questions: [
      'Should we play a game?',
      'Should I watch a comedy?',
      'Should I try a new hobby?',
      'Should I read a mystery novel?',
      'Should we have a movie night?',
    ],
  },
  {
    category: 'Everyday',
    questions: [
      'Should I go for a walk?',
      'Should I reorganize my desk?',
      'Should I try a new recipe?',
      'Should I start reading a book?',
      'Should I take a short break?',
    ],
  },
  {
    category: 'Group activities',
    questions: [
      'Should we choose team A?',
      'Should we play another round?',
      'Should we change the game?',
      'Should we try a different activity?',
      'Should we pick a random challenge?',
    ],
  },
  {
    category: 'Creative',
    questions: [
      'Should I write a short story?',
      'Should I draw something today?',
      'Should I try photography?',
      'Should I learn a new song?',
      'Should I experiment with a new design?',
    ],
  },
  {
    category: 'Weekend',
    questions: [
      'Should I visit a park?',
      'Should we try a new café?',
      'Should I sleep in?',
      'Should we plan a picnic?',
      'Should I clean one closet?',
    ],
  },
  {
    category: 'Learning',
    questions: [
      'Should I study for 20 minutes?',
      'Should I watch a tutorial?',
      'Should I practice vocabulary?',
      'Should I open that course module?',
      'Should I review my notes?',
    ],
  },
];
