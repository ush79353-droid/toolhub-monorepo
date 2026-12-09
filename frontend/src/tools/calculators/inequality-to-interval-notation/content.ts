import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IIN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'iin-what', label: 'What is interval notation?' },
  { id: 'iin-types', label: 'Types of inequalities' },
  { id: 'iin-write', label: 'How to write interval notation' },
  { id: 'iin-read', label: 'How to interpret intervals' },
  { id: 'iin-compound', label: 'Compound inequalities' },
  { id: 'iin-examples', label: 'Examples' },
  { id: 'iin-symbols', label: 'Symbols' },
  { id: 'iin-faq', label: 'FAQs' },
];

export const IIN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the difference between interval and inequality notation?',
    answer:
      'Both describe the same solution set. Inequalities use < ≤ > ≥; intervals use endpoints with ( ) or [ ].',
  },
  {
    question: 'How do I convert an inequality into interval notation?',
    answer:
      'Find the endpoints, use ( ) if excluded and [ ] if included, and write ±∞ with parentheses when unbounded.',
  },
  {
    question: 'What is the difference between parentheses and brackets?',
    answer: 'Parentheses exclude the endpoint; brackets include it.',
  },
  {
    question: 'How do I write infinity in interval notation?',
    answer: 'Always use parentheses with ∞ or −∞ — never square brackets.',
  },
  {
    question: 'How do I convert compound inequalities into interval notation?',
    answer:
      'AND (between) becomes one interval. OR becomes a union of intervals with ∪.',
  },
  {
    question: 'What does the union symbol mean?',
    answer: '∪ joins disjoint solution pieces, e.g. (−∞,−2) ∪ (3,∞).',
  },
  {
    question: 'How do I represent all real numbers?',
    answer: '(−∞, ∞).',
  },
  {
    question: 'How do I represent an empty solution set?',
    answer: '∅ (or empty set).',
  },
  {
    question: 'Can interval notation include negatives and decimals?',
    answer: 'Yes — any real endpoints are allowed.',
  },
  {
    question: 'How do I convert interval notation back into inequalities?',
    answer:
      'Read each endpoint’s bracket type and rewrite as < ≤ > ≥ or a between form; unions become “or”.',
  },
];
