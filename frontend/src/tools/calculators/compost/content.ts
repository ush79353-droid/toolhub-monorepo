import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COMPOST_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const COMPOST_FAQS = [
  {
    question: 'Which depth preset should I pick?',
    answer:
      'Omni maps high/low garden, raised bed, and new lawn to about 2″/1″, and established lawn to about ½″/¼″. Use Custom depth for any other layer.',
  },
  {
    question: 'How is weight estimated?',
    answer:
      'Teaching default ≈ 40 lb per cubic foot bag (Omni). Real bag weights vary by moisture and brand.',
  },
] as const;
