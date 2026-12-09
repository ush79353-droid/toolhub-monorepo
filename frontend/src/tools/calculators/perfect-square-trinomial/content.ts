import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PST_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pst-intro', label: 'Introduction' },
  { id: 'pst-what', label: 'What are perfect square trinomials?' },
  { id: 'pst-formula', label: 'Perfect square trinomial formula' },
  { id: 'pst-how', label: 'How to use this calculator' },
  { id: 'pst-factor', label: 'How do I factor them?' },
  { id: 'pst-examples', label: 'Worked examples' },
  { id: 'pst-faq', label: 'FAQs' },
];

export const PST_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I determine if a trinomial is a perfect square?',
    answer:
      'Use (u±v)² = u² ± 2uv + v², or check a > 0 and discriminant D = b² − 4ac = 0. The middle term must equal ±2√(ac) when a and c are nonnegative.',
  },
  {
    question: 'How do I make a perfect square trinomial?',
    answer:
      'Expand (u+v)² or (u−v)², or complete the square so the constant matches (b/(2√a))² when a > 0.',
  },
  {
    question: 'What is a perfect square trinomial?',
    answer:
      'A quadratic trinomial that equals the square of a linear binomial, such as (x+2)² = x² + 4x + 4.',
  },
  {
    question: 'Is x² + 4x + 4 a perfect square trinomial?',
    answer: 'Yes. x² + 4x + 4 = (x + 2)².',
  },
  {
    question: 'Is x² + 2x + 2 a perfect square trinomial?',
    answer: 'No. Its discriminant is −4, not zero.',
  },
  {
    question:
      'What is the difference between a perfect square trinomial and a difference of squares?',
    answer:
      'A perfect square trinomial is (u±v)². A difference of squares is a² − b² = (a−b)(a+b) and is not a three-term square.',
  },
];
