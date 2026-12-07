import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DOG_LIFE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Chart' },
  { id: 'faq', label: 'FAQ' },
];

export const DOG_LIFE_FAQS = [
  {
    question: 'What does the result mean?',
    answer:
      'It is a breed-average year range from Omni’s chart (for example Great Dane 7–10 years), not a guarantee for your dog.',
  },
  {
    question: 'Why do smaller dogs often live longer?',
    answer:
      'Size and breed correlate with lifespan; smaller breeds often show higher chart ranges than giant breeds.',
  },
] as const;
