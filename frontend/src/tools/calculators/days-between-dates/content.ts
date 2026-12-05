import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_BETWEEN_DATES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use our days between dates calculator',
  },
  {
    id: 'method',
    label:
      'What is the method used to calculate how many days there are between two dates?',
  },
  { id: 'related', label: 'Related calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_BETWEEN_DATES_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I go about calculating the days between two dates?',
    answer:
      'Subtract the start date from the end date using calendar-day indices. Across years, count full years and months with calendar borrow, then remaining days. Or enter From and To here—the calculator automates exclusive or inclusive counting.',
  },
  {
    question: 'How many days are there between the 4th and the 26th of July?',
    answer:
      'From July 4 to July 26: exclusive = 26 − 4 = 22 days. With Include end date: 22 + 1 = 23 days.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Enter From and To. The default result is the exclusive UTC calendar-day difference (same dates = 0).',
  },
  {
    question: 'Does the calculator include the starting date?',
    answer:
      'Exclusive mode excludes the starting day from the elapsed count. Inclusive mode adds one day to that span.',
  },
  {
    question: 'Does the calculator include the ending date?',
    answer:
      'Only when Include end date is checked. Otherwise the count is exclusive (To is not added as an extra day).',
  },
  {
    question:
      'What is the difference between inclusive and exclusive counting?',
    answer:
      'Exclusive = To − From in calendar days. Inclusive = exclusive + 1 (same day → 1). Example: Jul 4→Jul 26 is 22 exclusive or 23 inclusive.',
  },
  {
    question: 'How do I calculate days between different months?',
    answer:
      'Use calendar-day indices rather than fixed 30-day months. Crossing month ends and leap days is handled automatically.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. February 29 is included when it falls in the exclusive span between From and To.',
  },
  {
    question: 'Can I calculate the difference between past dates?',
    answer:
      'Yes. Past and future ranges are supported. If To is before From, the signed difference is negative and inputs are not swapped.',
  },
  {
    question: 'How do I calculate weeks between two dates?',
    answer:
      'Select weeks under Time between. Completed weeks = floor(|days|/7) with remainder days shown; the sign follows To − From.',
  },
  {
    question: 'How are months between two dates calculated?',
    answer:
      'Completed calendar months use exact-age borrow (years×12 + months), not days÷30. Include-end adjusts day/week totals only.',
  },
  {
    question: 'How are years between two dates calculated?',
    answer:
      'Completed calendar years from the exact-age engine. They are not days÷365.2425.',
  },
  {
    question: 'Why is my result different from another date calculator?',
    answer:
      'Other tools may count inclusively by default, use local midnight timestamps (DST risk), or approximate months. Compare inclusive/exclusive settings and calendar vs day-division methods.',
  },
];
