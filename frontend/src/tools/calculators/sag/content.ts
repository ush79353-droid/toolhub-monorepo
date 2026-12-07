import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SAG_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is SAG?' },
  { id: 'formula', label: 'Sagitta Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SAG_FAQS = [
  {
    question: 'What is the sag for R = 10 m and D = 13 m?',
    answer: 'About 2.4007 m using sag = R − √(R² − (D/2)²).',
  },
] as const;
