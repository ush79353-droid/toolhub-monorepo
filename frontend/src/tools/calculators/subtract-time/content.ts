import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SUB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-subtract',
    label: 'How to subtract time with this time math calculator',
  },
  {
    id: 'manual-math',
    label: 'How to add and subtract time by yourself',
  },
  { id: 'how-to-add', label: 'How to add time' },
  { id: 'negative', label: 'Understanding negative time differences' },
  { id: 'subtract-faq', label: 'FAQs' },
];

export const SUB_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I subtract time?',
    answer:
      'Convert each duration to seconds (h×3600 + m×60 + s), subtract, then convert the absolute difference back to hours, minutes, and seconds. Keep a minus sign if Time 2 is longer.',
  },
  {
    question: 'How do you subtract hours and minutes?',
    answer:
      'Manually you may borrow 60 minutes from an hour when minutes go negative. This calculator avoids borrowing bugs by using integer seconds.',
  },
  {
    question: 'How do I subtract 30 minutes from a time?',
    answer:
      'Example: 2h 00m 00s − 0h 30m 00s = 1h 30m 00s. Enter 2/0/0 as Time 1 and 0/30/0 as Time 2.',
  },
  {
    question: 'How do I subtract time with seconds?',
    answer:
      'Include seconds in both durations. Example: 0h 1m 0s − 0h 0m 1s = 0h 0m 59s.',
  },
  {
    question: 'Can I subtract a larger time from a smaller time?',
    answer:
      'Yes. The result is negative (e.g. 1:00:00 − 2:30:00 = −1:30:00), meaning Time 2 exceeds Time 1.',
  },
  {
    question: 'How do I calculate the difference between two times?',
    answer:
      'This tool subtracts two durations. For clock-of-day elapsed time (e.g. 09:00 to 17:30), use an hours/between-times calculator instead.',
  },
  {
    question: 'How do I convert hours and minutes into seconds?',
    answer: 'Seconds = (Hours × 3600) + (Minutes × 60) + Seconds.',
  },
  {
    question: 'Worked example?',
    answer:
      '1h 20m 30s − 0h 35m 45s → 4830 − 2145 = 2685 s → 0h 44m 45s.',
  },
  {
    question: 'Minutes or seconds above 59?',
    answer:
      'Not accepted in the inputs. Use 0–59 for minutes and seconds; put larger amounts into hours.',
  },
  {
    question: 'Can hours exceed 24?',
    answer: 'Yes—durations are not clock times and do not wrap at 24 hours.',
  },
  {
    question: 'Related Omega tools?',
    answer:
      'Add Time Calculator, Hours Calculator, Hours and Minutes Calculator, Minute Calculator, Reverse Time Calculator, and Day Counter when available.',
  },
  {
    question: 'Share Result?',
    answer: 'Shares Time 1, Time 2, the signed difference, and the page URL.',
  },
  {
    question: 'Reload vs Clear?',
    answer:
      'Reload restores the sample 1h20m30s − 0h35m45s. Clear empties all fields.',
  },
  {
    question: 'Decimals?',
    answer: 'Whole numbers only—enter integer hours, minutes, and seconds.',
  },
  {
    question: 'Empty fields?',
    answer: 'All six fields are required for a result; partial entry shows validation.',
  },
  {
    question: 'Zero result?',
    answer: 'Equal durations yield 0 hrs 0 min 0 sec.',
  },
  {
    question: 'NaN / Infinity?',
    answer: 'Invalid text is rejected with field errors instead of non-finite results.',
  },
  {
    question: 'Keyboard accessibility?',
    answer: 'Labeled numeric fields; the result region uses aria-live.',
  },
  {
    question: 'Educational disclaimer?',
    answer: 'For learning duration math—not payroll or scheduling systems.',
  },
  {
    question: 'Why integer seconds?',
    answer:
      'Avoids floating-point drift when converting hours/minutes/seconds back and forth.',
  },
  {
    question: 'Sign on the hour/minute/second cards?',
    answer:
      'The minus appears on the hours card and in the primary label when the difference is negative; minutes and seconds show the absolute components.',
  },
  {
    question: 'Adding instead of subtracting?',
    answer:
      'Use the Add Time Calculator, or see the “How to add time” section for the manual method.',
  },
  {
    question: 'Borrowing example?',
    answer:
      '1h 0m 0s − 0h 0m 1s becomes 0h 59m 59s via total seconds—no manual borrow steps required.',
  },
  {
    question: 'Timezone?',
    answer: 'Not applied—inputs are pure durations.',
  },
  {
    question: 'Embed support?',
    answer:
      'When embed is enabled on the catalog row, the same calculator can load in an iframe.',
  },
];
