import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'methods',
    label: 'Page-reading and word-reading methods',
  },
  {
    id: 'using-estimates',
    label: 'Using the estimates',
  },
];

export const RS_FAQS: readonly FAQItem[] = [
  {
    question: 'How is reading speed calculated?',
    answer:
      'Speed = amount read ÷ timed-session minutes. Example: 30 pages in 60 minutes → 0.5 pages/minute.',
  },
  {
    question: 'How many pages will I read per day?',
    answer:
      'PagesPerDay = pages/minute × daily reading minutes. At 0.5 pages/min and 60 minutes/day you read about 30 pages/day.',
  },
  {
    question: 'How many books per year?',
    answer:
      'BooksPerYear = (daily pages or words × 365) ÷ average book length. With 30 pages/day and 220 pages/book ≈ 49.77 books/year.',
  },
  {
    question: 'Why do I need a timed reading sample?',
    answer:
      'Daily reading time and average book length alone cannot determine speed. Measuring pages or words in a timed session grounds the pages/min or words/min result.',
  },
];
