import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WORKING_DAYS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'working-days', label: 'Working days' },
  {
    id: 'how-many-working-days',
    label: 'How many working days between two dates',
  },
  {
    id: 'using-working-days-counter',
    label: 'Calculating working days with our working days counter',
  },
  { id: 'other-relevant-calculators', label: 'Other relevant calculators' },
  { id: 'working-days-faq', label: 'FAQs' },
];

export const WORKING_DAYS_FAQS: readonly FAQItem[] = [
  {
    question: 'How many working days are in December 2022?',
    answer:
      'December 2022 has 31 calendar days and 9 weekend days (Saturday/Sunday). With Monday–Friday working days and no extra holidays, working days = 31 − 9 = 22. Enter Dec 1–31 2022, exclude weekends, include the end date, and leave holidays empty to reproduce this.',
  },
  {
    question: 'How do you calculate the last working day after resignation?',
    answer:
      'Employment notice rules vary. Identify whether the notice period counts calendar days or working days, enter the relevant start and end dates, choose the correct working-day mode, add holidays that must be excluded, and read the working-day count. This calculator does not determine legal notice requirements.',
  },
  {
    question: 'What is the difference between working days and calendar days?',
    answer:
      'Calendar days count every date in the range. Working days apply weekend rules and optional holiday exclusions.',
  },
  {
    question: 'Does “Include the end date” change the result?',
    answer:
      'Yes. When checked, the end date counts if it qualifies as a working day. When unchecked, the end date is never counted.',
  },
  {
    question: 'What happens if a holiday falls on a weekend?',
    answer:
      'When weekends are already excluded, a Saturday/Sunday holiday is not double-counted. Holiday exclusions only remove days that would otherwise be working days.',
  },
];
