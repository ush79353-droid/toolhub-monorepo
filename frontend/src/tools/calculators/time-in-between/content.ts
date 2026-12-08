import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'tib-how', label: 'How do I use this time in between calculator?' },
  { id: 'tib-similar', label: 'Other tools similar to time in between calculator' },
  { id: 'tib-faq', label: 'FAQs' },
];

export const TIB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the elapsed time between 2:16 AM and 8:10 PM?',
    answer:
      'The elapsed time between 2:16 AM and 8:10 PM is 17 hours and 54 minutes. In 24-hour form: 20:10 − 02:16 = 17:54.',
  },
  {
    question: 'How do I calculate the time in minutes between two times?',
    answer:
      'Convert both times to 24-hour form, subtract, then convert the difference to minutes. Example: 9:20 AM to 5:44 PM → 17:44 − 09:20 = 8 h 24 min = 504 minutes.',
  },
  {
    question:
      'How do I calculate time between two times when the result crosses midnight?',
    answer:
      'If the end clock time is earlier than the start, treat the end as the next day. Example: 10:00 PM to 6:00 AM → 2 hours to midnight + 6 hours = 8 hours.',
  },
  {
    question: 'Can I calculate time differences in seconds?',
    answer:
      'Yes. Both calculators accept seconds so you can measure differences down to the second.',
  },
  {
    question: 'What is the difference between elapsed time and clock time?',
    answer:
      'Elapsed time is a duration between two HMS values (hours may exceed 24). Clock time is a time of day (with 12/24-hour and overnight wrap). Use each panel for its matching input style.',
  },
];
