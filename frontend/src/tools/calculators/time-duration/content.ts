import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TDUR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-time', label: 'What is time?' },
  {
    id: 'elapsed-howto',
    label: 'How to use the elapsed time calculator',
  },
  {
    id: 'clock-howto',
    label: 'How to use the clock time calculator',
  },
  {
    id: 'manual',
    label: 'How to calculate time duration manually',
  },
  { id: 'time-duration-faq', label: 'FAQs' },
];

export const TDUR_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate time duration?',
    answer:
      'Enter a start and end time, convert both to seconds, subtract, then normalize back to hours, minutes, and seconds. Use the elapsed card for duration counters and the clock card for AM/PM or 24-hour clock times.',
  },
  {
    question: 'How do I write time duration?',
    answer:
      'Common forms: “2 hours”, “2 hours 30 minutes”, “2 hours 30 minutes 45 seconds”, or compact 02:30:45.',
  },
  {
    question: 'How do I determine the duration of time intervals in hours?',
    answer:
      'Total hours = total seconds ÷ 3600. Fractional hours come from remaining minutes/seconds (e.g. 30 minutes = 0.5 hour).',
  },
  {
    question: 'What is 12:30 AM in 24-hour format?',
    answer:
      '00:30. Midnight is 12:00 AM → 00:00; 12:30 AM is thirty minutes after midnight.',
  },
  {
    question: 'How many hours are between two times?',
    answer:
      'Use the clock calculator for clock times or the elapsed calculator for HMS counters. Example: 08:30 AM → 05:45 PM = 9 hours 15 minutes.',
  },
  {
    question: 'How do I calculate duration across midnight?',
    answer:
      'Enable “next day / overnight,” or leave auto-wrap on when end is earlier than start. Example: 10:30 PM → 02:15 AM = 3 hours 45 minutes.',
  },
  {
    question: 'How do I calculate elapsed minutes?',
    answer:
      'Total minutes = total seconds ÷ 60 (or hours×60 + minutes). The result panel also lists signed seconds.',
  },
  {
    question: 'How do I calculate duration in seconds?',
    answer: 'T = h×3600 + m×60 + s for each time; duration D = Te − Ts (with overnight wrap when applicable).',
  },
  {
    question: 'What is the difference between elapsed time and clock time?',
    answer:
      'Elapsed counters can exceed 23 hours as free durations. Clock times are points on a 12/24-hour day and need AM/PM or 0–23 hours.',
  },
  {
    question: 'How do I calculate a time interval manually?',
    answer:
      'Convert to seconds, subtract, convert back—or subtract with borrowing (60 seconds / 60 minutes). Example: 16:45:30 − 09:15:20 = 07:30:10.',
  },
];
