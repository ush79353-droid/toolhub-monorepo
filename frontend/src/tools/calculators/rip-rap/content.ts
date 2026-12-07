import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RIP_RAP_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What Is Rip Rap?' },
  { id: 'formula', label: 'Isbash D50 and Volume' },
  { id: 'faq', label: 'FAQ' },
];

export const RIP_RAP_FAQS = [
  {
    question: 'What D50 for 2 m/s low-turbulence flow at S = 2.5?',
    answer:
      'Isbash with C = 1.2 and g = 9.806 gives D50 ≈ 9.44 cm. Use depth at least about 2 × D50 for volume estimates.',
  },
] as const;
