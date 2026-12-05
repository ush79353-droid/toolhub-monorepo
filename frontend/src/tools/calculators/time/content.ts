import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'add-time', label: 'Add Time Calculator' },
  { id: 'subtract-time', label: 'Subtract Time Calculator' },
  { id: 'multiply-time', label: 'Multiply Time Calculator' },
  { id: 'divide-time', label: 'Divide Time Calculator' },
  {
    id: 'date-time',
    label: 'Date Time Calculator — Calculate the Time Between Dates',
  },
  {
    id: 'time-to-time',
    label: 'Time and Date Calculator — Time to Time Calculator',
  },
  { id: 'manual', label: 'How to calculate time manually' },
  { id: 'subtract-manual', label: 'How to subtract time without a calculator' },
  { id: 'multiply-manual', label: 'How to calculate time — multiplication' },
  { id: 'divide-manual', label: 'How to calculate time — division' },
  { id: 'time-faq', label: 'FAQs' },
];

export const TC_FAQS: readonly FAQItem[] = [
  {
    question: 'How many seconds are there in a day? How many seconds are in a year?',
    answer:
      'A day has 86,400 seconds (24×3600). A common non-leap year has 31,536,000 seconds (365×86,400); a leap year has 31,622,400 seconds (366×86,400).',
  },
  {
    question: 'What are the 60 seconds in a minute and 60 minutes in an hour?',
    answer:
      'Sexagesimal time: 60 seconds make one minute; 60 minutes make one hour. This calculator carries at 60 when normalizing results.',
  },
  {
    question: 'How do I calculate the day and second between two dates?',
    answer:
      'Use Date & Time Difference mode: enter start/end date and time. The result shows days, hours, minutes, and seconds from the UTC timestamp difference.',
  },
  {
    question: 'How do you calculate the time difference?',
    answer:
      'For durations, convert to seconds and subtract. For clocks, use Time to Time. For calendar datetimes, use Date & Time Difference.',
  },
  {
    question: 'How do I subtract time?',
    answer:
      'Choose Subtract Time, enter Time 1 and Time 2. Result may be negative if Time 2 is longer—inputs are never swapped.',
  },
  {
    question: 'How do I add time?',
    answer:
      'Choose Add Time and enter two durations. Example: 2:30:45 + 1:15:30 = 3:46:15.',
  },
  {
    question: 'How do I multiply time?',
    answer:
      'Choose Multiply Time, enter a duration and multiplier. Example: 1:30:00 × 3 = 4:30:00. Decimals round to the nearest second.',
  },
  {
    question: 'How do I divide time?',
    answer:
      'Choose Divide Time, enter a duration and divisor (≠ 0). Example: 3:00:00 ÷ 2 = 1:30:00.',
  },
  {
    question: 'How do I calculate hours between two times?',
    answer:
      'Use Time to Time for clock times, or Date & Time Difference when dates matter.',
  },
  {
    question: 'How do I calculate time across midnight?',
    answer:
      'Enable “End is next day / overnight,” or leave it on when the end clock is earlier than the start—the span wraps past midnight.',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'How do I convert hours and minutes into seconds?',
    answer: 'Seconds = hours×3600 + minutes×60 + seconds.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Add Time, Subtract Time, Hours, Hours and Minutes, Minute, Reverse Time, and Day Counter calculators when available.',
  },
  {
    question: 'Reload vs Clear?',
    answer:
      'Reload restores sample values for each mode. Clear empties all fields.',
  },
  {
    question: 'Timezone handling?',
    answer:
      'Date/time mode uses UTC calendar fields from your inputs—browser local timezone is not mixed in.',
  },
];
