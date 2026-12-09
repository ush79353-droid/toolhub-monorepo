import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CTS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cts-intro', label: 'Introduction' },
  { id: 'cts-how', label: 'How does this calculator work?' },
  { id: 'cts-example', label: 'Step-by-step example' },
  { id: 'cts-special', label: 'Special cases' },
  { id: 'cts-formula', label: 'Quadratic formula via completing the square' },
  { id: 'cts-geometry', label: 'Geometrical explanation' },
  { id: 'cts-faq', label: 'FAQs' },
];

export const CTS_FAQS: readonly FAQItem[] = [
  {
    question: 'What does completing the square mean?',
    answer:
      'It rewrites a quadratic as a perfect square plus or minus a constant, which makes roots and the vertex easy to read.',
  },
  {
    question: 'How do you complete the square for x² + 6x + 5?',
    answer:
      'x² + 6x = −5 → add 9 → (x + 3)² = 4 → x + 3 = ±2 → x = −1 or x = −5.',
  },
  {
    question: 'Can you complete the square when a is not 1?',
    answer:
      'Yes. Divide every term by a first so the x² coefficient becomes 1, then complete the square.',
  },
  {
    question: 'Why do we add half the coefficient of x squared?',
    answer:
      'Half of b (after dividing by a), then squared, is exactly the constant that makes a perfect-square trinomial.',
  },
  {
    question: 'Can completing the square produce complex solutions?',
    answer:
      'Yes. When the discriminant is negative, the square root is imaginary and you get complex conjugate roots.',
  },
  {
    question: 'What is the vertex form of a quadratic equation?',
    answer:
      'y = a(x − h)² + k, where h = −b/(2a) is the axis of symmetry and k is the vertex height.',
  },
  {
    question: 'Is completing the square the same as factoring?',
    answer:
      'No. Factoring writes a product of linear factors when they exist over the reals; completing the square always produces a squared binomial plus a constant.',
  },
  {
    question: 'When should I use completing the square?',
    answer:
      'Use it to solve quadratics, derive the quadratic formula, or identify a parabola’s vertex without graphing.',
  },
];
