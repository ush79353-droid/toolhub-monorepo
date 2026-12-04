import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'what-is-countdown',
    label: 'What is a countdown: calculating time backward',
  },
  { id: 'why-countdowns', label: 'Why do we like countdowns?' },
  { id: 'how-to-calculate', label: 'How do you calculate a countdown?' },
  {
    id: 'timer-countdowns',
    label: 'Smaller-scale countdowns: timer countdown calculator',
  },
  { id: 'other-countdowns', label: 'Other countdown calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate a countdown between two dates?',
    answer:
      'Select the starting From date/time and the target To date/time. The calculator subtracts timestamps and converts the difference into days, hours, minutes, and seconds. Example: Sep 1, 2026 10:00 AM → Sep 3, 2026 12:30 PM = 2 days, 2 hours, 30 minutes.',
  },
  {
    question:
      "When should I start counting a New Year's Eve 100 days countdown?",
    answer:
      'Pick the New Year’s Eve midnight you care about as To, then set From to that instant minus 100 calendar days (or enter From 100 days earlier). For Dec 31, 2026 12:00 AM as To, From around Sep 22, 2026 starts a ~100-day countdown.',
  },
  {
    question: 'How do I calculate days between two dates?',
    answer:
      'Enter both datetimes. Whole days appear in the Days unit; Total days shows the fractional day span from the exact timestamps.',
  },
  {
    question: 'How many hours are in a countdown day?',
    answer:
      'A countdown day here is 24 hours (86,400 seconds) of wall-clock time. DST transitions can change how many civil hours fall inside a calendar day.',
  },
  {
    question: 'Can I calculate a countdown in seconds?',
    answer:
      'Yes—the Seconds unit and Total seconds are both shown in the result and share text.',
  },
  {
    question: 'How do I count down to a specific event?',
    answer:
      'Set To to the event date and time, and From to now (or any starting moment). Read the remaining breakdown.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Local Date timestamps include Feb 29 when valid; invalid dates like Feb 30 are rejected.',
  },
  {
    question: 'Can I calculate time between two different years?',
    answer:
      'Yes. Cross-year spans are supported as long as To is on or after From.',
  },
  {
    question: 'What happens when the target date has already passed?',
    answer:
      'If To is earlier than From, the calculator shows a validation error instead of a negative countdown. Set From earlier or choose a future To.',
  },
];
