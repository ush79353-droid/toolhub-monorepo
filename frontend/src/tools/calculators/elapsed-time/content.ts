import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ET_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-is-elapsed-time',
    label: 'What is elapsed time? Definition',
  },
  {
    id: 'solve-word-problems',
    label: 'How do I solve elapsed time word problems with this calculator?',
  },
  {
    id: 'similar-calculators',
    label: 'Other tools similar to this elapsed time calculator',
  },
  { id: 'elapsed-time-faq', label: 'FAQs' },
];

export const ET_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the elapsed time between 3:40 AM and 2:00 PM?',
    answer:
      '3:40 AM = 03:40 and 2:00 PM = 14:00. Difference: 14:00 − 03:40 = 10 hours 20 minutes.',
  },
  {
    question: 'How do I calculate elapsed time between two hours?',
    answer:
      'Convert both times to a common format, subtract start from end, and if the result is negative add 24 hours (next day). Convert the difference into hours, minutes, and seconds.',
  },
  {
    question: 'How do I calculate elapsed time overnight?',
    answer:
      'Enter an evening start and early-morning end. When end is earlier than start, this calculator adds 86,400 seconds. Example: 10:30 PM → 2:15 AM = 3 hours 45 minutes.',
  },
  {
    question: 'How do I calculate elapsed time in 12-hour format?',
    answer:
      'Use the Clock time duration card, select 12-hour, set AM/PM for start and end, then read the duration.',
  },
  {
    question: 'How do I calculate elapsed time in 24-hour format?',
    answer:
      'Select 24-hour mode so hours are 0–23. AM/PM controls hide. The same overnight wrap still applies when end is earlier than start.',
  },
  {
    question: 'Can elapsed time include seconds?',
    answer:
      'Yes. Both cards accept and display seconds (0–59).',
  },
  {
    question: 'How do I calculate work hours between two times?',
    answer:
      'Enter shift start and end on the clock card (overnight if needed). Subtract unpaid breaks separately—this tool does not auto-deduct lunch.',
  },
  {
    question: 'What happens when the end time is earlier than the start time?',
    answer:
      'By default the calculator treats the end as the next day and adds 24 hours to the span.',
  },
  {
    question: 'Is this elapsed time calculator free?',
    answer:
      'Yes. It runs in the browser on Omega Calculators with no account required.',
  },
];
