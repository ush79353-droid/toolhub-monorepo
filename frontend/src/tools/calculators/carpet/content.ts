import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CARPET_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What This Carpet Calculator Does' },
  { id: 'formula', label: 'How Area and Cost Are Calculated' },
  { id: 'faq', label: 'FAQ' },
];

export const CARPET_FAQS = [
  {
    question: 'Should I buy extra carpet?',
    answer:
      'Yes. Seams, pattern matching, and cuts usually need about 10% more material than the floor area alone.',
  },
  {
    question: 'What are ellipse axes?',
    answer:
      'This worksheet follows Omni: axis A and axis B are the semi-axes (half the full major/minor axes), and area = π × A × B.',
  },
  {
    question: 'Why is price shown in PKR?',
    answer:
      'This tool formats cost in Pakistani rupees per your entered unit price. It does not convert currencies.',
  },
] as const;
