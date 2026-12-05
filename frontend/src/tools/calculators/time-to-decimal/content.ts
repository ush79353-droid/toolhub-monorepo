import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TTD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate', label: 'How to calculate time in decimals?' },
  {
    id: 'worked-example',
    label: 'Example of converting time to decimal calculator',
  },
  {
    id: 'how-to-use',
    label: 'How to use this time to decimal calculator?',
  },
  { id: 'decimal-system', label: 'The decimal time system' },
];

export const TTD_FAQS: readonly FAQItem[] = [
  {
    question: 'What are decimal hours?',
    answer:
      'Decimal hours express a duration as a single hour number with a fractional part, e.g. 2.5 hours = 2 hours 30 minutes. Formula: H + M/60 + S/3600.',
  },
  {
    question: 'What are decimal minutes?',
    answer:
      'Decimal minutes express the same duration entirely in minutes: H×60 + M + S/60. Example: 02:30:35 → 150.583… minutes.',
  },
  {
    question: 'Is this the French Revolutionary decimal clock?',
    answer:
      'No. This tool converts standard 60-based clock time into decimal unit measures. Historical decimal time used a ten-hour day—a different system.',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: '3,600 seconds (60×60).',
  },
  {
    question: 'How do I convert 12:30 AM ideas to decimal hours for payroll?',
    answer:
      'First express the worked interval as H:M:S, then use decimal hours = totalSeconds/3600. This calculator does the conversion; it does not apply pay rates.',
  },
];
