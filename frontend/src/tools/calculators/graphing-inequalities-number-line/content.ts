import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gi-linear', label: 'Linear inequalities' },
  { id: 'gi-graph', label: 'How to graph inequalities' },
  { id: 'gi-interval', label: 'Interval notation' },
  { id: 'gi-compound', label: 'Compound inequalities' },
  { id: 'gi-examples', label: 'Examples' },
  { id: 'gi-read', label: 'Reading number lines' },
  { id: 'gi-faq', label: 'FAQs' },
];

export const GI_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I graph inequalities on a number line?',
    answer:
      'Mark the boundary with an open or closed circle, then shade left, right, or between according to the inequality.',
  },
  {
    question: 'What does an open circle mean?',
    answer: 'The endpoint is excluded (< or >).',
  },
  {
    question: 'What does a closed circle mean?',
    answer: 'The endpoint is included (≤ or ≥).',
  },
  {
    question: 'How do I graph greater-than inequalities?',
    answer: 'Place the boundary circle and shade to the right (toward +∞).',
  },
  {
    question: 'How do I graph less-than inequalities?',
    answer: 'Place the boundary circle and shade to the left (toward −∞).',
  },
  {
    question: 'How do you graph compound inequalities?',
    answer:
      'AND shades the overlap (between). OR shades the union of two outer rays.',
  },
  {
    question: 'How do I convert inequalities into interval notation?',
    answer:
      'Use ( ) for excluded ends, [ ] for included ends, and always ( ) with ±∞.',
  },
  {
    question: 'Why reverse the inequality when dividing by a negative?',
    answer:
      'Multiplying/dividing by a negative reverses order. Example: −2x < 6 → x > −3.',
  },
  {
    question: 'Can inequalities have infinite solutions?',
    answer: 'Yes — most linear inequalities describe infinitely many reals.',
  },
  {
    question: 'Can this calculator graph decimal and fractional inequalities?',
    answer: 'Yes. Enter decimals or fractions like 3/2 as bounds or coefficients.',
  },
];
