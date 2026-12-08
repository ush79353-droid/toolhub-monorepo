import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HAND_DRYING_FOOTPRINT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const HAND_DRYING_FOOTPRINT_FAQS = [
  {
    question: 'Which system is greener?',
    answer:
      'It depends on usage. Compare kg CO₂e/year across paper, cotton, and dryer options with your headcount and frequency.',
  },
  {
    question: 'What do the tree numbers mean?',
    answer:
      'Omni maps paper towel counts to trees cut (25,000 towels/tree) and CO₂e to trees needed to absorb it (~21.8 kg/tree).',
  },
] as const;
