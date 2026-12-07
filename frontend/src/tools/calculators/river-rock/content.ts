import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RIVER_ROCK_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much River Rock?' },
  { id: 'formula', label: 'Volume, Waste, and Weight' },
  { id: 'faq', label: 'FAQ' },
];

export const RIVER_ROCK_FAQS = [
  {
    question: 'How much standard river rock for a 10×0.8 m path at 7.5 cm?',
    answer:
      'Raw volume 0.6 m³; with 5% waste → 0.63 m³ ≈ 0.898 t at 1,425 kg/m³.',
  },
] as const;
