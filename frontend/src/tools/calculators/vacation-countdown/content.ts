import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const VACATION_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'using-vacation-countdown',
    label: 'Using this vacation countdown calculator',
  },
  {
    id: 'more-countdown-calculators',
    label: 'More countdown calculators',
  },
  { id: 'vacation-countdown-faq', label: 'FAQs' },
];

export const VACATION_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question:
      'How many days before my summer vacation starts from Easter day 2024?',
    answer:
      'Easter Sunday in 2024 was March 31. If summer vacation started June 1, 2024 at the same clock time, the absolute span is 62 days (March 31 → June 1). Enter those From and To values (with times if you need hours and minutes) to reproduce the calculation. This is a historical example—not a live countdown.',
  },
  {
    question: 'Should I include the starting and end date when counting days?',
    answer:
      'This calculator measures the actual duration between the selected From and To timestamps (elapsed time), not inclusive calendar-day counting. Inclusive day counts (counting both the start and end calendar dates as full days) are a different convention. If From and To share the same clock time on consecutive calendar days, you get exactly 1 day; inclusive counting of those two dates would report 2.',
  },
  {
    question: 'Does the countdown update live?',
    answer:
      'Yes. When “Keep From synced to the live clock” is enabled, From advances each second and the remaining D/H/M/S recalculates from real timestamps. Returning to a backgrounded browser tab also triggers a refresh.',
  },
  {
    question: 'What if my vacation date is already past?',
    answer:
      'The calculator shows that your vacation has already started and does not display a negative future countdown. Update To to a future date to resume counting down.',
  },
  {
    question: 'Does daylight saving time affect the result?',
    answer:
      'Yes. Units come from the absolute millisecond difference between local wall-clock timestamps, so DST transitions can change how many hours fall inside a calendar day.',
  },
];
