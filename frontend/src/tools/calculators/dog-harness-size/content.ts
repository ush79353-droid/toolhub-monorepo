import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_HARNESS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Chart' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_HARNESS_FAQS = [
  {
    question: 'How do I measure girth?',
    answer:
      'Measure the chest just behind the front legs, snug but not tight — usually the widest part of the ribcage.',
  },
  {
    question: 'Why show both weight and girth ranges?',
    answer:
      'Omni’s chart maps girth→weight band and weight→girth band so you can cross-check fit.',
  },
] as const;
