import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_AGE_FAQS = [
  {
    question: 'Why not multiply by seven?',
    answer:
      'Dogs mature fast early, then slower. Omni uses a Labrador ln formula or a size chart instead of ×7.',
  },
  {
    question: 'What size should I pick?',
    answer:
      'Adult weight: small ≤20 lb, medium 21–50 lb, large >50 lb. Labrador mode ignores size.',
  },
] as const;
