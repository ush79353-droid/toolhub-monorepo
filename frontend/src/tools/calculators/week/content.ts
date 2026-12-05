import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const WEEK_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'count-weeks',
    label: 'How do I count weeks between dates?',
  },
  {
    id: 'how-to-use',
    label: 'How to use the number of weeks calculator',
  },
  { id: 'iso-8601', label: 'ISO 8601 week numbers' },
  { id: 'week-faq', label: 'FAQs' },
];

export const WEEK_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the first day of the week?',
    answer:
      'ISO 8601 designates Monday as the first day of the week. Some countries still treat Sunday as the start of a calendar week for cultural or religious reasons—this calculator’s elapsed-week math does not depend on week-start conventions.',
  },
  {
    question: 'How many weeks are in a year?',
    answer:
      'An ISO week-year has either 52 or 53 numbered weeks. A common 365-day Gregorian year has 52 complete weeks plus 1 extra day; a leap year has 52 complete weeks plus 2 extra days.',
  },
  {
    question: 'Does a year have exactly 52 weeks?',
    answer:
      'Not always. Calendar years do not map 1:1 onto ISO week-years. Some ISO week-years contain 53 weeks, and week 1 can begin in the previous December.',
  },
];
