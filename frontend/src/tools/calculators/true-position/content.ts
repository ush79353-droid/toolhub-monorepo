import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TRUE_POSITION_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'True position' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TRUE_POSITION_FAQS = [
  {
    question: 'How is position variation calculated?',
    answer:
      'PV = 2 × √((TB − MB)² + (TC − MC)²). Compare PV to total tolerance (drawing + bonus).',
  },
] as const;
