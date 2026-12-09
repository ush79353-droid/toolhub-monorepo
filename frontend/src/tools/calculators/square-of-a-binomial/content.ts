import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SOB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sob-what', label: 'What is the square of a binomial?' },
  { id: 'sob-formula', label: 'Binomial square formula' },
  { id: 'sob-use', label: 'How to use this calculator' },
  { id: 'sob-examples', label: 'Worked examples' },
  { id: 'sob-mistakes', label: 'Common mistakes' },
  { id: 'sob-pst', label: 'Perfect square trinomials' },
  { id: 'sob-faq', label: 'FAQs' },
];

export const SOB_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the rule for the square of a binomial?',
    answer: '(a + b)² = a² + 2ab + b². Square each term and add twice their product.',
  },
  {
    question: 'How do I square a binomial difference?',
    answer:
      '(a − b)² = a² − 2ab + b². The middle term is negative because the cross products are negative.',
  },
  {
    question: 'What is the result when you square a binomial?',
    answer:
      'A perfect square trinomial: two squared terms plus (or minus) twice the product of the originals.',
  },
  {
    question: 'What are perfect square trinomials?',
    answer:
      'Trinomials of the form a² ± 2ab + b² that factor as (a ± b)².',
  },
  {
    question: 'What is the result of a square of a binomial with zero?',
    answer: '(a + 0)² = a². The middle and constant terms vanish.',
  },
  {
    question: 'Why is the middle term doubled?',
    answer:
      'Expanding (a + b)(a + b) produces two identical cross terms ab + ab = 2ab.',
  },
  {
    question: 'Is the square of a binomial always positive?',
    answer:
      'For real a and b, (a ± b)² ≥ 0. Individual expanded terms may still be negative before combining.',
  },
  {
    question:
      'What is the difference between squaring a binomial and multiplying two binomials?',
    answer:
      'Squaring is the special case where both factors are identical, so Outer and Inner match.',
  },
  {
    question: 'Can I square a binomial containing variables?',
    answer:
      'Yes. For example (x + 4)² = x² + 8x + 16 and (2x + 3)² = 4x² + 12x + 9.',
  },
  {
    question: 'How do I find a missing coefficient?',
    answer:
      'You need another independent fact — such as the middle coefficient 2ab or the constant b². One free term alone does not determine the other.',
  },
];
