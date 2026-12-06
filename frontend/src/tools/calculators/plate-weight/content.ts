import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PLATE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Plate Weight' },
  { id: 'formula', label: 'Area × Thickness × Density' },
  { id: 'faq', label: 'FAQ' },
];

export const PLATE_WEIGHT_FAQS = [
  {
    question: 'What density does silver use?',
    answer:
      'Omni plate weight uses 10,500 kg/m³ for silver (10.5 g/cm³).',
  },
] as const;
