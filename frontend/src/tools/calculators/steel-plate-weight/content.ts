import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const STEEL_PLATE_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Steel Plate Weight' },
  { id: 'formula', label: 'Density × Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const STEEL_PLATE_WEIGHT_FAQS = [
  {
    question: 'How can I calculate the weight of a steel plate?',
    answer:
      'Find the alloy density, compute volume = area × thickness, then weight = volume × density. Multiply by quantity for a batch.',
  },
  {
    question: 'What does five 20 cm mild-steel squares 1 cm thick weigh?',
    answer:
      'Each volume is 0.2 × 0.2 × 0.01 = 0.0004 m³. At 7,870 kg/m³ that is 3.148 kg each → 15.74 kg for five pieces.',
  },
] as const;
