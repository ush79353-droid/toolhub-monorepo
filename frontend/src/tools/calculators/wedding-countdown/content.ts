import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WEDDING_COUNTDOWN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how-to-plan-a-wedding', label: 'How to plan a wedding?' },
  {
    id: 'how-to-use-wedding-countdown',
    label: 'How to use our wedding countdown clock',
  },
  {
    id: 'similar-countdown-tools',
    label: 'Our similar countdown tools',
  },
  { id: 'wedding-countdown-faq', label: 'FAQs' },
];

export type WeddingTimelineRow = {
  timeline: string;
  tasks: readonly string[];
};

/** Optional planning ideas — not a mandatory universal schedule. */
export const WEDDING_PLANNING_TIMELINE: readonly WeddingTimelineRow[] = [
  {
    timeline: '10–12 months before',
    tasks: [
      'Determine the wedding style and research potential wedding venues.',
      'Determine the initial wedding guest list.',
    ],
  },
  {
    timeline: '8–9 months before',
    tasks: [
      'Book your wedding venue.',
      'Book your wedding photographer.',
      'Tour and book your wedding venue.',
      'Finalize your wedding guest list.',
      'Start your search for wedding dresses and accessories.',
    ],
  },
  {
    timeline: '6–7 months before',
    tasks: [
      'Choose your wedding rings.',
      'Order or make wedding invitations.',
      'Find your dream wedding outfits.',
      'Plan your final wedding-day fashion fittings.',
      'Schedule a cake tasting.',
    ],
  },
  {
    timeline: '4–5 months before',
    tasks: [
      'Distribute wedding invitations.',
      'Plan your bachelorette and bachelor parties.',
      'Schedule a trial makeup and hair session.',
      'Set a detailed plan for the wedding day.',
    ],
  },
  {
    timeline: '2–3 months before',
    tasks: [
      'Order menu cards.',
      'Set your wedding playlist.',
      'Coordinate your bachelor and bachelorette parties.',
    ],
  },
  {
    timeline: '1 month before',
    tasks: [
      'Prepare seating charts, wedding table plans, and other necessary paperwork.',
      'Get your marriage license.',
      'Confirm all wedding vendors.',
    ],
  },
  {
    timeline: '1 week before',
    tasks: [
      'Check that everything has been booked.',
      'Carry things to the venue.',
      'Go for beauty treatments.',
      'Check the complete wedding outfits.',
      'Relax.',
    ],
  },
  {
    timeline: '1 day before',
    tasks: [
      'Set aside some time with your partner.',
      'Get a good night’s rest, turn off your phone, and spend quality time together.',
    ],
  },
];

export const WEDDING_COUNTDOWN_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I calculate the remaining days until my wedding?',
    answer:
      'Choose a starting date and time (often now), enter your wedding date and time as To, then read the remaining days, hours, minutes, and seconds. The calculator subtracts the From timestamp from the wedding timestamp using local wall-clock values.',
  },
  {
    question:
      'How many days between New Year 2023 and my wedding on 5th September 2023?',
    answer:
      'From January 1, 2023, 00:00 to September 5, 2023, 00:00 local time, the elapsed span is 247 days (absolute millisecond difference ÷ 86,400,000). That is elapsed-time counting, not inclusive calendar-day counting (which would treat both calendar dates as full days and report a different convention). Enter those From and To values to reproduce the example.',
  },
  {
    question: 'Does the countdown update live?',
    answer:
      'Yes. When “Keep From synced to the live clock” is enabled, From advances each second and remaining D/H/M/S recalculates from real timestamps. Returning to a backgrounded tab also refreshes the result.',
  },
  {
    question: 'What if my wedding date has already passed?',
    answer:
      'The calculator shows that your wedding date has already passed and does not display a negative future countdown. Update To to a future date to resume counting down.',
  },
  {
    question: 'Is the wedding planning timeline required?',
    answer:
      'No. The timeline table is a set of optional planning ideas. Couples and cultures plan differently—use only what fits your schedule and budget.',
  },
];
