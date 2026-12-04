import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HBTT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How do I calculate hours between two times?',
  },
  {
    id: 'how-it-works',
    label: 'How does Hours Between Two Times Calculator work?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'hours-between-faq', label: 'FAQs' },
];

export const HBTT_FAQS: readonly FAQItem[] = [
  {
    question: 'How many hours are between 9:00 and 17:00?',
    answer:
      'There are 8 hours between 9:00 AM and 5:00 PM (17:00). Subtract start from end: 17 − 9 = 8. Minutes and seconds are included when provided.',
  },
  {
    question: 'How many hours are between two times?',
    answer:
      'Convert both clock times to seconds from midnight, subtract start from end, and if end is earlier than start add 86,400 seconds (overnight). Convert the difference back to hours, minutes, and seconds.',
  },
  {
    question: 'How do I calculate hours between 9 AM and 5 PM?',
    answer:
      'Use 24-hour form: 17 − 9 = 8 hours. This calculator’s default example is 9:00:00 AM → 5:00:00 PM = 8 hrs 0 min 0 sec.',
  },
  {
    question: 'How do I calculate time across midnight?',
    answer:
      'Add 24 hours to the ending time before subtracting (or let this tool wrap overnight when end < start). Example: 10:00 PM → 6:00 AM = 8 hours.',
  },
  {
    question: 'Can I calculate minutes and seconds too?',
    answer:
      'Yes. Enter hours, minutes, and seconds for both start and end; the duration shows all three units.',
  },
  {
    question: 'What if the end time is earlier than the start time?',
    answer:
      'The calculator treats that as an overnight interval ending the next day (+24 hours). Identical times return zero duration.',
  },
  {
    question: 'How many seconds are there in an hour?',
    answer: '60 × 60 = 3,600 seconds.',
  },
  {
    question: 'How many minutes are there in an hour?',
    answer: '60 minutes.',
  },
  {
    question: 'Can I calculate working hours?',
    answer:
      'Yes for a basic start–end interval. Subtract unpaid breaks separately if you need net working hours—this tool does not auto-deduct lunch.',
  },
];
