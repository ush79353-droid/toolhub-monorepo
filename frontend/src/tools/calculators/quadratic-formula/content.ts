import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'qf-intro', label: 'Introduction' },
  { id: 'qf-what', label: 'What is the quadratic formula?' },
  { id: 'qf-coeff', label: 'Coefficients of a quadratic equation' },
  { id: 'qf-how', label: 'How to use this solver' },
  { id: 'qf-negative', label: 'Negative discriminant' },
  { id: 'qf-golden', label: 'Application: golden ratio' },
  { id: 'qf-faq', label: 'FAQs' },
];

export const QF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the quadratic formula?',
    answer:
      'For ax² + bx + c = 0 with a ≠ 0, x = (−b ± √(b² − 4ac))/(2a).',
  },
  {
    question: 'How do I find the discriminant?',
    answer: 'Δ = b² − 4ac. Its sign tells you the nature of the roots.',
  },
  {
    question: 'What happens when the discriminant is positive?',
    answer: 'Two distinct real solutions.',
  },
  {
    question: 'What happens when the discriminant is zero?',
    answer: 'One repeated real solution x = −b/(2a).',
  },
  {
    question: 'What happens when the discriminant is negative?',
    answer: 'Two complex conjugate solutions; no real x-intercepts.',
  },
  {
    question: 'Can a quadratic equation have two solutions?',
    answer:
      'Yes — at most two roots counting multiplicity (repeated root counts as two).',
  },
  {
    question: 'Can I use negative coefficients?',
    answer:
      'Yes. Keep each sign when substituting into Δ and the quadratic formula.',
  },
  {
    question: 'What is the vertex of a parabola?',
    answer: 'xᵥ = −b/(2a) and yᵥ = f(xᵥ). The axis of symmetry is x = xᵥ.',
  },
  {
    question: 'Can the quadratic formula solve equations that cannot be factored?',
    answer: 'Yes. It works for every quadratic with a ≠ 0.',
  },
  {
    question: 'What is the difference between exact and approximate roots?',
    answer:
      'Exact answers keep fractions and radicals when possible; approximate answers use decimals.',
  },
];
