import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOD_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SOD_FAQS = [
  {
    question: 'Why include a waste factor?',
    answer:
      'Cutting and fitting sod usually needs extra area; default waste is 10%.',
  },
  {
    question: 'How is total cost calculated?',
    answer: 'PKR total = area including waste × price per square metre.',
  },
] as const;
