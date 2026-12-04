import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THIRTY_DAY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate-today',
    label: 'How to calculate 30 days from today\'s date',
  },
  {
    id: 'how-it-works',
    label: 'How does 30 day calculator work?',
  },
  {
    id: 'similar-tools',
    label: 'Other similar tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const THIRTY_DAY_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate what date is 30 days from June 25?',
    answer:
      'Set From to June 25 and keep Time between at 30 days. With Include end date unchecked (exclusive), To is June 25 + 30 calendar days (July 25 in non-leap-affected spans). Inclusive end uses a 29-day offset so the inclusive span length is 30.',
  },
  {
    question: 'What is 30 days from now if today is June 30?',
    answer:
      'It depends on the year and whether Include end date is checked. Enter June 30 as From with 30 days and read the calculated To—the engine handles month lengths and leap days automatically. Do not rely on a hard-coded calendar date.',
  },
  {
    question: 'How do I calculate 30 days ago?',
    answer:
      'Edit the To date (or set To and leave From empty) to run reverse mode. The calculator subtracts the same duration with the same include-end rule to find From.',
  },
  {
    question: 'Does the 30 Day Calculator include the ending date?',
    answer:
      'Only when Include end date is checked. By default it is unchecked, so To is excluded from the count (elapsed days = To − From).',
  },
  {
    question:
      'What is the difference between 30 calendar days and 30 working days?',
    answer:
      'Calendar days count every day in the span. Working days follow your selected weekdays (default Monday–Friday), optionally exclude weekends, and can subtract manual holidays or custom excluded dates under Working time / Custom time.',
  },
  {
    question: 'Can I calculate 30 days from any date?',
    answer:
      'Yes. Pick any valid From date (or To for reverse). Years 1–9999 civil dates are supported via UTC date-only arithmetic.',
  },
  {
    question: 'Can I change the number of days?',
    answer:
      'Yes. Change Time between to any positive duration and switch units among days, weeks, months, or years. The default remains 30 days on reload.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. When February 29 falls inside the span, calendar-day arithmetic includes it automatically—no separate leap adjustment is required.',
  },
];
