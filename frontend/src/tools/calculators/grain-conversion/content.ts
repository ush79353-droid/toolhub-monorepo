import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GRAIN_CONVERSION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GRAIN_CONVERSION_FAQS = [
  {
    question: 'How are bushels computed?',
    answer:
      'Omni divides mass in kilograms by the commodity’s standard kilograms per bushel from its commodities table.',
  },
  {
    question: 'Can I compare two commodities?',
    answer:
      'Yes — enable the second commodity section to convert another amount with the same bushel-weight method.',
  },
] as const;
