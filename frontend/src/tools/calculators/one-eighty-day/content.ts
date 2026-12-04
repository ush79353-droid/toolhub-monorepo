import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ONE_EIGHTY_DAY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate-today',
    label: 'How to calculate 180 days from today',
  },
  {
    id: 'how-it-works',
    label: 'How does the 180 days from a date calculator work?',
  },
  {
    id: 'similar-tools',
    label: 'Other similar tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const ONE_EIGHTY_DAY_FAQS: readonly FAQItem[] = [
  {
    question:
      'What is the date 180 days from today, if today is August 1?',
    answer:
      'It depends on the year and whether Include end date is checked. Enter August 1 as From with 180 days exclusive to get the exact To date for that year—the engine accounts for month lengths and leap days automatically.',
  },
  {
    question: 'How do I calculate 180 days from December 1?',
    answer:
      'Set From to December 1, keep Time between at 180 days, leave Include end date unchecked for exclusive counting, and read the calculated To date.',
  },
  {
    question: 'Can I calculate 180 days ago?',
    answer:
      'Yes. Edit the To date (or set To and leave From empty) to run reverse mode—the calculator subtracts the same duration with the same include-end rule to find From.',
  },
  {
    question: 'Does the calculator include the ending date?',
    answer:
      'Only when Include end date is checked. By default it is unchecked, so To is excluded from the count (elapsed days = To − From).',
  },
  {
    question:
      'What is the difference between 180 calendar days and 180 working days?',
    answer:
      'Calendar days count every day in the span. Working days follow your selected weekdays (default Monday–Friday), optionally exclude weekends, and can subtract manual holidays or custom excluded dates under Working time / Custom time.',
  },
];
