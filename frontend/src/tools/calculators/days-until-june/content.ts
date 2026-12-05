import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DAYS_UNTIL_JUNE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use our days until June calculator — countdown to summer',
  },
  {
    id: 'calculate',
    label: 'Calculate how many days until June',
  },
  {
    id: 'significance',
    label: 'What is the global significance of June?',
  },
  {
    id: 'related',
    label: 'Other awesome seasonal planning calculators',
  },
  { id: 'faqs', label: 'FAQs' },
];

export const DAYS_UNTIL_JUNE_FAQS: readonly FAQItem[] = [
  {
    question: 'From 14th of July, how long before the 1st of June?',
    answer:
      'From July 14 you target the next year’s June 1. Example: July 14, 2026 → June 1, 2027 = 322 exclusive calendar days.',
  },
  {
    question: 'How can I calculate the days from today to June?',
    answer:
      'Use today as From. The calculator picks the next June 1 and returns the exclusive day count. Example: March 1, 2023 → June 1, 2023 = 92 days.',
  },
  {
    question: 'How many days are left until June 1?',
    answer:
      'Enter your From date. Before June 1 → that year’s June 1; on June 1 → 0; after June 1 → next year’s June 1.',
  },
  {
    question: 'Does the calculator automatically update?',
    answer:
      'Yes—changing From recalculates the next June 1 and day count immediately.',
  },
  {
    question: 'What happens if I select a date in June?',
    answer:
      'June 1 → 0 days. Any later June date (e.g. Jun 2) counts forward to June 1 of the following year.',
  },
  {
    question: 'What happens if I select June 2?',
    answer:
      'The target becomes June 1 of the next year. Example: June 2, 2026 → June 1, 2027 = 364 days.',
  },
  {
    question: 'Can I calculate days until June next year?',
    answer:
      'Yes—pick a From date after June 1, or any date whose next June 1 falls in a later year.',
  },
  {
    question: 'Does the calculator account for leap years?',
    answer:
      'Yes. Leap days that fall strictly between From and the target June 1 are included.',
  },
  {
    question: 'Is the Days Until June Calculator free?',
    answer:
      'Yes—it runs in the browser on Omega Calculators without an account.',
  },
  {
    question: 'Can I use this calculator on mobile?',
    answer:
      'Yes—the shared tool page is responsive for phones and tablets.',
  },
];
