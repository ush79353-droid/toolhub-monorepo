import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BOOKS_VS_EBOOKS_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const BOOKS_VS_EBOOKS_FAQS = [
  {
    question: 'Can the CO₂ change be negative?',
    answer:
      'Yes. If you read few paper titles over the device lifetime, manufacturing emissions can outweigh paper savings.',
  },
  {
    question: 'What are the device footprints?',
    answer:
      'Omni uses 168 kg CO₂ for e-paper readers, 130 kg for tablets, and 55 kg for smartphones.',
  },
] as const;
