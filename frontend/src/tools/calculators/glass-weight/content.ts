import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GLASS_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Glass Weight' },
  { id: 'formula', label: 'Density × Volume Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const GLASS_WEIGHT_FAQS = [
  {
    question: 'What density should I use for annealed glass?',
    answer:
      'Omni lists annealed glass at 2.5 g/cm³. Tempered is about 2.52 and window glass about 2.51 g/cm³.',
  },
] as const;
