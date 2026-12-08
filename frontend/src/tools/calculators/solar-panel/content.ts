import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOLAR_PANEL_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const SOLAR_PANEL_FAQS = [
  {
    question: 'What is the environmental factor?',
    answer:
      'Omni’s derating percentage (default 85%) covering real-world losses versus ideal peak-sun production.',
  },
  {
    question: 'How are panels rounded?',
    answer:
      'Panel count is rounded up with Math.ceil so the array meets the estimated kW target.',
  },
] as const;
