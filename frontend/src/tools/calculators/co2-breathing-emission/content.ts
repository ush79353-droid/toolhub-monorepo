import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CO2_BREATHING_EMISSION_TOC: readonly TableOfContentsItem[] = [
  { id: 'intro', label: 'Overview' },
  { id: 'howto', label: 'How to use' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const CO2_BREATHING_EMISSION_FAQS = [
  {
    question: 'What does the CO₂ range mean?',
    answer:
      'Activity has a min and max exhalation rate, so the calculator reports a concentration band in % and ppm after the stay.',
  },
  {
    question: 'Is 5,000 ppm a medical limit?',
    answer:
      'It is the common 8-hour occupational permissible exposure limit used in Omni’s interpretation — not medical advice for your space.',
  },
] as const;
