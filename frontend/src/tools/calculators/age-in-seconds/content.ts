import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_SECONDS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-a-second', label: 'What is a second?' },
  { id: 'how-long-is-a-second', label: 'How long is a second?' },
  { id: 'how-to-calculate', label: 'How to calculate the age in seconds?' },
  {
    id: 'examples',
    label: 'Examples of calculations of age in seconds',
  },
  {
    id: 'more-calculators',
    label: 'More than the age in seconds calculator',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_SECONDS_FAQS: readonly FAQItem[] = [
  {
    question: 'How many seconds are in a day?',
    answer: '24 × 60 × 60 = 86,400 seconds in a civil day.',
  },
  {
    question: 'How do I calculate my age in seconds?',
    answer:
      'Count exclusive elapsed calendar days between your date of birth and the reference date, then multiply by 86,400. Same dates yield 0 seconds.',
  },
  {
    question:
      'What is my age in seconds if I was born on the 2nd of February 1998?',
    answer:
      'It depends on the selected reference date under this date-only convention. Enter that birth date and an as-of date here for the exact second total.',
  },
  {
    question: 'Why are there 60 seconds in a minute?',
    answer:
      'Modern minutes inherit a sexagesimal (base-60) tradition from ancient Mesopotamian mathematics that also shaped 60 minutes in an hour.',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'How many seconds are in a week?',
    answer: '604,800 seconds (7 × 86,400).',
  },
  {
    question: 'How many seconds are in a year?',
    answer:
      'A common year has 365 × 86,400 = 31,536,000 seconds. A leap year has 366 × 86,400 = 31,622,400 seconds. A mean Gregorian year is about 31,556,952 seconds.',
  },
  {
    question: 'How many seconds are in a leap year?',
    answer: '31,622,400 seconds.',
  },
  {
    question: 'How many seconds have I lived?',
    answer:
      'Enter your date of birth and leave Current date as today (or pick another date). The Your age field shows total seconds.',
  },
  {
    question: 'How many seconds are in 100 years?',
    answer:
      'It depends on how many leap days fall in the span. Roughly 100 × 31,556,952 ≈ 3.1557 billion seconds using the mean Gregorian year—use exact dates for a precise count.',
  },
  {
    question: 'Are all years the same number of seconds?',
    answer:
      'No. Common years have 31,536,000 seconds; leap years have 31,622,400 seconds under this date-only model.',
  },
  {
    question: 'Does a leap year change my age in seconds?',
    answer:
      'Yes. Elapsed days include February 29 when it occurs, so the second total increases by an extra 86,400 for that day.',
  },
  {
    question: 'Can I calculate my age in seconds using a past date?',
    answer:
      'Yes—set Current date to any valid date on or after the date of birth.',
  },
  {
    question: 'Can I calculate my age in seconds using a future date?',
    answer:
      'Yes—the reference date may be in the future; birth dates cannot be after today.',
  },
];
