import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MRR_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Material Removal Rate Means' },
  { id: 'formula', label: 'Process Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const MRR_FAQS = [
  {
    question: 'Why divide by 4 for drilling?',
    answer:
      'The Omni/prompt drilling model uses MRR = D × Fr × Vc / 4 as a simplified volumetric rate for the drill cross-section engagement.',
  },
] as const;
