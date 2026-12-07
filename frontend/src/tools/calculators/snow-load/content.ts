import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SNOW_LOAD_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Snow load' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SNOW_LOAD_FAQS = [
  {
    question: 'Should I shovel my roof today?',
    answer:
      'Compare current snow load to the NBC Part 9 max for your city. This tool is an approximation — remove ice buildup and shovel early when unsure.',
  },
] as const;
