import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NOD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to', label: 'How to use the number of days calculator' },
  {
    id: 'how-calculate',
    label: 'How do I calculate the number of days between two dates?',
  },
  { id: 'same-month', label: 'Same month and same year' },
  { id: 'different-months', label: 'Same year but different months' },
  { id: 'different-years', label: 'Different years' },
  { id: 'related', label: 'Related calculators' },
  { id: 'nod-faq', label: 'Frequently Asked Questions' },
];

export const NOD_FAQS: readonly FAQItem[] = [
  {
    question: 'How many months have exactly 28 days?',
    answer:
      'Every Gregorian month has at least 28 days. February has exactly 28 days in a common year and 29 in a leap year.',
  },
  {
    question: 'How many work days are in a year?',
    answer:
      'It depends on the year, leap days, weekend rules, public holidays, country, and employer schedule—usually about 260–262 Monday–Friday days with no holidays. This tool does not claim one fixed number.',
  },
  {
    question: 'How many days are in a month?',
    answer:
      'Calendar months contain 28, 29, 30, or 31 days. The mean Gregorian month length is 365.2425 ÷ 12 ≈ 30.436875 days—an average, not every month’s exact length.',
  },
  {
    question: 'How do I count both the start and end dates?',
    answer:
      'Enable Include end date. Exclusive mode counts [From, To); inclusive mode counts [From, To] and adds one calendar day versus exclusive counting (same day → 1).',
  },
  {
    question:
      'What is the difference between calendar days and business days?',
    answer:
      'Calendar days count every date in the range. Business days keep only selected weekdays after Exclude weekends and after manual holiday/Custom Time exclusions.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. February 29 inside a counted range adds one calendar day versus the same month/day pair in a non-leap year (e.g. 2024-01-01 → 2025-01-01 = 366 exclusive days).',
  },
  {
    question: 'Can I calculate days between dates in different years?',
    answer:
      'Yes. Multi-year and century spans use the same UTC date-only Gregorian arithmetic.',
  },
  {
    question: 'Can I calculate the exact number of hours between dates?',
    answer:
      'This calculator’s primary result is calendar days. Custom Time here excludes extra calendar dates from the business-day tally—it does not add clock hours. For exact D/H/M/S between datetimes, use the Date Countdown Calculator.',
  },
  {
    question: 'Does the calculator include weekends?',
    answer:
      'Calendar day totals always include weekends. Business Days with Exclude weekends (default) remove Saturdays and Sundays from the business-day count.',
  },
];
