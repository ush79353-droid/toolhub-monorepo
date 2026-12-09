import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'dr-what', label: "What is Descartes' Rule of Signs?" },
  { id: 'dr-how', label: 'How to use the rule' },
  { id: 'dr-use', label: 'How to use this calculator' },
  { id: 'dr-examples', label: 'Examples' },
  { id: 'dr-faq', label: 'FAQs' },
];

export const DR_FAQS: readonly FAQItem[] = [
  {
    question: "Does Descartes' Rule of Signs always work?",
    answer:
      'It correctly restricts possible positive and negative real root counts for real-coefficient polynomials, but it does not identify which count is actual or find the roots themselves.',
  },
  {
    question: 'How do I determine the multiplicity of zero as a root?',
    answer:
      'It equals the lowest power of x with a nonzero coefficient — e.g. x³ + 2x² = x²(x + 2) has zero with multiplicity 2.',
  },
  {
    question: 'How do I find the number of non-real roots?',
    answer:
      'Subtract the maximum possible real roots (positive + negative + zero multiplicity) from the degree. Remaining roots may be non-real and come in conjugate pairs when coefficients are real.',
  },
  {
    question: 'Can there be zero sign changes?',
    answer:
      'Yes. Zero changes in P(x) means no positive roots; zero changes in P(−x) means no negative roots.',
  },
  {
    question: 'Can the rule determine exact roots?',
    answer:
      'No. It only lists possible counts that differ from the sign-change count by a nonnegative even integer.',
  },
  {
    question: 'What happens with zero coefficients?',
    answer:
      'Zeros are skipped when counting consecutive sign changes; they do not create or remove a change by themselves.',
  },
  {
    question: 'Can a polynomial have repeated roots?',
    answer:
      'Yes. Multiplicities still count toward the degree; Descartes only constrains positive/negative possibilities, not multiplicities of nonzero roots.',
  },
  {
    question: 'Does the rule work for every degree?',
    answer:
      'Yes for any finite-degree real polynomial. This calculator supports degrees 1–10.',
  },
  {
    question: 'How do I calculate P(−x)?',
    answer:
      'Replace x with −x: odd powers flip sign; even powers stay the same.',
  },
];
