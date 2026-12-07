import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CAT_AGE_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Chart rules' },
  { id: 'faq', label: 'FAQ' },
];

export const CAT_AGE_FAQS = [
  {
    question: 'Is it seven human years per cat year?',
    answer:
      'No. Cats age faster early on: about 15 human years in year one, 24 by year two, then roughly +4 human years each year after.',
  },
  {
    question: 'Can I use months?',
    answer:
      'Yes — switch the unit to months for finer estimates; values convert to years before applying the chart.',
  },
] as const;
