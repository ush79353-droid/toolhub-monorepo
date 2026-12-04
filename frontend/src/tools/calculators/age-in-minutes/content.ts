import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_MINUTES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'age-in-minutes-calculator', label: 'Age in minutes calculator' },
  { id: 'how-to-calculate', label: 'How to calculate age in minutes' },
  { id: 'lets-find', label: "Let's find your age in minutes" },
  {
    id: 'significant-calculators',
    label: 'Significant chronological calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_MINUTES_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I calculate my age in minutes?',
    answer:
      'Count exclusive elapsed calendar days between your date of birth and the reference date, then multiply by 1,440 (24 × 60). Same dates yield 0 minutes.',
  },
  {
    question: 'How many minutes has a 90-year-old lived?',
    answer:
      'It depends on the exact birth and reference dates and leap years. A rough mean-year approximation is 90 × 365.2425 × 1,440 ≈ 47,347,428 minutes—use the calculator for an exact calendar-date total.',
  },
  {
    question: 'How old is someone born in 2007 now?',
    answer:
      'The answer depends on the selected reference date (and day of year). Enter their full date of birth and the as-of date here rather than relying on a year-only estimate.',
  },
  {
    question: 'How many minutes are in a day?',
    answer: '1,440 minutes (24 × 60).',
  },
  {
    question: 'How many minutes are in a year?',
    answer:
      'A common year has 365 × 1,440 = 525,600 minutes. A leap year has 366 × 1,440 = 527,040 minutes.',
  },
  {
    question: 'How many minutes are in a leap year?',
    answer: '527,040 minutes.',
  },
  {
    question: 'How many seconds are in a minute?',
    answer: '60 seconds.',
  },
  {
    question: 'Can I calculate my age in minutes using another date?',
    answer:
      'Yes—change Current Date, or click Today to reset to the local calendar date.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Elapsed days include February 29 when present. Century years follow Gregorian rules (2000 leaps; 1900 does not).',
  },
  {
    question: 'Does birth time affect the result?',
    answer:
      'Not in this tool. Inputs are date-only; exact birth clock time is not used. Minutes = elapsed days × 1,440.',
  },
  {
    question: 'How do I convert minutes into hours?',
    answer: 'Divide by 60. The calculator also lists total hours beside the minutes result.',
  },
  {
    question: 'How many minutes have I been alive?',
    answer:
      'Enter your date of birth and leave Current Date as today (or pick another date). The Your age field shows total minutes.',
  },
];
