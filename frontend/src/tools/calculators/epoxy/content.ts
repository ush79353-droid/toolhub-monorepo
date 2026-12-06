import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EPOXY_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Epoxy Do You Need?' },
  { id: 'formula', label: 'Volume Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const EPOXY_FAQS = [
  {
    question: 'How do I convert thickness from mm?',
    answer:
      'Volume uses cm³ (= mL). Divide thickness in mm by 10 to get cm before multiplying by area in cm².',
  },
] as const;
