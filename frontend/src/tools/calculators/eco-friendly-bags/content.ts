import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ECO_FRIENDLY_BAGS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const ECO_FRIENDLY_BAGS_FAQS = [
  {
    question: 'Why does cotton need so many reuses?',
    answer:
      'Omni’s carbon break-even vs one HDPE plastic bag use is about 131 cotton-bag uses — production impact is higher upfront.',
  },
  {
    question: 'Is a reusable bag always better?',
    answer:
      'Only after you hit the break-even reuse count for that material. This tool shows those equivalent uses.',
  },
] as const;
