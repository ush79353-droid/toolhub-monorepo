import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const BIRTHDAY_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'culture-of-birthday', label: 'The culture of the birthday' },
  {
    id: 'how-to-use',
    label: 'How to use our birthday countdown calculator',
  },
  { id: 'other-countdowns', label: 'Other countdown calculators' },
  { id: 'faqs', label: 'FAQs' },
];

export const BIRTHDAY_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you count birthdays on leap years?',
    answer:
      'For February 29 births, this tool follows Omega’s Birthday Calculator convention: in non-leap years the anniversary is observed on February 28. Leap years keep February 29.',
  },
  {
    question: 'How can I calculate a birthday countdown?',
    answer:
      'Set From (often synced to now) and To to the birthday date and time. The panel shows remaining days, hours, minutes, and seconds and updates every second while From follows the clock.',
  },
  {
    question: 'How many days until my birthday?',
    answer:
      'Enter your next birthday as To. The Days unit shows whole remaining days; total remaining days (fractional) appears under the countdown.',
  },
  {
    question: 'Can I calculate my birthday countdown in seconds?',
    answer:
      'Yes—the Seconds unit and total seconds remaining are both available in the result and share text.',
  },
  {
    question: 'Does the birthday countdown update automatically?',
    answer:
      'Yes, once per second while “Keep From synced to the live clock” is enabled. Turn it off to freeze From.',
  },
  {
    question: 'What happens if my birthday is today?',
    answer:
      'If To is still ahead today, the countdown runs to that time. When From reaches To, the panel shows Happy Birthday!',
  },
  {
    question: 'How do I calculate my next birthday?',
    answer:
      'Pick the next anniversary date/time as To, or click Reload to snap To to the next anniversary of today’s month and day (Feb 29 → Feb 28 in non-leap years).',
  },
  {
    question: 'Can I calculate a birthday countdown for someone else?',
    answer:
      'Yes—set To to their upcoming birthday date and time.',
  },
  {
    question: 'Can I count down to a birthday in another year?',
    answer:
      'Yes—custom To dates are never auto-rewritten, so you can target any future year.',
  },
  {
    question: 'Does the calculator support leap years?',
    answer:
      'Yes. Leap days affect which calendar date is used for Feb 29 anniversaries and can change DST-related wall-clock spans.',
  },
  {
    question: 'Can I include the time of birth?',
    answer:
      'Yes—To is a full date and time. From can include the current time for a second-accurate countdown.',
  },
  {
    question: 'What happens when the countdown reaches zero?',
    answer:
      'The calculator shows Happy Birthday! / Your countdown has ended and does not display negative values.',
  },
];
