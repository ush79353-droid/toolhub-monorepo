import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const XM_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'xm-solve-x', label: 'Solving for x with fractions' },
  { id: 'xm-how', label: 'How to cross multiply' },
  { id: 'xm-formula', label: 'Cross multiplication formula' },
  { id: 'xm-example', label: 'Calculator example' },
  { id: 'xm-daily', label: 'Daily mathematics' },
  { id: 'xm-mistakes', label: 'Common mistakes' },
  { id: 'xm-using', label: 'How to use this calculator' },
  { id: 'xm-faq', label: 'FAQs' },
];

export const XM_FAQS: readonly FAQItem[] = [
  {
    question: 'What is cross multiplication?',
    answer:
      'Multiplying diagonally across two fractions in a proportion: A/B = C/D implies A×D = B×C.',
  },
  {
    question: 'How do I cross multiply fractions?',
    answer:
      'Multiply A by D and B by C. For equivalent fractions those products are equal.',
  },
  {
    question: 'Why does cross multiplication work?',
    answer:
      'Clearing denominators in A/B = C/D yields AD = BC when B and D are nonzero.',
  },
  {
    question: 'How do you solve proportions using cross multiplication?',
    answer:
      'Form AD = BC, then isolate the unknown with division by the remaining coefficient.',
  },
  {
    question: 'How do I find x using cross multiplication?',
    answer: 'Example: 2/3 = x/12 → 2×12 = 3x → x = 8.',
  },
  {
    question: 'Can cross multiplication be used with decimals?',
    answer: 'Yes — the same diagonal products work with decimal numerators and denominators.',
  },
  {
    question: 'Can cross multiplication be used with negative numbers?',
    answer:
      'Yes. Signs follow ordinary multiplication; denominators still must be nonzero.',
  },
  {
    question: 'How do I compare fractions using cross multiplication?',
    answer:
      'Normalize signs, then compare A×D with B×C. The larger product belongs to the larger fraction.',
  },
  {
    question: 'How do I know if two fractions are equivalent?',
    answer: 'They are equivalent when A×D equals B×C.',
  },
  {
    question: 'Does cross multiplication work with percentages?',
    answer:
      'Convert percents to fractions or proportions (e.g. p/100 = part/whole), then cross multiply.',
  },
  {
    question: 'Can cross multiplication solve ratios?',
    answer: 'Yes — ratios written as proportions are solved the same way.',
  },
  {
    question: 'What happens if a denominator is zero?',
    answer: 'The fraction is undefined; the calculator rejects zero denominators.',
  },
  {
    question: 'Is cross multiplication the same as multiplying fractions?',
    answer:
      'No. Multiplying fractions is (A/B)×(C/D). Cross multiplication solves A/B = C/D.',
  },
  {
    question: 'When should I use cross multiplication?',
    answer:
      'Use it for proportions, equivalent fractions, missing terms in ratios, and fraction comparisons.',
  },
];
