import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_OLD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'approximation',
    label: 'How to calculate how many days old you are: an approximation',
  },
  {
    id: 'exact',
    label:
      'Days old calculations: exact way to calculate how many days old you are',
  },
  {
    id: 'examples',
    label:
      'Our Days Old Calculator in action: examples of calculating how many days old you are',
  },
  { id: 'related', label: 'Other age-related tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_OLD_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my age in days?',
    answer:
      'Enter your date of birth and the date you want to measure against. The calculator subtracts UTC calendar-day indices (exclusive span). Leap years and month lengths are handled automatically.',
  },
  {
    question: 'How do I calculate how many days old was I on this date?',
    answer:
      'Keep your date of birth, change Current date to the historical date, and read the result. Example: born 1987-09-15, as of 2021-01-20 → 12,181 exclusive days.',
  },
  {
    question: 'Why does my calculated age in days not look correct?',
    answer:
      'Check leap years, month lengths, whether another tool counts inclusively, and that both dates are entered correctly. Estimates that use 365 days per year drift from exact calendar-day counts.',
  },
  {
    question: 'How many days old am I if I was born on June 14, 1978?',
    answer:
      'It depends on the Current date you choose. Enter 1978-06-14 as Date of birth and set Current date to the day you care about—the result updates automatically.',
  },
  {
    question: 'How many days are in a person\'s average age?',
    answer:
      'There is no single “average age in days.” Use your own birth date and a reference date for an exact personal count.',
  },
  {
    question: 'How many days are in one year?',
    answer:
      'Common years have 365 days; Gregorian leap years have 366. Exact age in days counts the actual calendar days in your span.',
  },
  {
    question: 'Do leap years affect my age in days?',
    answer:
      'Yes. Each February 29 that falls strictly between birth and the current date adds one day to the exclusive span.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer:
      'Yes—set Current date to any past date on or after your birth date.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer:
      'Yes—set Current date in the future. Date of birth cannot be after today.',
  },
  {
    question: 'How do I calculate my age in weeks?',
    answer:
      'Select weeks under Your age. Complete weeks = floor(days÷7); remainder days are shown.',
  },
  {
    question: 'How do I calculate my age in months?',
    answer:
      'Select months. The value is completed calendar months from exact-age borrow (not days÷30).',
  },
  {
    question: 'How do I calculate my age in years?',
    answer:
      'Select years for completed calendar years, or read the full Y/M/D calendar age in the details.',
  },
  {
    question: 'What is the difference between approximate and exact age?',
    answer:
      'Approximate methods may use 365.25 days per year. Exact mode counts real calendar days (and calendar months/years via borrow).',
  },
  {
    question: 'Does this calculator count the day I was born?',
    answer:
      'Exclusive counting treats the birth date as day zero: same day → 0 days old. Inclusive “days lived” tools may add one.',
  },
];
