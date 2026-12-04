import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COUNT_HOURS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'work-hours',
    label: 'How to count your work hours in a given day',
  },
  {
    id: 'how-to-use',
    label: 'How to use our count hours calculator',
  },
  {
    id: 'exercise-example',
    label:
      'How to count the hours I spent exercising using minutes and seconds?',
  },
  { id: 'related', label: 'Related calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const COUNT_HOURS_FAQS: readonly FAQItem[] = [
  {
    question:
      'What is my average hours worked if I worked 55 hours in 5 days?',
    answer:
      'Average working hours = Total working hours ÷ Number of working days. 55 ÷ 5 = 11 hours. The average working time is 11 hours per day.',
  },
  {
    question: 'How do you count hours for payroll?',
    answer:
      'Record hours for each day, convert minutes and seconds into a common unit, add all daily totals (plus qualifying extras), then apply your payroll policy. Overtime and rounding rules depend on the employment agreement and jurisdiction.',
  },
  {
    question: 'How do I add multiple time values?',
    answer:
      'Select how many entries you need (2–20), enter each duration with its unit, optionally fill Total Time, and read the automatic sum.',
  },
  {
    question: 'How many minutes are in an hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'Can I add hours and minutes together?',
    answer:
      'Yes. Use different units on different rows—the calculator converts everything to seconds before summing.',
  },
  {
    question: 'Can I calculate time using seconds?',
    answer: 'Yes. Choose sec as the unit on any time row or Total Time.',
  },
  {
    question: 'How do I calculate total working hours?',
    answer:
      'Add each work period (and breaks if you track them) with this tool, then use the decimal hours or formatted duration for reporting.',
  },
  {
    question: 'Can I add more than two time values?',
    answer:
      'Yes. Increase Number of time entries up to 20.',
  },
  {
    question: 'What is the maximum number of entries?',
    answer: '20 time entries, plus the optional Total Time field.',
  },
];
