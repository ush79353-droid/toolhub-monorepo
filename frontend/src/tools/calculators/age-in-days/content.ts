import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_DAYS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate', label: 'How to calculate age in days' },
  {
    id: 'how-it-works',
    label: 'How does the Age in Days Calculator work?',
  },
  { id: 'understanding', label: 'Understanding your age in days' },
  { id: 'similar-tools', label: 'Other similar calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_DAYS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my age in days?',
    answer:
      'Enter your date of birth and a reference date (or use Today). The calculator counts exclusive elapsed calendar days between those dates—birth date is day zero.',
  },
  {
    question: 'How many days old am I if I am 25 years old?',
    answer:
      'It depends on your exact birth date, the as-of date, and which leap days fall in between. Twenty-five calendar years is not always 25 × 365 days.',
  },
  {
    question: 'How many days are in one year?',
    answer:
      'A common year has 365 days. A leap year has 366 days (February 29).',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. UTC date-only day counts include February 29 when it exists. Century years follow Gregorian rules (2000 is a leap year; 1900 is not).',
  },
  {
    question: 'Does the calculator include the day I was born?',
    answer:
      'No as an extra elapsed day. Same birth and as-of dates yield 0 days. The next calendar day is 1 day old.',
  },
  {
    question: 'Can I calculate my age in days as of another date?',
    answer:
      'Yes—change Calculate Age As Of, or click Today to reset the reference to the local calendar date.',
  },
  {
    question: 'How many weeks are in my age in days?',
    answer:
      'Completed weeks = floor(total days ÷ 7). Remaining days = total days mod 7.',
  },
  {
    question: 'How many days old is a newborn?',
    answer:
      'On the birth date the elapsed day count is 0. After one full calendar day it is 1.',
  },
  {
    question: 'How many days are in 100 years?',
    answer:
      'About 36,524 days if you count leap days across a typical Gregorian century span, but the exact total depends on which century and which endpoints you choose.',
  },
  {
    question: 'How do I calculate days between two dates?',
    answer:
      'Enter the earlier date as Date of Birth and the later date as Calculate Age As Of. The primary result is the exclusive day difference.',
  },
  {
    question: 'Can I calculate age using a historical date?',
    answer:
      'Yes—any valid Gregorian civil date from year 1–9999 is accepted for both fields.',
  },
  {
    question: 'Can I calculate my future age in days?',
    answer:
      'Yes. Set Calculate Age As Of to a future date. Date of birth cannot be in the future.',
  },
  {
    question: 'Why does my age in days change every day?',
    answer:
      'Each new local calendar day increases the exclusive elapsed-day count by one when the as-of date is today.',
  },
  {
    question: 'What happens if I was born on February 29?',
    answer:
      'Day totals still count every calendar day. Calendar Y/M/D age uses the shared Age Calculator rules (anniversary observed on March 1 in non-leap years).',
  },
  {
    question: 'Are age in days and calendar age the same?',
    answer:
      'No. Age in days is a pure day count. Calendar age is years, months, and days with month-length borrowing. Both are shown.',
  },
];
