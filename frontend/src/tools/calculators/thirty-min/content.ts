import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const THIRTY_MIN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-much-is-30-min', label: 'How much is 30 min?' },
  {
    id: 'seconds-in-30-minutes',
    label: 'How many seconds are in 30 minutes?',
  },
  {
    id: '30-minutes-from-now',
    label: 'What time is 30 minutes from now?',
  },
  {
    id: 'how-to-use',
    label: 'How to use our 30 min calculator',
  },
  { id: 'related-calculators', label: 'Related calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const THIRTY_MIN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is 30 mins in milliseconds?',
    answer:
      '30 minutes = 1,800 seconds. Each second has 1,000 milliseconds, so 1,800 × 1,000 = 1,800,000 milliseconds.',
  },
  {
    question: 'How do I convert 1 hour and 30 minutes into minutes?',
    answer:
      '1 hour = 60 minutes. Add the extra 30 minutes: 60 + 30 = 90 minutes.',
  },
  {
    question: 'How many seconds are in 30 minutes?',
    answer: '30 × 60 = 1,800 seconds.',
  },
  {
    question: 'Is 30 minutes half an hour?',
    answer: 'Yes. 30 ÷ 60 = 0.5 hours, so 30 minutes is exactly half an hour.',
  },
  {
    question: 'How many hours is 30 minutes?',
    answer: '30 minutes = 0.5 hours.',
  },
  {
    question: 'How do I add two time durations?',
    answer:
      'Keep Number of times at 2, enter each duration with its unit, and read Total time. The engine converts every entry to seconds, sums them, and formats the result.',
  },
  {
    question: 'Can I add more than two time entries?',
    answer:
      'Yes. Raise Number of times to add together (up to 20). Extra Time N fields appear automatically.',
  },
  {
    question: 'Can I mix hours and minutes?',
    answer:
      'Yes. Each entry has its own unit selector—mix seconds, minutes, hours, and days freely.',
  },
  {
    question: 'How do I convert minutes into seconds?',
    answer:
      'Multiply by 60. Example: 30 minutes × 60 = 1,800 seconds. The calculator also reports total seconds for any sum.',
  },
  {
    question: 'How do I calculate total working time?',
    answer:
      'Enter each work block as a separate Time entry (for example 2 hr + 45 min + 30 min) and read the formatted total. This tool sums durations only—it does not apply break rules or labor law.',
  },
];
