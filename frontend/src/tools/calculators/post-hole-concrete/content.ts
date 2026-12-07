import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POST_HOLE_CONCRETE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Post-hole concrete' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const POST_HOLE_CONCRETE_FAQS = [
  {
    question: 'What size hole for a 4″×4″ fence post?',
    answer:
      'Omni recommends a 12″×12″ hole (3× the post). At 3 ft bury depth that is about 0.09877 yd³ of concrete (~2.67 ft³).',
  },
] as const;
