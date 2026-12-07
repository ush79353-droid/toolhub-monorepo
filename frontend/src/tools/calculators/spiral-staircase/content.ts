import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SPIRAL_STAIRCASE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Spiral Staircase Dimensions' },
  { id: 'formula', label: 'Steps, Arcs, and Helix Lengths' },
  { id: 'faq', label: 'FAQ' },
];

export const SPIRAL_STAIRCASE_FAQS = [
  {
    question: 'How do I calculate a spiral staircase’s number of steps?',
    answer:
      'Divide total rise by the maximum riser (for example 144 in ÷ 9.5 in ≈ 15.16) and round up to the next whole number — 16 steps in that example — then set actual riser = total rise ÷ steps.',
  },
  {
    question: 'What is the tread angle of a 19-step 360° spiral staircase?',
    answer:
      'Treads = 19 − 1 = 18, so tread angle = 360° / 18 = 20°.',
  },
] as const;
