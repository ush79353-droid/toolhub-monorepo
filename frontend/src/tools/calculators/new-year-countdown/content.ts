import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NEW_YEAR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'why-celebrate',
    label:
      "Why Do We Celebrate the New Year? The Origin of the New Year's Countdown",
  },
  { id: 'calculate', label: 'Calculate the New Year Countdown' },
  {
    id: 'after-new-year',
    label: "What to Count for After the New Year's Countdown Is Over",
  },
  { id: 'faqs', label: 'FAQs' },
];

export const NEW_YEAR_FAQS: readonly FAQItem[] = [
  {
    question:
      "How many days are in the New Year's countdown from Halloween?",
    answer:
      'From October 31 to the next January 1 depends on the starting clock time and timezone. Calendar-wise, the span covers the remainder of October 31 (if timed), all of November, all of December, then reaches January 1 at local midnight. Enter Halloween as From (with a time) to see the exact days, hours, minutes, and seconds—there is no single universal day count without those details.',
  },
  {
    question: 'How do you calculate the New Year countdown?',
    answer:
      'Identify the starting date and time, find the next upcoming January 1 at 00:00:00 local time, subtract the timestamps, convert the remaining seconds into days/hours/minutes/seconds, and update every second when the live clock sync is on.',
  },
  {
    question: "What date is New Year's Day?",
    answer:
      "New Year's Day is January 1 under the Gregorian calendar.",
  },
  {
    question: 'Does the New Year countdown update automatically?',
    answer:
      'Yes. With “Keep From synced to the live clock” enabled, remaining days, hours, minutes, and seconds refresh every second. Returning to a backgrounded tab also refreshes from the current timestamp.',
  },
  {
    question: 'Does the countdown use my local time?',
    answer:
      'Yes. The calculator uses your browser’s local timezone and counts down to midnight on January 1 in that timezone—not a fixed UTC midnight.',
  },
  {
    question: 'What happens when the countdown reaches zero?',
    answer:
      'A Happy New Year celebration message appears. The target then rolls to the following January 1 so the countdown can continue toward the next year.',
  },
  {
    question: 'How many seconds are left until New Year?',
    answer:
      'The calculator reports the exact remaining seconds from your selected (or live) starting time to the next local New Year midnight.',
  },
  {
    question: 'Can I change the countdown starting date?',
    answer:
      'Yes. Change the From date and time to calculate the remaining interval from any chosen local moment. Turn off live sync if you want a fixed starting point.',
  },
];
