import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'questions-answered',
    label: 'Questions this calculator can answer',
  },
  {
    id: 'how-to-use',
    label: 'How to use the time to read calculator',
  },
  {
    id: 'worked-example',
    label: 'Calculating reading time — an example',
  },
  {
    id: 'reading-habits',
    label: 'Reading habits and planning',
  },
];

export const RT_FAQS: readonly FAQItem[] = [
  {
    question: 'How long does it take to read 300 pages?',
    answer:
      'It depends on your pace. At 0.5 pages per minute: 300 ÷ 0.5 = 600 minutes = 10 hours. At 1 page per minute it is 5 hours.',
  },
  {
    question: 'How long does it take to read The Great Gatsby?',
    answer:
      'Edition page counts differ. Enter the pages printed in your copy and your reading speed; the calculator estimates total minutes and calendar days at your daily pace.',
  },
  {
    question: 'How much should I read a day to read 52 books per year?',
    answer:
      'DailyPages ≈ (BooksPerYear × AverageBookPages) ÷ 365. Example: 52 × 300 ÷ 365 ≈ 43 pages/day. Convert pages to time with your pages-per-minute rate. This is only an estimate.',
  },
  {
    question: 'How long will it take me to read a book?',
    answer:
      'ReadingTime = BookPages ÷ ReadingSpeed (in consistent units). Divide total minutes by daily reading minutes to estimate days.',
  },
  {
    question: 'What is a good reading speed?',
    answer:
      'Speed varies by reader, language, difficulty, and comprehension goals. Slow / Average / Quick presets (0.25 / 0.5 / 0.75 pages per minute) are planning defaults—not universal standards.',
  },
  {
    question: 'How many pages can I read in an hour?',
    answer:
      'PagesPerHour = PagesPerMinute × 60. At 0.5 pages/minute you cover about 30 pages per hour.',
  },
];
