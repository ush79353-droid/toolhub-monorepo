import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STEEL_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Steel Weight' },
  { id: 'formula', label: 'Density × Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const STEEL_WEIGHT_FAQS = [
  {
    question: 'What is the weight of a 12 mm steel rod 12 m long?',
    answer:
      'At 7,850 kg/m³ (C1020 / common TMT density), volume ≈ 1.357×10⁻³ m³ → about 10.65 kg.',
  },
  {
    question: 'What do twenty 17 mm × 1.2 m cold-drawn square bars weigh?',
    answer:
      'Each volume is 0.017² × 1.2 = 0.0003468 m³. At 7,830 kg/m³ that is ≈ 2.715 kg each → ≈ 54.31 kg total.',
  },
] as const;
