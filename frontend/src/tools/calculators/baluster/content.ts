import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BALUSTER_TOC: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How To Use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BALUSTER_FAQS = [
  {
    question: 'What is the maximum baluster spacing?',
    answer:
      'Many jurisdictions limit clear openings to 4 inches (about 99 mm). Always verify local code before building.',
  },
  {
    question: 'Should I buy extra balusters?',
    answer:
      'Yes. A 10–15% waste allowance is a common DIY buffer for cuts and mistakes.',
  },
] as const;
