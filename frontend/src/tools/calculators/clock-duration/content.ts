import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CLOCK_DURATION_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How to calculate time between two different clock hours?',
  },
  {
    id: 'how-to-use',
    label: 'How to use the clock duration calculator?',
  },
  { id: 'other-tools', label: 'Other time-related tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const CLOCK_DURATION_FAQS: readonly FAQItem[] = [
  {
    question: 'How many hours is 8 am to 5 pm?',
    answer: '8:00 AM to 5:00 PM is 9 hours (same calendar day).',
  },
  {
    question: 'How many minutes is 10:30 to 11:15?',
    answer: '10:30 to 11:15 is 45 minutes.',
  },
  {
    question: 'How to calculate hours worked?',
    answer:
      'Convert start and end to a common format, subtract start from end (wrap overnight if the shift crosses midnight), then subtract unpaid breaks separately if needed. This tool does not auto-deduct lunch.',
  },
  {
    question: 'How do I calculate time between AM and PM?',
    answer:
      'Use 12-hour mode with AM/PM radios, or switch to 24-hour. The calculator converts both times to seconds from midnight before subtracting.',
  },
  {
    question: 'Can this calculator calculate overnight hours?',
    answer:
      'Yes. If end is earlier than (or equal to, for a full wrap) start, it treats end as the next day (+24 hours), except identical times which return 0.',
  },
  {
    question: 'What is the difference between 12-hour and 24-hour time?',
    answer:
      '12-hour uses 1–12 with AM/PM. 24-hour uses 0–23 from midnight. Both describe the same moments on a clock.',
  },
  {
    question: 'Can I include seconds?',
    answer: 'Yes—start and end both accept hours, minutes, and seconds.',
  },
  {
    question: 'How do I calculate a shift crossing midnight?',
    answer:
      'Enter evening start and early-morning end; overnight wrap adds 24 hours when end is before start (e.g., 11:30 PM → 1:30 AM = 2 hours).',
  },
  {
    question: 'What happens if start and end times are identical?',
    answer: 'The duration is 0 hours, 0 minutes, 0 seconds.',
  },
  {
    question: 'Does this calculator automatically subtract lunch breaks?',
    answer:
      'No. Subtract unpaid breaks yourself from the gross clock duration.',
  },
  {
    question: 'How do I calculate working hours?',
    answer:
      'Enter shift start and end (overnight if needed), read the clock duration, then subtract breaks. For multi-day or payroll rules, use specialized timesheet tools.',
  },
];
