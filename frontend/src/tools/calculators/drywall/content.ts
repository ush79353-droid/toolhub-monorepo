import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DRYWALL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How Much Drywall Do You Need?' },
  { id: 'formula', label: 'Area and Panel Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DRYWALL_FAQS = [
  {
    question: 'Should I buy extra panels?',
    answer:
      'Yes. A common allowance is about 10% waste for cuts and future repairs.',
  },
] as const;
