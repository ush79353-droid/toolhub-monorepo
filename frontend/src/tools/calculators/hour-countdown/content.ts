import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate-hours',
    label: 'How do you calculate hours between two dates?',
  },
  {
    id: 'hours-between-9am-4pm',
    label: 'How many hours are there between 9 AM and 4 PM?',
  },
  {
    id: 'when-to-use',
    label: 'When to use this hour countdown calculator',
  },
  { id: 'related-tools', label: 'Other similar tools' },
  { id: 'hour-countdown-faq', label: 'FAQs' },
];

export const HC_FAQS: readonly FAQItem[] = [
  {
    question: 'How many hours are there in a week?',
    answer:
      'A standard week contains 168 hours (24 × 7). That is a calendar-duration figure; actual elapsed hours across daylight saving transitions can differ.',
  },
  {
    question: 'How many hours are between two dates?',
    answer:
      'The calculator subtracts the starting timestamp from the ending timestamp and divides by 3,600,000 ms to get total hours. Example: Aug 8, 2026 9:00 AM → Aug 9, 2026 4:00 PM = 31 hours.',
  },
  {
    question: 'How do I calculate hours between two times?',
    answer:
      'Convert both times to a consistent 24-hour clock, subtract start from end, and adjust if the end is on a later calendar day. This tool does that from the full date-time inputs automatically.',
  },
  {
    question: 'How many hours are there in a day?',
    answer:
      'A standard calendar day has 24 hours. DST spring-forward / fall-back days can have 23 or 25 elapsed hours in local wall time.',
  },
  {
    question: 'How many hours are there in a month?',
    answer:
      'It depends on the number of calendar days in that month (28–31). Multiply days by 24 for a standard calendar estimate, or use this calculator with exact From/To timestamps for elapsed hours.',
  },
  {
    question: 'How many hours are there in a year?',
    answer:
      'A 365-day year has 8,760 hours; a 366-day leap year has 8,784 hours (calendar estimate). Elapsed wall-clock hours may differ with DST.',
  },
  {
    question: 'Can I calculate hours across multiple days?',
    answer:
      'Yes. Enter both dates and times; the result is the full elapsed duration in hours, with days and remaining hours shown as a breakdown.',
  },
  {
    question: 'Can I calculate decimal hours?',
    answer:
      'Yes. Minutes and seconds become fractional hours (for example 2 hours 30 minutes = 2.5 hours).',
  },
  {
    question: 'Does the calculator support AM and PM?',
    answer:
      'Yes. The datetime-local inputs use your browser’s time picker, which supports AM/PM or 24-hour entry depending on locale.',
  },
  {
    question: 'Why is my result negative?',
    answer:
      'If To is earlier than From, the calculator shows a validation error instead of a negative result. Swap or correct the dates so To is on or after From.',
  },
  {
    question: 'Does daylight saving time affect the calculation?',
    answer:
      'Yes. The engine uses real local timestamps, so spans that cross a DST transition use actual elapsed milliseconds—not an assumed 24 hours per calendar day.',
  },
];
