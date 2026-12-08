import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TURTLE_TANK_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TURTLE_TANK_FAQS = [
  {
    question: 'What sizing rule is used?',
    answer: 'About 10 US gallons of tank volume per inch of shell length.',
  },
  {
    question: 'Is this enough for adults?',
    answer:
      'It is a common minimum estimate — many keepers provide more space and strong filtration.',
  },
] as const;
