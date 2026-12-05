import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MBTD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-a-month', label: 'What is a month?' },
  {
    id: 'example',
    label: 'Example of calculating the number of months between dates',
  },
  {
    id: 'how-to-use',
    label:
      'How to use the months between two dates calculator to find the number of months between two dates',
  },
  { id: 'related-tools', label: 'Other time counter calculators' },
  { id: 'months-between-faq', label: 'FAQs' },
];

export const MBTD_FAQS: readonly FAQItem[] = [
  {
    question: 'How many days are in 4 months?',
    answer:
      'It depends which four calendar months you mean. For example, Jan 1–May 1 is exactly 4 complete months but the day count varies (120–121+ days depending on leap years). Always use the actual dates.',
  },
  {
    question: 'How many weeks does a month have?',
    answer:
      'Calendar months vary. An average Gregorian month is about 30.436875 days ≈ 4.348 weeks (30.436875 ÷ 7). Exact weeks depend on the selected date range.',
  },
  {
    question: 'How do I calculate the number of months between two dates?',
    answer:
      'Count completed calendar months with day-of-month borrow, then add remainingDays ÷ days in the reference month after those complete months. Or enter From and To here.',
  },
  {
    question: 'Does the calculator include the end date?',
    answer:
      'Only when Include end date is checked. That advances To by one UTC calendar day before measuring months.',
  },
  {
    question: 'Why do months have different numbers of days?',
    answer:
      'The Gregorian calendar assigns 28–31 days per month; February has 29 days in leap years.',
  },
  {
    question: 'How do leap years affect the calculation?',
    answer:
      'February 29 is a valid calendar day. Spans through leap February use 29 days when that month is the reference month for remaining days.',
  },
  {
    question: 'Can I calculate months between dates in different years?',
    answer: 'Yes—years are converted as years×12 plus the month difference.',
  },
  {
    question:
      'What is the difference between calendar months and average months?',
    answer:
      'Calendar months follow named Gregorian months with borrow. An average month (~30.436875 days) is only for approximate duration—this calculator uses calendar months.',
  },
  {
    question: 'Can I calculate partial months?',
    answer:
      'Yes. Remaining days become a fraction of the reference month length after completed months.',
  },
];
