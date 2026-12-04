import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ADDING_HOURS_MINUTES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use this adding hours and minutes calculator',
  },
  { id: 'how-to-add', label: 'How to add hours and minutes' },
  { id: 'related-tools', label: 'Other exciting time adding tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const ADDING_HOURS_MINUTES_FAQS: readonly FAQItem[] = [
  {
    question: 'How many minutes are there in an hour?',
    answer:
      'One hour contains exactly 60 minutes. If it is 9:40 a.m. and you want to reach 10:00 a.m., you need the remaining 20 minutes of that hour.',
  },
  {
    question: 'How do I find 125 minutes after 2 o’clock in the afternoon?',
    answer:
      'Convert 125 minutes: 125 − 60 = 65, then 65 − 60 = 5, so 125 minutes = 2 hours 5 minutes. Add that to 2:00 p.m. to get 4:05 p.m. This calculator adds durations; for clock arithmetic you still start from a wall-clock time.',
  },
  {
    question: 'How do I add hours and minutes together?',
    answer:
      'Add minutes first, carry every full 60 minutes into hours, then add the hour totals. Example: 1h 45m + 2h 33m → 45+33=78 minutes → 1h + 18m carry → hours 1+2+1 = 4 → 4 hours 18 minutes.',
  },
  {
    question: 'How do I add multiple time values?',
    answer:
      'Set Number of time entries (1–20), fill Hours and Minutes for each row, and read Total time. Use the row Sign control to subtract a duration.',
  },
  {
    question: 'How many minutes make an hour?',
    answer: '60 minutes make one hour.',
  },
  {
    question: 'How do I convert minutes into hours?',
    answer:
      'Divide by 60. Whole hours are the quotient; the remainder is leftover minutes. 90 minutes = 1 hour 30 minutes.',
  },
  {
    question: 'How do I convert hours into minutes?',
    answer: 'Multiply by 60. Two hours = 120 minutes.',
  },
  {
    question: 'What is 90 minutes in hours?',
    answer: '90 ÷ 60 = 1 hour with 30 minutes remaining → 1 hour 30 minutes.',
  },
  {
    question: 'What is 150 minutes in hours?',
    answer: '150 ÷ 60 = 2 hours with 30 minutes remaining → 2 hours 30 minutes.',
  },
  {
    question: 'Can I add more than 24 hours?',
    answer:
      'Yes. Totals never wrap at 24 hours—26 hours stays 26 hours (or 26h 0m).',
  },
  {
    question: 'Can I enter 20 time values?',
    answer:
      'Yes. The entry selector supports 1 through 20 rows. Increasing the count preserves existing values; decreasing keeps the first N rows.',
  },
  {
    question: 'How are extra minutes converted into hours?',
    answer:
      'Every 60 minutes becomes 1 hour in the total. Entering 90 minutes in a Minutes field contributes 1h 30m toward the sum.',
  },
  {
    question: 'Can I subtract hours and minutes?',
    answer:
      'Yes—set a row’s Sign to −. Example: +4h 0m and −4h 15m totals −15 minutes.',
  },
  {
    question: 'How do I calculate total working hours?',
    answer:
      'Add each work block as a Time row (hours and minutes). The Total time field shows the combined duration without a 24-hour wrap.',
  },
];
