import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SEALANT_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Sealant Do I Need?' },
  { id: 'formula', label: 'Volume, Waste, and Packages' },
  { id: 'faq', label: 'FAQ' },
];

export const SEALANT_FAQS = [
  {
    question: 'How many 310 mL tubes for 12 m of 5×10 mm joint at 5% waste?',
    answer:
      'Joint volume 600 mL; actual ≈ 631.6 mL after Omni waste factor → 3 cartridges.',
  },
] as const;
