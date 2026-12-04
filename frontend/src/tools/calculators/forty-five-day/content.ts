import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FORTY_FIVE_DAY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-it-works', label: '45 day calculator' },
  {
    id: 'how-to-calculate',
    label: 'How to calculate 45 days from now',
  },
  {
    id: 'practical-uses',
    label: 'Practical uses of a 45 day calculator',
  },
  {
    id: 'similar-tools',
    label: 'Our other similar day counting tools',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const FORTY_FIVE_DAY_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate 45 days from 22nd June?',
    answer:
      'Set From to June 22 (any year), keep Time between at 45 days, leave Include end date unchecked for exclusive counting, and read To. June has 30 days, so 8 days remain after June 22; the remaining 37 days continue through July into early August. Use the calculator for the exact date in your year.',
  },
  {
    question: 'What comes 45 days after 31st of January?',
    answer:
      'Exclusive 45 days after January 31 lands on March 17 in a common year and March 16 in a leap year (February has 28 vs 29 days). Enter January 31 as From to verify for your year.',
  },
  {
    question: 'What date is 45 days from today?',
    answer:
      'Enter today’s date in From with 45 days exclusive. The To field shows the resulting calendar date. Results depend on month lengths and leap years.',
  },
  {
    question: 'What date was 45 days ago?',
    answer:
      'Enter today’s date in To (or any end date) to run reverse mode. The calculator fills From with the date 45 exclusive calendar days earlier.',
  },
  {
    question: 'How do I calculate 45 days before a date?',
    answer:
      'Set To to that date, keep 45 days, and leave From empty (or clear it). Reverse mode subtracts the duration with the same include-end rule.',
  },
  {
    question: 'Does the calculator include the starting date?',
    answer:
      'This tool uses Include end date, not include start. By default the ending date is excluded (elapsed days = To − From). Checking Include end date counts both endpoints.',
  },
  {
    question: 'What does include end date mean?',
    answer:
      'Unchecked: December 20 to December 21 is 1 elapsed day. Checked: those dates count as 2 calendar dates. Forward exclusive adds 45 days; inclusive adds 44 so the inclusive span length is 45.',
  },
  {
    question: 'How many weeks are in 45 days?',
    answer: '45 ÷ 7 = 6 weeks and 3 days (6 complete weeks with 3 days remaining).',
  },
  {
    question: 'How many months is 45 days?',
    answer:
      'About 1.5 months on average, but calendar months vary (28–31 days). Prefer calendar-day arithmetic over assuming a fixed month length.',
  },
  {
    question: 'Does February affect 45-day calculations?',
    answer:
      'Yes. Spans that cross February 29 in a leap year include that day automatically via UTC civil-date arithmetic.',
  },
  {
    question: 'Can I calculate 45 business days?',
    answer:
      'No. This calculator counts calendar days only. For weekday-only spans, use Day Counter with working-day settings.',
  },
  {
    question: 'Can I use the calculator for past dates?',
    answer:
      'Yes. Forward and reverse modes work for any valid past or future civil dates.',
  },
];
