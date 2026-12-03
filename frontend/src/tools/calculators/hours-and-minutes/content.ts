import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-calculate', label: 'How do you calculate hours and minutes?' },
  { id: 'how-to-use', label: 'How to use the hours and minutes calculator' },
  { id: 'hours-minutes-faq', label: 'FAQs' },
];

export const HM_FAQS: readonly FAQItem[] = [
  {
    question: 'How many minutes is an hour and a half?',
    answer: 'An hour and a half equals 90 minutes.',
  },
  {
    question: 'How to convert hours and minutes to decimals?',
    answer:
      'Divide the minutes by 60 and add the result to the whole hours. Example: 4 hours 15 minutes → 15 ÷ 60 = 0.25 → 4 + 0.25 = 4.25 hours.',
  },
  {
    question: 'How to add hours and minutes on a calculator?',
    answer:
      'Add hours separately, add minutes separately, convert every 60 minutes into one hour, then combine the totals. Or convert everything to minutes first, sum, and normalize.',
  },
  {
    question: 'How do you calculate hours and minutes worked?',
    answer:
      'Record start and end times, calculate the elapsed duration, subtract unpaid breaks, then combine daily durations when calculating weekly working hours.',
  },
  {
    question: 'How many minutes are in 2 hours?',
    answer: '120 minutes.',
  },
  {
    question: 'How many hours are in 180 minutes?',
    answer: '3 hours.',
  },
  {
    question: 'How do you convert decimal hours to hours and minutes?',
    answer:
      'Take the whole-number hours, then multiply the decimal fraction by 60 for minutes. Example: 2.5 → 2 hours and 0.5 × 60 = 30 minutes.',
  },
  {
    question: 'What does this Hours and Minutes Calculator do?',
    answer:
      'It sums multiple hours-and-minutes rows into one normalized total and offers a separate Converter for common unit changes.',
  },
  {
    question: 'How many rows can I add?',
    answer: 'From 1 to 10 rows. The default is 3.',
  },
  {
    question: 'Do empty fields count?',
    answer: 'Yes—empty hours or minutes are treated as zero for the total.',
  },
  {
    question: 'Why must minutes be 0–59?',
    answer:
      'This calculator stores minutes per row in clock range. Enter larger durations as extra hours instead of 60+ minutes in one field.',
  },
  {
    question: 'What if minutes total 104?',
    answer:
      'Across rows, 104 minutes become 1 hour and 44 minutes in the normalized total.',
  },
  {
    question: 'Does the total wrap at 24 hours?',
    answer:
      'No. Totals can exceed 24 hours; they stay as duration hours and minutes.',
  },
  {
    question: 'Is Share Result available with an empty total?',
    answer:
      'Share is most useful once you have entered times; the summary includes rows, total, and the page URL.',
  },
  {
    question: 'What does Reload Calculator do?',
    answer:
      'It restores three empty rows, resets the converter defaults, and clears validation messages.',
  },
  {
    question: 'What does Clear All Changes do?',
    answer:
      'It clears entered values and resets to the default three-row layout without leaving the page.',
  },
  {
    question: 'How many minutes are in 7 hours 35 minutes?',
    answer: '455 minutes (7 × 60 + 35).',
  },
  {
    question: 'How do I get decimal hours from the total?',
    answer:
      'The results panel shows decimal hours. You can also open Converter → hours + minutes → decimal hours.',
  },
  {
    question: 'How many seconds are in 2 hours 30 minutes?',
    answer: '9,000 seconds (150 minutes × 60).',
  },
  {
    question: 'Can I convert minutes to hours in the Converter?',
    answer:
      'Yes—choose Minutes → hours and enter the minute amount (e.g., 180 → 3 hours).',
  },
  {
    question: 'Does the Converter change my row total?',
    answer:
      'No. Converter state is independent of the multi-row adder.',
  },
  {
    question: 'How do I add 4h 56m and 6h 48m by hand?',
    answer:
      'Hours 4 + 6 = 10. Minutes 56 + 48 = 104 → 1h 44m. Combined: 11 hours 44 minutes.',
  },
  {
    question: 'What is 5h 50m + 4h 40m + 2h 35m?',
    answer: '785 minutes → 13 hours 5 minutes.',
  },
  {
    question: 'What is 1h 50m + 2h 50m + 3h 50m?',
    answer: '8 hours 30 minutes.',
  },
  {
    question: 'Are negative times allowed?',
    answer: 'No. Negative values are rejected with a clear validation message.',
  },
  {
    question: 'Can hours be larger than 24?',
    answer:
      'Yes—enter large whole-hour values when summing long durations (within the tool’s upper limit).',
  },
  {
    question: 'How is total minutes computed?',
    answer:
      'Each row contributes (hours × 60) + minutes; the tool sums those integer minutes.',
  },
  {
    question: 'Will increasing row count erase my entries?',
    answer:
      'No. Existing values are kept; new blank rows are appended.',
  },
  {
    question: 'What happens when I decrease the row count?',
    answer:
      'Rows beyond the selected count are removed. Remaining rows keep their values.',
  },
  {
    question: 'Is this a payroll or timesheet system?',
    answer:
      'No—it is an educational duration adder. It does not apply labor law or payroll rules.',
  },
  {
    question: 'How many minutes are in one hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How do I convert 2.75 decimal hours?',
    answer: '2.75 × 60 = 165 minutes → 2 hours 45 minutes.',
  },
  {
    question: 'Related tools for richer time math?',
    answer:
      'Try Add Time (hours/minutes/seconds rows), Hours Calculator, Time Card, or Day Counter for related workflows.',
  },
];
