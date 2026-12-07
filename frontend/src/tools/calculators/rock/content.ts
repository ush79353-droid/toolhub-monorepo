import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ROCK_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Rock Do I Need?' },
  { id: 'formula', label: 'Volume, Weight, and Waste' },
  { id: 'faq', label: 'FAQ' },
];

export const ROCK_FAQS = [
  {
    question: 'How much rock gravel for a 4×2 m bed at 10 cm?',
    answer:
      'Volume 0.8 m³. At 1,800 kg/m³ that is 1.44 t. With 10% waste, order about 1.584 t.',
  },
] as const;
