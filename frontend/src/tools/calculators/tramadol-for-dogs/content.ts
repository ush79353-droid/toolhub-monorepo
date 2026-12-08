import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TRAMADOL_FOR_DOGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const TRAMADOL_FOR_DOGS_FAQS = [
  {
    question: 'Is this a prescription?',
    answer:
      'No. Tramadol is prescription-only; a veterinarian must choose the dose and product.',
  },
  {
    question: 'What rates does this use?',
    answer:
      'Educational Omni rates: about 2–5 mg/kg with a 10 mg/kg daily ceiling.',
  },
] as const;
