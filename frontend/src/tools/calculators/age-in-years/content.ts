import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_YEARS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-calculate-age', label: 'How to calculate age' },
  {
    id: 'how-to-calculate-someones-age',
    label: "How do I calculate someone's age in years?",
  },
  {
    id: 'birth-date-example',
    label: 'Calculate age from birth date example',
  },
  { id: 'calculate-date-of-birth', label: 'Calculate date of birth' },
  { id: 'other-tools', label: 'Other useful tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_YEARS_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate my age in years?',
    answer:
      'Subtract years carefully: take the year difference, then reduce by one if this year’s birthday has not occurred yet. Remaining months and days follow calendar borrow rules—this calculator does that automatically.',
  },
  {
    question: 'How do I calculate someone\'s exact age?',
    answer:
      'Use their date of birth and a reference date. Completed years, months, and days come from calendar arithmetic, not days÷365.',
  },
  {
    question: 'What is chronological age?',
    answer:
      'Chronological age is the completed calendar time since birth on a chosen as-of date, usually expressed in years, months, and days.',
  },
  {
    question: 'What happens if I was born on February 29?',
    answer:
      'Leap-day births follow Omega’s shared Age Calculator borrow rules. For example, February 29, 2000 to February 28, 2001 is 0 years, 11 months, 30 days—not a full year until the next anniversary progression.',
  },
  {
    question: 'Does a leap year affect age calculation?',
    answer:
      'Yes. February 29 changes month lengths and elapsed days. Chronological Y/M/D uses those calendar facts; decimal age uses total elapsed days ÷ 365.2425.',
  },
  {
    question: 'How many days are in one year?',
    answer:
      'Common years have 365 days; leap years have 366. A mean Gregorian year is about 365.2425 days.',
  },
  {
    question: 'What is decimal age?',
    answer:
      'An approximate age = elapsed calendar days ÷ 365.2425. It is labelled approximate and is not the same as completed chronological years.',
  },
  {
    question: 'Can I calculate age between two dates?',
    answer:
      'Yes—date of birth is the start date and Current date is the end/reference date.',
  },
  {
    question: 'Can I calculate my age on a past date?',
    answer:
      'Yes—set Current date to any valid date on or after the date of birth.',
  },
  {
    question: 'Can I calculate my age on a future date?',
    answer:
      'Yes—the reference date may be in the future; birth dates cannot be after today.',
  },
  {
    question:
      'Why is subtracting birth year from current year sometimes inaccurate?',
    answer:
      'If the birthday has not occurred yet in the current year, year-only subtraction overstates age by one year.',
  },
  {
    question: 'How old will I be in 2024 if I was born in 2002?',
    answer:
      'You turn 22 in 2024 on your birthday. Before that day in 2024 you are 21; on/after it you are 22. Exact Y/M/D needs the full birth and as-of dates.',
  },
  {
    question: 'How old is the oldest person ever?',
    answer:
      'Verified longevity records change over time and depend on documentation standards. Use current reputable record lists rather than a fixed number on this page.',
  },
];
