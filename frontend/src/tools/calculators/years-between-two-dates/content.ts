import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const YBTD_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is-a-year', label: 'What is a year?' },
  {
    id: 'how-to-use',
    label: 'How to use the years between two dates calculator',
  },
  {
    id: 'example',
    label: 'Example of calculating the number of years between two dates',
  },
  { id: 'related-tools', label: 'Other time counter calculators' },
  { id: 'years-between-faq', label: 'FAQs' },
];

export const YBTD_FAQS: readonly FAQItem[] = [
  {
    question: 'How long ago was 2013?',
    answer:
      'Pick January 1, 2013 as From and today’s date as To. The calculator counts calendar days between those dates (leap days included), then divides by 365.25 for decimal years. Completed calendar years are shown separately under Other time units and are not the same number as decimal years.',
  },
  {
    question: 'How long is 30 months?',
    answer:
      'Twelve months make one year, so 30 ÷ 12 = 2.5 years as a simple month ratio. Exact decimal years for a real span depend on the selected From and To dates (calendar days ÷ 365.25). Example: January 1, 2023 → July 1, 2025 is 30 completed calendar months.',
  },
  {
    question: 'Does Include end date add a full year?',
    answer:
      'No. It only includes the ending calendar day in the day count, then converts days ÷ 365.25. It does not add 1.0 to the year result.',
  },
  {
    question: 'Why use 365.25 days per year?',
    answer:
      'The average Gregorian year is 365.25 days (three common years of 365 plus one leap year of 366, averaged). That matches this calculator’s decimal-year convention.',
  },
  {
    question: 'What is the difference between decimal years and completed years?',
    answer:
      'Decimal years = total calendar days ÷ 365.25. Completed years use exact-age calendar borrow (same idea as chronological age). A leap span of 366 days is about 1.0021 decimal years but still 1 completed year from Jan 1 to the next Jan 1.',
  },
];
