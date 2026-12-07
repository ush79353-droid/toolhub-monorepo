import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SIZE_TO_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Size to weight' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SIZE_TO_WEIGHT_FAQS = [
  {
    question: 'What is the weight of a 40 cm iron cube?',
    answer:
      'About 504 kg at 7,874 kg/m³ (Omni FAQ): 0.4³ × 7874 ≈ 503.94 kg.',
  },
] as const;
