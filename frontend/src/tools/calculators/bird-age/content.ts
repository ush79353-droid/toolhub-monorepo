import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIRD_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BIRD_AGE_FAQS = [
  {
    question: 'Why no single bird-year formula?',
    answer:
      'Species lifespans differ hugely. This tool uses each species’ average lifespan versus a human expectancy (default 72.6 years).',
  },
  {
    question: 'Are the lifespans exact?',
    answer:
      'No — they are typical captive averages. Care, diet, and genetics change real longevity.',
  },
] as const;
