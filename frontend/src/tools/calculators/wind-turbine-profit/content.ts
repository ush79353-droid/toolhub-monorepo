import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WIND_TURBINE_PROFIT_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const WIND_TURBINE_PROFIT_FAQS = [
  {
    question: 'What does turbine cost mean?',
    answer:
      'Enter your daily operating/ownership cost in PKR/day. Profit subtracts this from energy revenue.',
  },
  {
    question: 'What if I do not know daily kWh?',
    answer:
      'Uncheck the known-power box and enter sweep area, wind speed, and efficiency to estimate daily kWh from ½ρAv³.',
  },
] as const;
