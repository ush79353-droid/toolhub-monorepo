import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAY_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How to calculate the days for a day countdown',
  },
  {
    id: 'example',
    label: 'An example of day countdown calculations',
  },
  {
    id: 'related',
    label: 'Other calculators for days countdowns and special occasions',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DAY_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I count the day for a countdown?',
    answer:
      'Identify the From and To dates. Count remaining days in the starting month, add complete months between them (accounting for leap years), then add days in the final month. The calculator does this automatically as an exclusive calendar-day span.',
  },
  {
    question: "How many days are between New Year's Eve and Halloween?",
    answer:
      'From Halloween (October 31) forward to New Year’s Eve (December 31): November has 30 days and December contributes 31 exclusive day-steps from Oct 31 → Dec 31 = 61 days. Reverse the dates for days elapsed in the other direction.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Enter From and To. The result is the exclusive UTC calendar-day difference (same dates = 0).',
  },
  {
    question: 'Does the calculator include the starting day?',
    answer:
      'No—the standard elapsed count excludes the starting date. September 1 → September 20 is 19 days, not 20.',
  },
  {
    question: 'How do I calculate days between different months?',
    answer:
      'Use calendar-day indices rather than fixed 30-day months. Crossing month ends and leap days is handled automatically.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. February 29 is included when it falls strictly between From and To.',
  },
  {
    question: 'Can I calculate days between past dates?',
    answer:
      'Yes. If To is before From, the result is labelled days elapsed and the signed To − From value is negative.',
  },
  {
    question: 'Can I count down to a future birthday?',
    answer:
      'Yes—set From to today and To to the birthday date to see days remaining.',
  },
  {
    question: 'How many days are left until a specific event?',
    answer:
      'Set From to the current (or any start) date and To to the event date. Read days remaining when To is in the future.',
  },
  {
    question:
      'Why can two dates have different elapsed hours but the same calendar-day difference?',
    answer:
      'This tool counts civil calendar dates, not wall-clock hours. DST can change elapsed hours between midnights without changing the calendar-day index difference.',
  },
];
