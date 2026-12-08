import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IMPACT_FACTOR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'if-what', label: 'What is impact factor?' },
  { id: 'if-how', label: 'How to calculate impact factor' },
  { id: 'if-faq', label: 'FAQs' },
];

export const IMPACT_FACTOR_FAQS: readonly FAQItem[] = [
  {
    question: 'What do you mean by impact factor?',
    answer:
      'Impact factor is a journal-level citation metric: citations in a calculation year to eligible items published in a defined prior window, divided by the count of those eligible citable items. It does not measure an individual paper or researcher.',
  },
  {
    question: 'How do I calculate impact factor of a journal?',
    answer:
      'Divide qualifying citations (C) by eligible citable publications from the previous two years (P1 + P2): IF = C / (P1 + P2). Official Journal Impact Factor uses Clarivate’s eligibility rules and data.',
  },
  {
    question: 'What is a good impact factor for a journal?',
    answer:
      'There is no universal “good” IF. Compare journals within the same field and category; typical values vary widely by discipline.',
  },
  {
    question:
      'What is the impact factor for a journal publishing 75 articles and having 67 citations?',
    answer:
      'It depends on which years those articles cover and which citations qualify. If all 75 are the two-year eligible denominator and 67 are qualifying citations, IF = 67 ÷ 75 = 0.893.',
  },
  {
    question: 'Is a higher impact factor always better?',
    answer:
      'Higher IF often indicates more average citations to recent eligible items, but it is only one journal-level metric and should not be the sole basis for judging research quality.',
  },
  {
    question: 'What is the difference between impact factor and CiteScore?',
    answer:
      'Both are journal citation metrics with different databases, eligibility rules, and citation windows. They are related but not interchangeable.',
  },
  {
    question: 'What is a two-year impact factor?',
    answer:
      'The classic Journal Impact Factor uses a two-year publication window in the denominator and citations to those items in the following calculation year in the numerator.',
  },
  {
    question: 'Can impact factor be used to evaluate an individual researcher?',
    answer:
      'No. Journal IF is a journal-level average. Evaluating people or papers needs article-level, peer-review, and contribution evidence — not IF alone.',
  },
];
