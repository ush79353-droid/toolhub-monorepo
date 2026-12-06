import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LIMESTONE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Limestone' },
  { id: 'formula', label: 'Volume and Weight Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const LIMESTONE_FAQS = [
  {
    question: 'How much does crushed limestone weigh?',
    answer:
      'Omni uses about 2,410 kg/m³ for crushed limestone and about 2,711 kg/m³ for solid limestone. Bulk density varies with particle size and voids.',
  },
] as const;
