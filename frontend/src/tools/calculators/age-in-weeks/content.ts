import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AGE_IN_WEEKS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'age-in-weeks-calculator', label: 'Age in weeks calculator' },
  { id: 'how-to-calculate', label: 'How to calculate your age in weeks' },
  {
    id: 'baby-age-in-weeks',
    label: "How to calculate your baby's age in weeks",
  },
  { id: 'other-calculators', label: 'Your age in other calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const AGE_IN_WEEKS_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I calculate my age in weeks?',
    answer:
      'Count exclusive elapsed calendar days between your date of birth and the reference date, then divide by 7. Completed weeks are floor(days÷7); remaining days are days%7.',
  },
  {
    question: 'I turn 29 today, what is my age in weeks?',
    answer:
      'It depends on your exact date of birth and the selected reference date. Enter those dates here for the decimal and completed-week totals.',
  },
  {
    question: 'How many weeks old is my 11-month-old baby?',
    answer:
      'Eleven average Gregorian months ≈ 11 × 4.345 ≈ 47.8 weeks. Exact age in weeks depends on the real birth and as-of dates—use the calculator for a precise day-based count.',
  },
  {
    question: 'How many weeks are in a year?',
    answer:
      'A common year has 365 ÷ 7 ≈ 52.142857 weeks (52 weeks + 1 day). A leap year has 366 ÷ 7 ≈ 52.285714 weeks (52 weeks + 2 days).',
  },
  {
    question: 'How many days are in a week?',
    answer: '7 days.',
  },
  {
    question: 'How many weeks are in a month?',
    answer:
      'It varies. An approximate mean is about 4.345 weeks per Gregorian month (365.2425 ÷ 12 ÷ 7).',
  },
  {
    question: 'How many weeks are in 40 weeks of pregnancy?',
    answer:
      'Forty weeks is the common full-term pregnancy reference counted from the first day of the last menstrual period—about 280 days. This is educational only, not clinical advice.',
  },
  {
    question: 'How many weeks are in 9 months?',
    answer:
      'Approximately 9 × 4.345 ≈ 39.1 weeks. Calendar months differ in length, so exact week counts need dates.',
  },
  {
    question: 'How do I calculate completed weeks?',
    answer:
      'Completed weeks = floor(elapsed days ÷ 7). Remaining days = elapsed days % 7.',
  },
  {
    question: 'Does a leap year affect age in weeks?',
    answer:
      'Yes. Elapsed days include February 29 when present, so the week total increases by that extra day.',
  },
  {
    question: 'Can I calculate my age in weeks from a past date?',
    answer:
      'Yes—set Current date to any valid date on or after the date of birth.',
  },
  {
    question: 'Can I calculate my age in weeks using a future date?',
    answer:
      'Yes—the reference date may be in the future; birth dates cannot be after today.',
  },
  {
    question: 'What is the difference between age in weeks and age in months?',
    answer:
      'Weeks come from elapsed days ÷ 7. Calendar months use year/month/day borrow rules and are not the same as weeks÷4.345.',
  },
];
