import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TBD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the time between dates calculator',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate the time between dates',
  },
  { id: 'related', label: 'Related calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const TBD_FAQS: readonly FAQItem[] = [
  {
    question: "How much time is there between New Year's and Christmas?",
    answer:
      'Between January 1 and December 25 in a common (non-leap) year the exclusive calendar difference is 358 days. With Include end date enabled the count is 359 days. In a leap year February 29 adds one day when it falls inside the span (Jan 1 → Dec 25 exclusive becomes 359 days).',
  },
  {
    question: 'How much time is there between full moons?',
    answer:
      'Consecutive full moons are separated by about 29.5 days on average (the synodic month). The exact interval varies; enter specific full-moon dates here for a precise calendar count.',
  },
  {
    question: 'How do I calculate the number of days between two dates?',
    answer:
      'Subtract the starting calendar date from the ending calendar date with Gregorian arithmetic (exclusive = To − From). Enable Include end date to count both calendar days.',
  },
  {
    question: 'Does this calculator include the end date?',
    answer:
      'Only when Include end date is checked. Off uses exclusive counting; on uses inclusive counting (same day → 1 day).',
  },
  {
    question: 'Can I calculate working days between two dates?',
    answer:
      'Yes. Expand Working Time to configure weekdays, exclude weekends, and optionally exclude manual holidays. Custom time can exclude extra dates from the working tally without changing the calendar-day total.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. February 29 is a real calendar day. Spans that include a leap day have one more exclusive day than the same month/day pair in a common year.',
  },
  {
    question: 'Can I calculate time in hours and minutes?',
    answer:
      'Yes. Choose Hours, Minutes, or Seconds under Time between. Those values are calendar days × 24 / × 1,440 / × 86,400—not DST-aware elapsed clock time.',
  },
  {
    question: 'What happens if the end date is before the start date?',
    answer:
      'The calculator shows a validation message: The end date must be on or after the start date. No duration result is shown.',
  },
];
