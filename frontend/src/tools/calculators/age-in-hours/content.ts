import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_HOURS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-an-hour', label: 'What is an hour?' },
  { id: 'history-of-an-hour', label: 'History of an hour' },
  { id: 'how-to-find', label: 'How to find your age in hours' },
  { id: 'how-to-use', label: 'How to use our age in hours calculator' },
  {
    id: 'more-calculators',
    label: 'More chronological age calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_HOURS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you calculate your age in hours?',
    answer:
      'Count exclusive elapsed calendar days between your date of birth and the reference date, then multiply by 24. Same dates yield 0 hours.',
  },
  {
    question: 'Why are there 60 minutes in an hour?',
    answer:
      'Modern hours inherit a sexagesimal (base-60) tradition used in ancient Mesopotamian mathematics and later timekeeping, which also shaped 60 seconds in a minute.',
  },
  {
    question:
      'How old am I in hours if my date of birth is January 1, 2000?',
    answer:
      'It depends on the reference date. As of January 1, 2025 under this date-only convention: 9,132 elapsed days × 24 = 219,168 hours.',
  },
  {
    question: 'How many hours are in a year?',
    answer:
      'A common year has 365 × 24 = 8,760 hours. A leap year has 366 × 24 = 8,784 hours.',
  },
  {
    question: 'How many hours are in one day?',
    answer: '24 hours.',
  },
  {
    question: 'How many minutes are in an hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'How many hours have I lived?',
    answer:
      'Enter your date of birth and leave Current date as today (or pick another date). The Your age field shows total hours.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Elapsed days include February 29 when present. Century years follow Gregorian rules (2000 leaps; 1900 does not).',
  },
  {
    question: 'Can I calculate my age in hours using another date?',
    answer:
      'Yes—change Current date, or click Today to reset to the local calendar date.',
  },
  {
    question: 'Can I calculate the age of a newborn in hours?',
    answer:
      'On the birth date the result is 0 hours. After one full calendar day it is 24 hours under this date-only model.',
  },
  {
    question: 'Does birth time affect the result?',
    answer:
      'Not in this tool. Inputs are date-only; exact birth clock time is not used. Hours = elapsed days × 24.',
  },
  {
    question: 'How do I convert hours into days?',
    answer: 'Divide by 24. The calculator also lists total days beside the hours result.',
  },
  {
    question: 'What is the difference between age in hours and age in days?',
    answer:
      'Age in days is the elapsed day count. Age in hours is that count multiplied by 24. Calendar Y/M/D age is a separate breakdown.',
  },
];
