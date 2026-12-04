import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ADD_MINUTES_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'adding-minutes',
    label: 'Adding minutes with our add minutes calculator',
  },
  {
    id: 'subtracting-minutes',
    label: 'Subtracting minutes and negative time',
  },
  { id: 'related-calculators', label: 'Other relevant calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const ADD_MINUTES_FAQS: readonly FAQItem[] = [
  {
    question: 'Do 42 minutes and 16 minutes add up to an hour?',
    answer:
      'No. 42 + 16 = 58 minutes, which is 2 minutes less than an hour (60 − 58 = 2).',
  },
  {
    question: 'What is the difference between a minute and an arcminute?',
    answer:
      'A minute is a unit of time equal to 1/60 of an hour. An arcminute is an angular measure equal to 1/60 of a degree. They share a name but measure different quantities.',
  },
  {
    question: 'How do I add minutes together?',
    answer:
      'Enter each duration in a Time row (default unit minutes) and leave the Sign as +. The Result updates automatically.',
  },
  {
    question: 'How do I subtract minutes?',
    answer:
      'Set a row’s Sign to −. Example: 50 minutes with Sign + and 15 minutes with Sign − totals 35 minutes.',
  },
  {
    question: 'How many minutes are in an hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How many minutes are in a day?',
    answer: '24 × 60 = 1,440 minutes.',
  },
  {
    question: 'How do I convert minutes into hours?',
    answer:
      'Divide by 60, or set Result’s units to hours. 90 minutes = 1.5 hours.',
  },
  {
    question: 'How do I convert hours into minutes?',
    answer: 'Multiply by 60. Two hours = 120 minutes.',
  },
  {
    question: 'What is 90 minutes in hours?',
    answer: '90 ÷ 60 = 1.5 hours.',
  },
  {
    question: 'What is 120 minutes in hours?',
    answer: '120 ÷ 60 = 2 hours.',
  },
  {
    question: 'Can I add more than two time values?',
    answer:
      'Yes. New rows appear as you fill the last one, up to 20 entries.',
  },
  {
    question: 'Can I enter 20 values?',
    answer: 'Yes—20 is the maximum number of Time rows.',
  },
  {
    question: 'Can I use negative minutes?',
    answer:
      'Yes via the row Sign control. Negative totals are shown with a minus sign (never as −0).',
  },
  {
    question: 'How do I calculate the remaining minutes?',
    answer:
      'Add the used minutes as positive rows and the allotted total as a larger positive, or subtract used time with Sign − from a budget row.',
  },
  {
    question: 'Can I display the result in hours?',
    answer:
      'Yes—change Result’s units to hours (or seconds/days). The base sum stays in integer seconds.',
  },
  {
    question: 'Can I combine minutes and seconds?',
    answer:
      'Yes. Each row has its own unit selector. Mixed units are converted to seconds before summing.',
  },
];
