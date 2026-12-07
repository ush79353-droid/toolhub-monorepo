export type CatTraitId =
  | 'dominant'
  | 'unpredictable'
  | 'shy'
  | 'extroverted'
  | 'agreeable';

export type QuestionId =
  | 'affection'
  | 'sleep'
  | 'food'
  | 'drinking'
  | 'vacation';

export interface CatTraitProfile {
  id: CatTraitId;
  label: string; // e.g. Dominant cat
  headline: string; // Hey, you're a …
  traits: readonly string[];
}

/** Omni Catculator result profiles (scraped from live Omni page). */
export const CAT_TRAITS: readonly CatTraitProfile[] = [
  {
    id: 'dominant',
    label: 'Dominant cat',
    headline: "Hey, you're a dominant cat.",
    traits: [
      'Wants what other people have',
      'Your words have weight',
      'People want to get on your good side',
      'Can walk over people',
      'Might not be well liked',
      'Constant struggle to stay on top',
    ],
  },
  {
    id: 'unpredictable',
    label: 'Unpredictable cat',
    headline: "Hey, you're an unpredictable cat.",
    traits: [
      'Creative',
      'Huge payoff for new ideas',
      'Keeps life interesting',
      'Some new ideas come with high risk',
      'Disrupted routine',
      'May worry the people around you',
    ],
  },
  {
    id: 'shy',
    label: 'Shy cat',
    headline: "Hey, you're a shy cat.",
    traits: [
      'More self-aware',
      'Strong need to help others',
      'Emotional depth',
      'Harsher self-criticism',
      'Potential anxiety',
      'Risk of mood disorders',
    ],
  },
  {
    id: 'extroverted',
    label: 'Extroverted cat',
    headline: "Hey, you're an extroverted cat.",
    traits: [
      'Conversation comes easily',
      'Life and soul of the party',
      'Happier overall',
      'Easily bored',
      'Struggles to be alone',
      'Can talk over others',
    ],
  },
  {
    id: 'agreeable',
    label: 'Agreeable cat',
    headline: "Hey, you're an agreeable cat.",
    traits: [
      'Passionate about people',
      'Forms strong bonds',
      'Respectful',
      'Passive',
      'Conflict avoider',
      'Can get hurt by others',
    ],
  },
] as const;

export interface CatculatorOption {
  id: string;
  label: string;
  traitId: CatTraitId;
}

export interface CatculatorQuestion {
  id: QuestionId;
  section: string;
  prompt: string;
  options: readonly CatculatorOption[];
}

/**
 * Omni option order maps to Dominant → Unpredictable → Shy → Extroverted → Agreeable
 * (verified against live Omni results for uniform selections).
 */
export const CATCULATOR_QUESTIONS: readonly CatculatorQuestion[] = [
  {
    id: 'affection',
    section: 'Affection',
    prompt: 'How do you show affection?',
    options: [
      { id: 'a1', label: 'By ignoring people', traitId: 'dominant' },
      { id: 'a2', label: 'Depends on my mood', traitId: 'unpredictable' },
      {
        id: 'a3',
        label: "I don't do it often, or by running away",
        traitId: 'shy',
      },
      {
        id: 'a4',
        label: 'Running up, giving a hug, jumping around all excited',
        traitId: 'extroverted',
      },
      {
        id: 'a5',
        label: 'Whatever the other person looks like they want',
        traitId: 'agreeable',
      },
    ],
  },
  {
    id: 'sleep',
    section: 'Sleeping habits',
    prompt: "What's your ideal bed?",
    options: [
      {
        id: 's1',
        label: "Wherever I like, preferably somebody's bed",
        traitId: 'dominant',
      },
      { id: 's2', label: 'I can sleep anywhere', traitId: 'unpredictable' },
      { id: 's3', label: 'Only in my bed, a safe place', traitId: 'shy' },
      { id: 's4', label: 'Sleep?', traitId: 'extroverted' },
      {
        id: 's5',
        label: "You can have my bed, I'll take the sofa, it's okay",
        traitId: 'agreeable',
      },
    ],
  },
  {
    id: 'food',
    section: 'Food',
    prompt: 'What do you like to eat?',
    options: [
      {
        id: 'f1',
        label: "Whatever's on someone else's plate",
        traitId: 'dominant',
      },
      {
        id: 'f2',
        label: "Whatever's in the fridge, I like strange combinations",
        traitId: 'unpredictable',
      },
      { id: 'f3', label: 'The same thing every day', traitId: 'shy' },
      { id: 'f4', label: 'I like to eat out', traitId: 'extroverted' },
      {
        id: 'f5',
        label: "Whatever's put in front of me, I wouldn't want to offend",
        traitId: 'agreeable',
      },
    ],
  },
  {
    id: 'drinking',
    section: 'Drinking behavior',
    prompt: "What do you do when you're drunk?",
    options: [
      {
        id: 'd1',
        label: "Puke on someone's doormat",
        traitId: 'dominant',
      },
      {
        id: 'd2',
        label: 'Eat and drink even more',
        traitId: 'unpredictable',
      },
      { id: 'd3', label: "I'm never drunk", traitId: 'shy' },
      {
        id: 'd4',
        label: 'Screaming in the middle of the night',
        traitId: 'extroverted',
      },
      {
        id: 'd5',
        label: 'Socialize, telling my friends I love them',
        traitId: 'agreeable',
      },
    ],
  },
  {
    id: 'vacation',
    section: 'Vacations',
    prompt: 'What would you do on vacation?',
    options: [
      { id: 'v1', label: 'Take A LOT of selfies', traitId: 'dominant' },
      { id: 'v2', label: 'Extreme sports!', traitId: 'unpredictable' },
      { id: 'v3', label: 'Holidays make me anxious', traitId: 'shy' },
      { id: 'v4', label: 'Try new things', traitId: 'extroverted' },
      { id: 'v5', label: 'Party with my friends', traitId: 'agreeable' },
    ],
  },
] as const;
