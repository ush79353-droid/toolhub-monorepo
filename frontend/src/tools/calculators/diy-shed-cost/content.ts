import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DIY_SHED_COST_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'DIY Shed Cost Estimate' },
  { id: 'formula', label: 'Floor, Wall, and Roof Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const DIY_SHED_COST_FAQS = [
  {
    question: 'What is the Omni slanted-roof sample?',
    answer:
      'For L=2 m, W=1.5 m, H=2.4 m, R=0.6 m, O=0.4 m: floor 3 m², walls 17.7 m², rafter ≈2.477 m, roof ≈6.936 m².',
  },
] as const;
