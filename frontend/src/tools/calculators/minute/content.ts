import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-long',
    label: 'How long is a minute and where does it come from?',
  },
  {
    id: 'converter',
    label: 'Minutes converter and other units of time',
  },
  {
    id: 'using',
    label:
      'Using the minute calculator to measure time in minutes and other units',
  },
  { id: 'minute-faq', label: 'FAQs' },
];

export const MN_FAQS: readonly FAQItem[] = [
  {
    question: 'How many seconds are in a minute?',
    answer: '60 seconds.',
  },
  {
    question: 'How many minutes are in an hour?',
    answer: '60 minutes.',
  },
  {
    question: 'How many minutes are in a day?',
    answer: '1,440 minutes (24 × 60).',
  },
  {
    question: 'How many minutes are in a week?',
    answer: '10,080 minutes.',
  },
  {
    question: 'How many minutes are in an average year?',
    answer:
      'About 525,949.2 minutes using a mean Gregorian year of 365.2425 days.',
  },
  {
    question: 'Are month and year conversions exact calendar lengths?',
    answer:
      'No. This calculator labels them as average durations (≈30.436875 days per month, ≈365.2425 days per year).',
  },
  {
    question: 'What is 120 minutes in hours?',
    answer: '2 hours.',
  },
  {
    question: 'What is 1 minute in seconds?',
    answer: '60 seconds.',
  },
  {
    question: 'How does adding time work?',
    answer:
      'Each row’s hours, minutes, and seconds convert to seconds, the rows sum, and the total normalizes back to HMS plus total minutes/seconds.',
  },
  {
    question: 'Example: 1h 20m + 2h 15m + 30m?',
    answer: '4 hours 5 minutes (245 minutes / 14,700 seconds).',
  },
  {
    question: 'Can minutes or seconds exceed 59 in a row?',
    answer:
      'Yes—values carry into larger units when the total is normalized.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Hours Calculator, Hours and Minutes Calculator, Add Time Calculator, Every Second Calculator, and Time Unit Converter.',
  },
  {
    question: 'Does converting mode update all units at once?',
    answer:
      'Yes—edit any unit field; other fields sync from the canonical second total.',
  },
  {
    question: 'Is the canonical unit seconds?',
    answer: 'Yes. All conversions go through seconds.',
  },
  {
    question: 'Are decimals allowed?',
    answer: 'Yes for conversion fields (for example 1.5 minutes = 90 seconds).',
  },
  {
    question: 'Are negative durations allowed?',
    answer:
      'Numeric negatives are accepted in conversion and add rows for net offsets; interpret carefully.',
  },
  {
    question: 'What does Reload Calculator do?',
    answer:
      'Restores converting mode with a default one-hour (60 minute) seed and three empty add rows.',
  },
  {
    question: 'What does Clear All Changes do?',
    answer: 'Clears inputs while keeping the selected mode.',
  },
  {
    question: 'How many add rows can I use?',
    answer: 'From 1 to 10 rows.',
  },
  {
    question: 'Why sexagesimal time?',
    answer:
      'Hours and minutes inherited base-60 divisions from historical timekeeping traditions that standardized 60 seconds and 60 minutes.',
  },
  {
    question: 'How many hours is 90 minutes?',
    answer: '1.5 hours.',
  },
  {
    question: 'How many minutes is 2.5 hours?',
    answer: '150 minutes.',
  },
  {
    question: 'Days to minutes formula?',
    answer: 'Minutes = days × 1,440.',
  },
  {
    question: 'Weeks to minutes formula?',
    answer: 'Minutes = weeks × 10,080.',
  },
  {
    question: 'Does this handle time zones?',
    answer: 'No—it converts durations and unit totals only.',
  },
  {
    question: 'Share Result includes which data?',
    answer:
      'Mode, primary total, secondary conversion or row lines, and the page URL.',
  },
  {
    question: 'Empty add rows?',
    answer: 'Empty fields count as zero; at least one non-empty row is required.',
  },
  {
    question: 'Large values?',
    answer: 'Very large magnitudes are rejected past a supported limit.',
  },
  {
    question: 'Is 525,600 minutes exactly one year?',
    answer:
      '525,600 is 365 × 24 × 60 (non-leap civil year). This tool’s average year uses ≈525,949.2 minutes.',
  },
  {
    question: 'Hours/minutes/seconds composite meaning?',
    answer:
      'Those three fields combine into one duration (h×3600 + m×60 + s) before converting to other units.',
  },
  {
    question: 'Difference vs Hours and Minutes Calculator?',
    answer:
      'Hours and Minutes focuses on summing hour+minute rows; Minute Calculator centers on multi-unit conversion plus HMS addition.',
  },
  {
    question: 'Can I convert weeks to years?',
    answer:
      'Yes—enter weeks (or any unit); years show as an average-duration equivalent.',
  },
];
