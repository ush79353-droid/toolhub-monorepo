import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the time difference calculator?',
  },
  {
    id: 'duration-diff',
    label: 'Calculate the difference between two times',
  },
  {
    id: 'clock-diff',
    label: 'Clock time difference calculator',
  },
  {
    id: 'how-to-calculate',
    label: 'How to calculate the time difference?',
  },
  { id: 'time-diff-faq', label: 'FAQs' },
];

export const TD_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the time difference between California and Hawaii?',
    answer:
      'It depends on the date. Hawaii stays on Hawaii–Aleutian Standard Time year-round (UTC−10), while California switches between Pacific Standard Time (UTC−8) and Pacific Daylight Time (UTC−7). In winter the difference is usually 2 hours; in summer it is usually 3 hours. Always check the specific date.',
  },
  {
    question: 'What is the difference between Central and Eastern Time?',
    answer:
      'Eastern Time is typically one hour ahead of Central Time. Both regions observe daylight saving in the U.S., so the one-hour offset usually holds year-round—but confirm local rules for the date you care about.',
  },
  {
    question: 'What is time difference?',
    answer:
      'Time difference is the amount of elapsed time or the numeric gap between two time values—two durations, two clock times, or two date–times.',
  },
  {
    question: 'How do I calculate the time difference?',
    answer:
      'Convert both values to a common unit (usually seconds), subtract, then convert the remainder back to hours, minutes, and seconds. Absolute mode uses |T₁−T₂|; signed mode keeps the sign.',
  },
  {
    question: 'How do I calculate hours between two times?',
    answer:
      'Use Clock time difference for same-day or overnight clock spans, or Date & time difference when calendar dates matter.',
  },
  {
    question: 'How do I calculate time across midnight?',
    answer:
      'Enable “End is next day / overnight,” or leave auto-wrap on when the end clock is earlier than the start. Example: 22:30 → 02:15 = 3 hours 45 minutes.',
  },
  {
    question: 'How do I calculate time differences in seconds?',
    answer:
      'T = h×3600 + m×60 + s for each duration; D = |T₁−T₂| (or T₁−T₂ signed). The result panel also lists signed and absolute seconds.',
  },
  {
    question: 'How do I subtract two durations?',
    answer:
      'Enter Time 1 and Time 2 in duration mode. Absolute mode reports the magnitude; signed mode may show a minus when Time 2 is longer. See also Subtract Time Calculator.',
  },
  {
    question: 'How do I calculate time between two dates?',
    answer:
      'Choose Date & time difference, enter start/end date and time. The engine uses UTC calendar timestamps so leap days and month lengths are real.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Time Calculator, Subtract Time, Reverse Time, Hours and Minutes, Minute, Month, Day Counter, and Chronological Age when available.',
  },
];
