import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const AT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is an Add Time Calculator?' },
  { id: 'how-to-use', label: 'How to Use the Add Time Calculator' },
  { id: 'manual', label: 'How to Add Time Without the Calculator' },
  { id: 'hms', label: 'How to Add Hours, Minutes, and Seconds' },
  { id: 'days', label: 'Adding Days, Hours, and Minutes' },
  { id: 'min-to-hr', label: 'How to Add Minutes to Hours' },
  { id: 'sec-to-min', label: 'How to Add Seconds to Minutes' },
  { id: 'hr-to-min', label: 'How to Convert Hours into Minutes' },
  { id: 'min-to-sec', label: 'How to Convert Minutes into Seconds' },
  { id: 'multiple', label: 'How to Add Multiple Time Values' },
  { id: 'decimal', label: 'How to Add Decimal Hours' },
  { id: 'total', label: 'How to Calculate Total Time' },
  { id: 'units', label: 'Time Values with Different Units' },
  { id: 'normalize', label: 'Understanding Time Normalization' },
  { id: 'mistakes', label: 'Common Mistakes When Adding Time' },
  { id: 'examples', label: 'Real-Life Examples' },
  { id: 'work', label: 'Time Addition for Work Hours' },
  { id: 'projects', label: 'Time Addition for Project Durations' },
  { id: 'travel', label: 'Time Addition for Travel Durations' },
  { id: 'at-faq', label: 'Frequently Asked Questions' },
];

export const AT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I add hours and minutes?',
    answer:
      'Convert everything to seconds (or minutes), add, then normalize. Example: 1h 30m + 2h 15m = 3h 45m.',
  },
  {
    question: 'How do I add hours, minutes, and seconds?',
    answer:
      'Total seconds = Σ(3600×H + 60×M + S). Then H = ⌊T/3600⌋, M = ⌊(T mod 3600)/60⌋, S = T mod 60.',
  },
  {
    question: 'How do I add two time values?',
    answer:
      'Enter Time 1 and Time 2 in hours, minutes, and seconds. The total updates automatically.',
  },
  {
    question: 'What is 1 hour 30 minutes plus 2 hours 15 minutes?',
    answer: '3 hours 45 minutes.',
  },
  {
    question: 'How many minutes are in 2 hours?',
    answer: '120 minutes.',
  },
  {
    question: 'How many seconds are in 1 hour?',
    answer: '3,600 seconds.',
  },
  {
    question: 'How do I convert minutes into hours?',
    answer: 'Divide by 60. Example: 90 minutes = 1.5 hours = 1 hour 30 minutes.',
  },
  {
    question: 'How do I convert seconds into minutes?',
    answer: 'Divide by 60. Example: 120 seconds = 2 minutes.',
  },
  {
    question: 'How do I add 90 minutes to 2 hours?',
    answer: '90 minutes is 1h 30m, so 2h + 1h 30m = 3h 30m.',
  },
  {
    question: 'How do I add multiple time durations?',
    answer:
      'Use + Add another time for each duration, then read the normalized total. Up to 20 rows are supported.',
  },
  {
    question: 'How do I add decimal hours?',
    answer:
      'Enter decimals in the hours field (for example 1.5). They convert to seconds before summing.',
  },
  {
    question: 'What is 2.5 hours in hours and minutes?',
    answer: '2 hours 30 minutes.',
  },
  {
    question: 'How do I add 45 minutes to 1 hour?',
    answer: '1 hour 45 minutes.',
  },
  {
    question: 'What is 30 minutes plus 45 minutes?',
    answer: '1 hour 15 minutes.',
  },
  {
    question: 'How do I add time values with seconds?',
    answer:
      'Include the seconds column on each row. Example: 2h 35m 40s + 1h 45m 30s = 4h 21m 10s.',
  },
  {
    question: 'Can I add more than 24 hours?',
    answer:
      'Yes. Totals are durations and do not wrap at 24 hours (for example 23h 50m + 1h 20m = 25h 10m).',
  },
  {
    question: 'Does the calculator support multiple time entries?',
    answer: 'Yes. Start with two rows and add more as needed (minimum two).',
  },
  {
    question: 'How do I calculate total working hours?',
    answer:
      'Add each day’s worked duration as a row, then read decimal hours or normalized HMS.',
  },
  {
    question: 'How do I add days and hours?',
    answer:
      'Convert days to hours (1 day = 24 hours) in the hours field, or add 24×days as an hours amount, then add remaining hours/minutes.',
  },
  {
    question: 'How do I add minutes and seconds?',
    answer:
      'Leave hours at 0 and enter minutes and seconds. Example: 45m + 90s → normalize after summing.',
  },
  {
    question: 'How do I calculate time in decimal hours?',
    answer:
      'Choose Hours (decimal) in Result format, or read the Decimal hours metric (total seconds ÷ 3600).',
  },
  {
    question: 'What is the difference between time and duration?',
    answer:
      'Clock time points to a moment on a day. This tool adds durations (lengths of time), so large totals stay as 26h rather than wrapping to 2:00.',
  },
  {
    question: 'How do I normalize minutes greater than 60?',
    answer:
      'Every 60 minutes becomes 1 hour. Entering 90 minutes is treated as 1h 30m after normalization.',
  },
  {
    question: 'How do I normalize seconds greater than 60?',
    answer:
      'Every 60 seconds becomes 1 minute. Entering 120 seconds becomes 2 minutes.',
  },
  {
    question: 'Can I use this calculator for project durations?',
    answer:
      'Yes—sum task estimates as separate rows to get a combined duration.',
  },
  {
    question: 'Can I use it to add employee working hours?',
    answer:
      'Yes for simple duration totals. It is not a timesheet, payroll, or overtime compliance tool.',
  },
  {
    question: 'How accurate is the calculator?',
    answer:
      'It uses integer seconds after rounding each row, so displayed HMS matches the summed second total.',
  },
  {
    question: 'Can I calculate total time in seconds?',
    answer: 'Yes—select Seconds in Result format or read Total seconds.',
  },
  {
    question: 'How do I copy my calculated result?',
    answer: 'Use Copy on the actions bar to copy a text summary of the current total.',
  },
  {
    question: 'Is the Add Time Calculator free?',
    answer: 'Yes. Omega Calculators provides this tool free to use on the site.',
  },
];
