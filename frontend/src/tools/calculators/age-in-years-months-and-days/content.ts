import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_YMD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How do I calculate age in years, months, and days?',
  },
  {
    id: 'age-on-a-date',
    label:
      'How old will someone be/how old someone was on a specific date',
  },
  { id: 'other-tools', label: 'Other tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_YMD_FAQS: readonly FAQItem[] = [
  {
    question: 'How old am I if I was born in 1998?',
    answer:
      'It depends on the reference date and whether your birthday has occurred. Example as of January 1, 2025: anyone born in 1998 is 26 if their birthday already passed in 2025, otherwise 26 after that birthday—or still 26/27 depending on the exact birth day. Enter the full birth date here for exact Y/M/D.',
  },
  {
    question:
      'How do I calculate my exact age in years, months, and days?',
    answer:
      'Compare birth and reference Y/M/D, then borrow months/days when the raw day or month difference is negative. This calculator applies Omega’s Age Calculator exact-age borrow rules.',
  },
  {
    question: 'What is chronological age?',
    answer:
      'Chronological age is completed calendar time since birth on a chosen as-of date, shown as years, months, and days.',
  },
  {
    question: 'Can I calculate someone\'s age on a specific date?',
    answer:
      'Yes—set Current date to that date (wedding, event, birthday, or any as-of day on or after birth).',
  },
  {
    question: 'Can I calculate how old someone was in the past?',
    answer:
      'Yes—choose a past Current date on or after the date of birth.',
  },
  {
    question: 'Can I calculate age on a future date?',
    answer:
      'Yes—the reference date may be in the future; birth dates cannot be after today.',
  },
  {
    question: 'What happens if I was born on February 29?',
    answer:
      'Leap-day births follow the shared Age Calculator borrow convention. Example: February 29, 2000 to February 28, 2001 → 0 years, 11 months, 30 days.',
  },
  {
    question: 'Do leap years affect age calculations?',
    answer:
      'Yes. February 29 changes month lengths and elapsed days. Chronological Y/M/D uses those calendar facts.',
  },
  {
    question: 'How many days are in a month?',
    answer:
      '28–31 depending on the month (February 28, or 29 in a leap year). Borrow uses the preceding month’s actual length.',
  },
  {
    question:
      'Why is the age different when using total days divided by 365?',
    answer:
      'Days÷365 (or ÷365.2425) is an approximate decimal age. Chronological years/months/days follow calendar boundaries and birthday occurrence.',
  },
  {
    question: 'Can I calculate the age difference between two people?',
    answer:
      'This tool ages one birth date against a reference date. For two people’s difference, use the Age Difference Calculator when available, or compare each person’s chronological age on the same as-of date.',
  },
];
