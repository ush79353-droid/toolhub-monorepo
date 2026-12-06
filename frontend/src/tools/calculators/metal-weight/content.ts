import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const METAL_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Metal Weight' },
  { id: 'formula', label: 'Volume × Density' },
  { id: 'faq', label: 'FAQ' },
];

export const METAL_WEIGHT_FAQS = [
  {
    question: 'What density does steel use?',
    answer:
      'Omni metal weight chart uses 7,860 kg/m³ for steel and 7,950 kg/m³ for stainless steel.',
  },
] as const;
