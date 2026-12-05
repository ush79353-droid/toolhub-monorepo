import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SIX_MONTH_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-calculate',
    label: 'How to calculate what date is 6 months from today',
  },
  {
    id: 'how-it-works',
    label: 'How does the 6 month calculator work?',
  },
  { id: 'similar-tools', label: 'Other similar tools' },
  { id: 'faqs', label: 'FAQs' },
];

export const SIX_MONTH_FAQS: readonly FAQItem[] = [
  {
    question: 'What day is 6 months from today, if today is June 26?',
    answer:
      'Using calendar-month arithmetic, June 26 plus six months is December 26 of the same year. Enter June 26 as From with Time between set to 6 months to confirm.',
  },
  {
    question: 'How do I calculate 6 months from today, if today is December 1?',
    answer:
      'Add six calendar months to December 1 to get June 1 of the following year. Month-end starting dates clamp to the last valid day of the destination month when needed.',
  },
  {
    question: 'What date is six months from today?',
    answer:
      'Enter today’s date in From with 6 months. The To field shows the clamped calendar-month result. It is not a fixed 180-day offset.',
  },
  {
    question: 'What date was six months ago?',
    answer:
      'Enter today’s date in To to run reverse mode. From becomes the date six calendar months earlier.',
  },
  {
    question: 'How many days are in six months?',
    answer:
      'It depends on which months you cross. Six calendar months may span about 181–184 days (or other totals near month boundaries)—never assume exactly 180.',
  },
  {
    question: 'Is six months always 180 days?',
    answer:
      'No. This calculator uses calendar months. For a fixed day count, switch the unit to days or use a day calculator.',
  },
  {
    question: 'How do I calculate six months before a date?',
    answer:
      'Set To to that date, keep 6 months, and leave From empty. Reverse mode subtracts six calendar months with the same include-end rule.',
  },
  {
    question: 'How does the calculator handle February?',
    answer:
      'February has 28 days in common years and 29 in leap years. Month arithmetic clamps invalid days (for example January 31 + 1 month → February 28/29).',
  },
  {
    question: 'What happens when the starting date is the 31st?',
    answer:
      'If the destination month is shorter, the result clamps to that month’s last day (August 31 + 6 months → February 28/29).',
  },
  {
    question: 'Does a leap year affect six-month calculations?',
    answer:
      'Yes when February 29 is involved as a start date or clamp target. Example: February 29, 2024 + 6 months → August 29, 2024.',
  },
  {
    question:
      'What is the difference between six calendar months and 180 days?',
    answer:
      'Calendar months keep the same day-of-month when possible (June 26 → December 26). 180 days is a fixed day count that lands on a different date.',
  },
  {
    question: 'Can I calculate six months in reverse?',
    answer: 'Yes—enter a To date and the calculator fills From.',
  },
  {
    question: 'Can I calculate a custom number of months?',
    answer:
      'Yes. Change Time between to any positive whole number of months (or switch units to days/weeks/years).',
  },
  {
    question: 'Does Include end date change the result?',
    answer:
      'For month/year units, inclusive mode applies the calendar-month offset then shifts by one day so day-span inclusivity matches the checkbox. Exclusive mode leaves the pure calendar-month date.',
  },
];
