import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PDIFF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pdiff-how', label: 'How to use' },
  { id: 'pdiff-what', label: 'What is percentage difference?' },
  { id: 'pdiff-find', label: 'How to find it' },
  { id: 'pdiff-formula', label: 'Formula' },
  { id: 'pdiff-when', label: 'When to use it' },
  { id: 'pdiff-related', label: 'Related concepts' },
  { id: 'pdiff-table', label: 'Examples table' },
  { id: 'pdiff-faq', label: 'FAQs' },
];

export const PDIFF_FAQS: readonly FAQItem[] = [
  {
    question: 'Is percentage difference equal to percentage change?',
    answer:
      'No. Percentage difference uses the average of both values as the denominator, while percentage change uses the original value.',
  },
  {
    question: 'What is the percentage difference between 20 and 30?',
    answer: 'Absolute difference 10, average 25 → 40%.',
  },
  {
    question: 'When is percentage difference equal to 100%?',
    answer:
      'When |A − B| equals half the sum of the absolute magnitudes. Comparing a nonzero value with zero gives 200%, not 100%.',
  },
  {
    question: 'Can percentage difference be greater than 100%?',
    answer:
      'Yes. For example, 10 and 30 → 100%; 10 and 50 → about 133.33%.',
  },
  {
    question: 'Can percentage difference be negative?',
    answer:
      'No. The standard formula uses absolute difference, so the result is nonnegative.',
  },
  {
    question: 'What happens if both values are equal?',
    answer: 'The percentage difference is zero.',
  },
  {
    question: 'What happens if both values are zero?',
    answer:
      'The result is undefined because the average magnitude is zero.',
  },
  {
    question: 'How is percentage difference used in science?',
    answer:
      'It compares independent measurements when neither reading is designated as the reference or original value.',
  },
  {
    question: 'What is the difference between percentage difference and percentage error?',
    answer:
      'Percentage error compares an observed value against an accepted reference. Percentage difference treats both values symmetrically.',
  },
  {
    question: 'Can I compare negative values?',
    answer:
      'Yes — the formula uses absolute magnitudes in the denominator. Interpret carefully when signs differ.',
  },
];
