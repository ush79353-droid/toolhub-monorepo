import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_UNTIL_DECEMBER_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use the days until December calculator',
  },
  {
    id: 'benefits',
    label: 'Benefits of using days until December calculator',
  },
  {
    id: 'manual',
    label: 'Calculate how many days until December manually',
  },
  { id: 'december', label: 'What is December known for?' },
  {
    id: 'related',
    label: 'Other amazing calculators to help you plan your events',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_UNTIL_DECEMBER_FAQS: readonly FAQItem[] = [
  {
    question: 'How can I calculate from the days today to December?',
    answer:
      'Use today’s date as From. The calculator targets the next December 1 and returns the exclusive calendar-day count. Example: August 20, 2026 → December 1, 2026 = 103 days.',
  },
  {
    question: 'How many days are between August and December?',
    answer:
      'It depends on exact dates. September 1 → December 1 is 91 exclusive days. Month-name comparisons without day numbers are not the same as a date-to-date span.',
  },
  {
    question: 'How many days are left until December 1?',
    answer:
      'Enter your From date. If it is before December 1, the target is that year’s December 1; on December 1 the result is 0; after December 1 it targets next year.',
  },
  {
    question: 'Does the calculator automatically update?',
    answer:
      'Yes—changing From recalculates the next December 1 and day count immediately.',
  },
  {
    question: 'What happens if I select a date in December?',
    answer:
      'December 1 → 0 days. Any later December date (e.g. Dec 2) counts forward to December 1 of the following year.',
  },
  {
    question: 'What happens if I select December 2?',
    answer:
      'The target becomes December 1 of the next year. Example: December 2, 2026 → December 1, 2027 = 364 days.',
  },
  {
    question: 'Can I calculate days until December next year?',
    answer:
      'Yes—pick a From date after December 1, or set From in a prior year with a future December 1 still ahead.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Leap days that fall strictly between From and the target December 1 are included in the exclusive span.',
  },
  {
    question: 'Is the Days Until December Calculator free?',
    answer:
      'Yes—it runs in the browser on Omega Calculators without an account.',
  },
  {
    question: 'Can I use it on mobile devices?',
    answer:
      'Yes—the shared tool page is responsive for phones and tablets.',
  },
];
