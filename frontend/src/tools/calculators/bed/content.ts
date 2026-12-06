import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BED_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is BED?' },
  { id: 'formula', label: 'BED and EQD2 Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const BED_FAQS = [
  {
    question: 'What is biologically effective dose (BED)?',
    answer:
      'BED is a linear-quadratic summary of fractionated radiotherapy: BED = D × (1 + d/(α/β)) for short fractions. It lets clinicians compare schedules with different dose per fraction.',
  },
  {
    question: 'When is the dose-rate factor g used?',
    answer:
      'When irradiation lasts longer than a few minutes, incomplete repair during the fraction is modeled as BED = D × (1 + g×d/(α/β)) with 0 < g ≤ 1.',
  },
  {
    question: 'What is EQD2?',
    answer:
      'EQD2 is the total dose given in 2 Gy fractions that is LQ-equivalent to the entered schedule: EQD2 = D × (d + α/β) / (2 + α/β).',
  },
] as const;
