import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AC_ROOM_SIZE_TOC: readonly TableOfContentsItem[] = [
  { id: 'sizing', label: 'Room AC Sizing' },
  { id: 'chart', label: 'ENERGY STAR Chart' },
  { id: 'adjustments', label: 'Adjustments' },
  { id: 'faq', label: 'FAQ' },
];

export const AC_ROOM_SIZE_FAQS = [
  {
    question: 'How do I convert BTU/h to watts?',
    answer:
      'Divide BTU/h by 3.412142. Example: 6,000 BTU/h ≈ 1,758 W.',
  },
  {
    question: 'Is this Manual J?',
    answer:
      'No. This worksheet follows ENERGY STAR room air conditioner square-footage guidance with common adjustments. Full ACCA Manual J is more detailed.',
  },
] as const;
