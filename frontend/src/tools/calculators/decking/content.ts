import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DECKING_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Decking Calculator Does' },
  { id: 'formula', label: 'How Boards and Fasteners Are Counted' },
  { id: 'faq', label: 'FAQ' },
];

export const DECKING_FAQS = [
  {
    question: 'How many boards for a 12×12 deck?',
    answer:
      'With 8 ft × 6 in boards, Omni’s method gives about 40 boards including 10% waste (144 ÷ 4 × 1.1).',
  },
  {
    question: 'How many screws per square foot?',
    answer:
      'This worksheet uses Omni’s rule of thumb: 3.5 screws or nails per ft², and half that (1.75) for hidden clips.',
  },
] as const;
