import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import {
  CHALLENGE_RATINGS,
  CHARACTER_LEVELS,
  CR_XP,
  XP_THRESHOLDS,
} from './types';

export const ENC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-use', label: 'How to use the encounter calculator for 5e' },
  {
    id: 'how-difficulty-works',
    label: 'How does encounter difficulty work in 5e?',
  },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate encounter difficulty for 5e DnD combat?',
  },
  { id: 'party-thresholds', label: 'Party XP thresholds' },
  {
    id: 'monster-xp-multipliers',
    label: 'Monster XP and encounter multipliers',
  },
  { id: 'enc-faq', label: 'FAQs' },
];

export const THRESHOLD_ROWS = CHARACTER_LEVELS.map((level) => ({
  level,
  ...XP_THRESHOLDS[level],
}));

export const CR_XP_ROWS = CHALLENGE_RATINGS.map((cr) => ({
  cr,
  xp: CR_XP[cr],
}));

export const MULTIPLIER_ROWS: readonly {
  count: string;
  multiplier: string;
}[] = [
  { count: '1', multiplier: '×1' },
  { count: '2', multiplier: '×1.5' },
  { count: '3–6', multiplier: '×2' },
  { count: '7–10', multiplier: '×2.5' },
  { count: '11–14', multiplier: '×3' },
  { count: '15+', multiplier: '×4' },
];

export const ENC_FAQS: readonly FAQItem[] = [
  {
    question: 'Is an ancient black dragon more dangerous than a blue dragon?',
    answer:
      'Danger depends on challenge rating, legendary actions, lair features, and party composition. Compare the monsters’ actual CR/XP and abilities rather than assuming all dragons are equal.',
  },
  {
    question: 'What is the encounter size in 5e?',
    answer:
      'Encounter size usually means how many monsters are present and their combined XP relative to the party’s thresholds after multipliers.',
  },
  {
    question: 'What is encounter balance in 5e?',
    answer:
      'Encounter balance is an estimate of how challenging a fight may be for a given party. It is a planning tool, not a guarantee of outcomes.',
  },
  {
    question: 'How many encounters should a party have per day in 5e?',
    answer:
      'Daily encounter count depends on pacing, resource drain, short rests, long rests, and adventure design. There is no single mandatory number for every table.',
  },
];
