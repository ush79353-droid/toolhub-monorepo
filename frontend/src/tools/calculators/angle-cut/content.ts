import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ANGLE_CUT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Knee Bracing Angle Cuts' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const ANGLE_CUT_FAQS = [
  {
    question: 'What angles do A = 40 cm and C = 60 cm give?',
    answer:
      'B = √(60² − 40²) ≈ 44.721 cm. α = arccos(40/60) ≈ 48.19°, β ≈ 41.81°. With t = 10 cm, Cₐ ≈ 8.944 cm and Cʙ ≈ 11.180 cm.',
  },
  {
    question: 'How many bracing lengths should I enter?',
    answer:
      'Enter plank thickness plus exactly three of the six bracing dimensions (A, a, aₚ, B, b, bₚ). Leave the other three blank so they can be solved.',
  },
] as const;
