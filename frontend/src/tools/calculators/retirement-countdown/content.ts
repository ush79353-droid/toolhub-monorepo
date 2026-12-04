import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RETIREMENT_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the retirement countdown calculator',
  },
  {
    id: 'how-to-plan',
    label: 'How to plan your retirement',
  },
  {
    id: 'how-to-calculate',
    label: 'How do I calculate the remaining days until my retirement?',
  },
  {
    id: 'related',
    label: 'Tools similar to our retirement planning calculator',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const RETIREMENT_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question:
      'What factors do I consider to determine my retirement date?',
    answer:
      'Retirement timing often depends on current age, financial stability, expected retirement expenses, savings, pension eligibility, healthcare costs, and personal goals. This calculator measures time only—consult a qualified financial professional for individual planning.',
  },
  {
    question: 'How do I calculate how many days are left until retirement?',
    answer:
      'Enter a starting From date/time and your retirement To date/time. The calculator uses calendar exact-age for years/months/days and the millisecond span for hours, minutes, and seconds.',
  },
  {
    question: 'Can I calculate my retirement countdown in years and months?',
    answer:
      'Yes. Calendar years and months use completed-unit borrow (not days÷30 or years÷365), matching Omega’s chronological age helpers.',
  },
  {
    question: 'Does the retirement countdown update automatically?',
    answer:
      'Yes. When “Keep From synced to the live clock” is enabled, From advances each second and the remaining time updates live. Disable the checkbox to freeze a fixed starting moment.',
  },
  {
    question: 'Can I change my retirement date?',
    answer:
      'Yes. Edit the To field at any time; the result recalculates automatically.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. It uses actual calendar dates. Invalid dates like February 30 are rejected; February 29 is accepted in leap years. Multi-year spans include intervening leap days in the clock day count.',
  },
];
