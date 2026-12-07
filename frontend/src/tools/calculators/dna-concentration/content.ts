import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DNA_CONCENTRATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const DNA_CONCENTRATION_FAQS = [
  {
    question: 'Which conversion factor should I use?',
    answer:
      'Omni defaults: ssDNA 33, dsDNA 50, RNA 40 µg/mL per A260 unit at 1 cm. Custom oligo mode lets you enter your own CF.',
  },
  {
    question: 'What is the dilution factor?',
    answer:
      'If you diluted the sample before reading, multiply by how many times it was diluted (undiluted = 1).',
  },
] as const;
