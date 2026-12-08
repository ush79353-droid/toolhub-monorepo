import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FISH_MERCURY_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const FISH_MERCURY_FAQS = [
  {
    question: 'How is mercury per serving calculated?',
    answer:
      'µg Hg ≈ ppm × serving grams (tissue ppm treated as µg/g).',
  },
  {
    question: 'Is the weekly limit medical advice?',
    answer:
      'No. It uses Omni’s 0.7 µg/kg·week reference for comparison only.',
  },
] as const;
