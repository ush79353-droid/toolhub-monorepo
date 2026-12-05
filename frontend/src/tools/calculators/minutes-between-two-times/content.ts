import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MBTT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How do I calculate total minutes between two times?',
  },
  {
    id: 'how-it-works',
    label: 'How does minutes between two times calculator work?',
  },
  { id: 'related-tools', label: 'Other related tools' },
  { id: 'minutes-between-faq', label: 'FAQs' },
];

export const MBTT_FAQS: readonly FAQItem[] = [
  {
    question: 'How many minutes are between 3 PM and 9 PM?',
    answer:
      'There are 360 minutes between 3 PM and 9 PM. Subtract to get 6 hours, then multiply by 60.',
  },
  {
    question: 'How many minutes are between 9 AM and 5 PM?',
    answer: 'The interval is 8 hours, equal to 480 minutes.',
  },
  {
    question: 'How do I calculate minutes between two times manually?',
    answer:
      'Convert both times to 24-hour form, convert each to seconds from midnight, subtract start from end (add 86,400 if overnight), then divide by 60 for minutes.',
  },
  {
    question: 'Can I calculate minutes between two times overnight?',
    answer:
      'Yes. When end is earlier than start, this calculator wraps to the next day (+24 hours). Example: 10 PM → 2 AM = 240 minutes.',
  },
  {
    question: 'Can I include seconds in the calculation?',
    answer:
      'Yes. Seconds become decimal minutes (seconds ÷ 60). Example: 10:00:00 → 10:01:30 = 1.5 minutes.',
  },
  {
    question: 'How many minutes are in an hour?',
    answer: 'There are 60 minutes in one hour.',
  },
  {
    question: 'How do I calculate the minutes between two times with AM and PM?',
    answer:
      'Convert both times to a consistent 24-hour format (or use this tool’s 12-hour mode with AM/PM), then subtract and convert to minutes.',
  },
];
