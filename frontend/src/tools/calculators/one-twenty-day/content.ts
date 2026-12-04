import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ONE_TWENTY_DAY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the 120 day calculator',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate 120 days from a date',
  },
  {
    id: 'related-day-calculators',
    label: 'Other day counting calculators of similar nature',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const ONE_TWENTY_DAY_FAQS: readonly FAQItem[] = [
  {
    question: 'Can I calculate 120 days in reverse or for the past?',
    answer:
      'Yes. Enter or edit the To date to solve for From—the calculator subtracts the same duration with the same inclusive/exclusive rule.',
  },
  {
    question: 'How can I calculate 120 days after a specific date?',
    answer:
      'Keep Time between at 120 days, set From to your start date, leave Include start date unchecked for exclusive counting, and read the To / Result date.',
  },
  {
    question: 'Can leap years affect 120 day calculations?',
    answer:
      'Yes, when February 29 falls inside the span. Calendar-day arithmetic includes that day automatically; you do not need a separate leap adjustment.',
  },
  {
    question: 'Does the calculator include the starting date?',
    answer:
      'Only if Include start date is checked. By default it is unchecked: From is day 0 and the next calendar day is day 1, so exclusive 120 days adds 120 calendar days.',
  },
];
