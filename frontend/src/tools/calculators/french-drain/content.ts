import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FRENCH_DRAIN_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is a French Drain?' },
  { id: 'formula', label: 'Gravel and Pipe Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FRENCH_DRAIN_FAQS = [
  {
    question: 'How is gravel volume calculated?',
    answer:
      'Omni subtracts the perforated pipe cylinder from the trench volume: V = w×d×Lt − π(Do/2)²×Lp, then applies gravel wastage.',
  },
  {
    question: 'Why is pipe length slightly longer than the trench?',
    answer:
      'Lp follows the minimum recommended slope (0.125 in/ft for 3–6″ pipe): Lp = √(Lt² + (Lt×s)²).',
  },
] as const;
