import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ALUMINUM_WEIGHT_TOC: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How It Works' },
  { id: 'formula', label: 'Formula' },
  { id: 'alloys', label: 'Alloy Densities' },
  { id: 'faq', label: 'FAQ' },
];

export const ALUMINUM_WEIGHT_FAQS = [
  {
    question: 'How much does a 4×8 ft sheet of 1/4 in aluminum weigh?',
    answer:
      'Using average aluminum density 2,700 kg/m³, a 4×8 ft × 1/4 in plate is about 51 kg (≈112–113 lb).',
  },
  {
    question: 'What density does this calculator use for average aluminum?',
    answer: '2,700 kg/m³ (about 0.0975 lb/in³).',
  },
] as const;
