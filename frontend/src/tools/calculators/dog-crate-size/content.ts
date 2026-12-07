import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_CRATE_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_CRATE_SIZE_FAQS = [
  {
    question: 'How do I measure my dog?',
    answer:
      'Height is floor to withers (shoulders). Length is nose to the base of the tail.',
  },
  {
    question: 'What is the extra length for?',
    answer:
      'Clearance so the dog can stand and turn: about 2 in (small), 3 in (medium, default), or 4 in (large).',
  },
] as const;
