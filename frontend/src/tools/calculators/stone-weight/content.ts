import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STONE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Stone Volume and Weight' },
  { id: 'formula', label: 'Area × Thickness × Density' },
  { id: 'faq', label: 'FAQ' },
];

export const STONE_WEIGHT_FAQS = [
  {
    question: 'What is the volume of a rectangular stone measuring 8 in × 3 in × 1 in?',
    answer: 'Volume = 8 × 3 × 1 = 24 cu in.',
  },
  {
    question: 'What does a 50×50×5 cm granite slab weigh?',
    answer:
      'Volume = 0.5 × 0.5 × 0.05 = 0.0125 m³. At 2,650 kg/m³ that is 33.125 kg (0.0331 t).',
  },
] as const;
