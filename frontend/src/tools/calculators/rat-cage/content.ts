import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAT_CAGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const RAT_CAGE_FAQS = [
  {
    question: 'What is the default space per rat?',
    answer: '2.5 cu ft (71 L) per rat, matching Omni’s selected default.',
  },
  {
    question: 'How is cage volume calculated?',
    answer: 'Length × width × height in centimetres, converted to litres (÷1000).',
  },
] as const;
