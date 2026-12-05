import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TIME_ADDER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use this time adder calculator',
  },
  {
    id: 'how-to-add',
    label: 'How to add times together',
  },
  {
    id: 'related',
    label: 'Other related time tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const TIME_ADDER_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I add seconds and hours?',
    answer:
      'To add 4,560 seconds to 2 hours: divide 4,560 by 3,600 → 1.2667 hours. The whole number is 1 hour; 0.2667 × 3,600 ≈ 960 seconds → 16 minutes. Add 1 hour and 16 minutes to the original 2 hours for a final result of 3 hours and 16 minutes. This calculator does the conversion automatically when you enter hours, minutes, and seconds on each row.',
  },
  {
    question: 'What time is it 45 minutes after 10:15?',
    answer:
      '10:15 + 45 minutes = 11:00. When minutes reach or exceed 60, they carry into the next hour. This tool adds durations (not clock faces), so enter 0 hrs 45 min on a row if you only need a duration sum.',
  },
  {
    question: 'How many time values can I add?',
    answer:
      'This calculator supports between 2 and 20 time entries. Use the Number of time entries dropdown to show the rows you need.',
  },
  {
    question: 'Can I add more than 24 hours?',
    answer:
      'Yes. Totals are accumulated duration and do not reset at 24 hours. For example, 12:30:45 + 15:40:30 = 28 hours, 11 minutes, 15 seconds.',
  },
  {
    question: 'Can I add hours, minutes, and seconds together?',
    answer:
      'Yes. Each Time row has hours, minutes, and seconds fields. Empty fields count as zero.',
  },
  {
    question: 'Does the calculator automatically update the result?',
    answer:
      'Yes. Changing the entry count or any hours, minutes, or seconds field recalculates the total immediately.',
  },
];
