import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CALENDAR_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'calendar-history', label: 'A brief history of the calendar' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate a calendar countdown: days between two dates',
  },
  {
    id: 'example',
    label: 'An example of calculating a calendar countdown',
  },
  {
    id: 'other-tools',
    label: 'More tools to calculate date differences and countdowns',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const CALENDAR_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the days in a calendar countdown?',
    answer:
      'Choose From and To dates. The calculator subtracts their UTC calendar-day indices and shows the absolute exclusive difference (same day = 0).',
  },
  {
    question: 'How many days are between the first of April and Halloween?',
    answer:
      'From April 1 to October 31 in a non-leap year is 213 exclusive calendar days (April 1 → October 31). In a leap year the span is the same because February is not between those dates.',
  },
  {
    question: 'Does the calculator include the starting date?',
    answer:
      'The count is an exclusive span between the two calendar dates: the number of day-steps from From to To. Same dates yield 0.',
  },
  {
    question: 'Does the calculator include the ending date?',
    answer:
      'No—exclusive difference means To is not added as an extra inclusive day. Use Day Counter with include-end if you need an inclusive range.',
  },
  {
    question: 'How are leap years handled?',
    answer:
      'UTC calendar-day indices include February 29 when it falls strictly between From and To.',
  },
  {
    question: 'Can I calculate a countdown to a past date?',
    answer:
      'Yes. If To is before From, the day count is the same absolute value and the direction is marked backward.',
  },
  {
    question: 'What happens when both dates are the same?',
    answer: 'The result is 0 days (same calendar day).',
  },
  {
    question:
      'What is the difference between calendar days and business days?',
    answer:
      'Calendar days count every civil day. Business days usually skip weekends/holidays—use Day Counter or Business Days Calculator for that.',
  },
  {
    question: 'Can I calculate days between dates in different years?',
    answer: 'Yes—multi-year spans are supported, including leap days in between.',
  },
  {
    question: 'Does the calculator account for time zones?',
    answer:
      'Dates are treated as date-only UTC calendar values, so local DST clock shifts do not change the day count.',
  },
];
