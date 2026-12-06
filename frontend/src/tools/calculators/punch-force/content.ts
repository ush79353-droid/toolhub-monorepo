import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PUNCH_FORCE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Punching Force' },
  { id: 'formula', label: 'F = P · t · S' },
  { id: 'faq', label: 'FAQ' },
];

export const PUNCH_FORCE_FAQS = [
  {
    question: 'What units does the formula use?',
    answer:
      'With perimeter and thickness in millimetres and shear strength in MPa (N/mm²), force comes out in newtons.',
  },
  {
    question: 'Is shear strength the same as tensile strength?',
    answer:
      'No. Presets use published punching shear values. If you only know tensile strength, a rough estimate is about 0.7–0.8 × tensile — enter that under Custom.',
  },
] as const;
