import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COVID_19_WASTE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'status', label: 'Availability' },
  { id: 'faq', label: 'FAQ' },
];

export const COVID_19_WASTE_FAQS = [
  {
    question: 'Why is this calculator unavailable?',
    answer:
      'Omni retired the live COVID-19 waste tool. Pandemic PPE usage rates are time-sensitive, so we keep an unavailable notice instead of inventing factors.',
  },
  {
    question: 'What should I use instead?',
    answer:
      'Try the Plastic Footprint Calculator for general plastic-use estimates when that tool is available on Omega.',
  },
] as const;
