import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ADD_DAYS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'counting-days',
    label: 'Counting days with the days addition calculator',
  },
  {
    id: 'features',
    label: 'Include end date, working time, and custom time features',
  },
  { id: 'similar-tools', label: 'Other relevant tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const ADD_DAYS_FAQS: readonly FAQItem[] = [
  {
    question: 'How many days are between June 1st and August 31st?',
    answer:
      'Exclusive (elapsed) days from June 1 to August 31 equal 91. Inclusive counting of both endpoints equals 92 calendar dates. Enter those dates with Include end date unchecked vs checked to see both totals.',
  },
  {
    question: 'How many weekend days are there in 2024?',
    answer:
      '2024 is a leap year with 366 days = 52 complete weeks plus two extra weekdays. January 1, 2024 was a Monday, so the two extra days were Monday and Tuesday—neither a weekend day. Therefore 2024 has 52 × 2 = 104 weekend days.',
  },
  {
    question: 'How do I add days to a date?',
    answer:
      'Set From to the starting date, enter a positive duration in Time between (unit days), and read the calculated To. Example: January 1, 2024 + 366 days → January 1, 2025.',
  },
  {
    question: 'How do I subtract days from a date?',
    answer:
      'Enter a negative duration (for example −366) with From set, or edit To alone to reverse-calculate From. January 1, 2025 − 366 days → January 1, 2024.',
  },
  {
    question: 'How many days are between two dates?',
    answer:
      'Fill both From and To. The result shows exclusive elapsed days and inclusive calendar dates, plus working-day totals when configured.',
  },
  {
    question: 'Does the calculator include the end date?',
    answer:
      'Only when Include end date is checked. By default it is unchecked, so To is excluded (elapsed days = To − From).',
  },
  {
    question:
      'What is the difference between elapsed days and inclusive days?',
    answer:
      'Elapsed (exclusive) days count the gap between dates. Inclusive days count both endpoints. January 1 to January 31 is 30 elapsed days and 31 inclusive dates.',
  },
  {
    question: 'How do I count only working days?',
    answer:
      'Expand Working time, choose weekdays that count as workdays, and optionally exclude weekends. The result lists working days separately from calendar days. No automatic holiday calendar is loaded.',
  },
  {
    question: 'Can I exclude Saturdays and Sundays?',
    answer:
      'Yes—Exclude weekends is on by default under Working time. Untick it or add Saturday/Sunday as working days if your schedule differs.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. UTC civil-date arithmetic includes February 29 when it exists. January 1, 2024 + 366 days lands on January 1, 2025 because 2024 is a leap year.',
  },
  {
    question: 'Can I add negative days?',
    answer:
      'Yes. Negative Time between values subtract from From. Zero is also allowed and leaves the civil date unchanged (exclusive).',
  },
  {
    question: 'Can I calculate days across different years?',
    answer:
      'Yes. Cross-year and multi-year spans use exact calendar days, not approximate months.',
  },
  {
    question: 'How do I calculate a deadline?',
    answer:
      'Enter the start date in From and the allowed duration in Time between, or enter the deadline in To and reverse-calculate the start. Confirm critical deadlines with the official counting rules that apply to your case.',
  },
  {
    question:
      'What happens when I enter the same starting and ending date?',
    answer:
      'Exclusive elapsed days are 0; inclusive counting is 1 calendar date. Working-day totals follow that same one-day span when include-end is checked.',
  },
];
