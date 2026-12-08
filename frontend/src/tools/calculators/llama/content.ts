import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LLAMA_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const LLAMA_FAQS = [
  {
    question: 'How long is a llama pregnant?',
    answer:
      'Omni uses an average of 342 days (~11–11.5 months), with a typical window of 332–352 days.',
  },
  {
    question: 'Can I enter the due date instead?',
    answer:
      'Yes. Editing either mating or due date updates the other by ±342 days.',
  },
] as const;
