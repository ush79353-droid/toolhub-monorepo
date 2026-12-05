import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the month calculator — how many months between two dates?',
  },
  { id: 'what-leap', label: 'What is a leap year?' },
  { id: 'when-leap', label: 'When is a leap year?' },
  { id: 'behind', label: 'Behind the scenes of the month calculator' },
  { id: 'month-faq', label: 'FAQs' },
];

export const MO_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I find the months between two dates?',
    answer:
      'Select a starting date and an ending date. The calculator reports complete calendar months and any remaining days.',
  },
  {
    question: 'Which is the shortest month?',
    answer:
      'February — 28 days in a common year and 29 days in a leap year.',
  },
  {
    question: 'How many months does a leap year have?',
    answer:
      'Still 12 months; February simply contains one extra day.',
  },
  {
    question: 'Why is March named March?',
    answer:
      'The English name comes from Latin Martius, historically associated with Mars and an early position in the Roman calendar year.',
  },
  {
    question: 'Are all months the same length?',
    answer:
      'No. Months have 28, 29, 30, or 31 days depending on the month and leap year.',
  },
  {
    question: 'How many complete months are between two dates?',
    answer:
      'Complete months depend on both month and day. January 1 to February 1 is one complete month; January 15 to February 14 is zero complete months and 30 days.',
  },
  {
    question: 'Can I calculate months between different years?',
    answer: 'Yes — spans across multiple years are supported.',
  },
  {
    question: 'Does February affect the result?',
    answer:
      'Yes. February’s length and leap-year status change remaining days and month-end borrowing.',
  },
  {
    question: 'What is January 1 to July 1?',
    answer: '6 complete months and 0 remaining days.',
  },
  {
    question: 'What is January 15 to July 20?',
    answer: '6 complete months and 5 days.',
  },
  {
    question: 'Same start and end date?',
    answer: '0 months and 0 days.',
  },
  {
    question: 'What if the ending date is earlier?',
    answer:
      'The absolute duration is shown and a note indicates the reverse range. Inputs are not silently swapped.',
  },
  {
    question: 'Is 2024 a leap year?',
    answer: 'Yes.',
  },
  {
    question: 'Is 1900 a leap year?',
    answer: 'No — divisible by 100 but not by 400.',
  },
  {
    question: 'Is 2000 a leap year?',
    answer: 'Yes — divisible by 400.',
  },
  {
    question: 'Do you divide days by 30?',
    answer:
      'No. Primary results use calendar month arithmetic, not fixed 30-day months.',
  },
  {
    question: 'What is calendar month index difference?',
    answer:
      'Year×12 + month difference between the dates, ignoring day-of-month remainder.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Date To Date, Day Counter, Leap Year Calculator, Date Calculator, and Year tools when available.',
  },
  {
    question: 'Timezone handling?',
    answer:
      'Date fields are treated as calendar dates (YYYY-MM-DD), avoiding local/UTC day shifts in the math.',
  },
  {
    question: 'January 31 to February 28?',
    answer:
      'Less than one complete month; remaining days reflect the clamped month-end path.',
  },
  {
    question: 'Does Reload clear dates?',
    answer: 'Yes — restores empty start/end and clears results.',
  },
  {
    question: 'Does Clear keep the page open?',
    answer: 'Yes — it clears inputs without navigating away.',
  },
  {
    question: 'Share Result contents?',
    answer:
      'Start/end labels, complete months, remaining days, notes, and the page URL.',
  },
  {
    question: 'Multi-year example Dec 1 to Jan 1?',
    answer: '1 complete month.',
  },
  {
    question: 'Why not average months here?',
    answer:
      'Exact date differences need real month lengths; average months belong in duration converters like the Minute Calculator.',
  },
  {
    question: 'Invalid date messages?',
    answer: 'Invalid or incomplete dates show inline validation instead of a fake total.',
  },
  {
    question: 'February 29 to March 29 in a leap year?',
    answer: '1 complete month when both dates exist.',
  },
  {
    question: 'Inclusive end date?',
    answer:
      'Complete months use exclusive end semantics of calendar age (end minus start), not an inclusive day count.',
  },
  {
    question: '30-day vs 31-day months?',
    answer:
      'Borrowing uses the destination month’s actual length when the day-of-month does not exist.',
  },
  {
    question: 'Is the result legal for contracts?',
    answer:
      'No — educational only. Contracts may define months differently.',
  },
  {
    question: 'Keyboard date entry?',
    answer: 'Native date inputs support keyboard entry and are labeled for assistive tech.',
  },
  {
    question: 'Leap year rule summary?',
    answer:
      'Divisible by 4; century years must also be divisible by 400.',
  },
];
