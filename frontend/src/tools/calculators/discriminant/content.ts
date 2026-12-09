import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'di-what', label: 'What is the discriminant?' },
  { id: 'di-formula', label: 'Discriminant formula' },
  { id: 'di-how', label: 'How to find the discriminant' },
  { id: 'di-props', label: 'Properties' },
  { id: 'di-quad', label: 'Quadratic equation' },
  { id: 'di-higher', label: 'Higher-degree polynomials' },
  { id: 'di-examples', label: 'Examples' },
  { id: 'di-use', label: 'Using this calculator' },
  { id: 'di-faq', label: 'FAQs' },
];

export const DI_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the discriminant?',
    answer:
      'For ax² + bx + c = 0, D = b² − 4ac. Its sign tells whether the roots are two distinct reals, one repeated real, or a complex conjugate pair.',
  },
  {
    question: 'What does D > 0 mean?',
    answer: 'Two distinct real roots; the parabola crosses the x-axis twice.',
  },
  {
    question: 'What does D = 0 mean?',
    answer: 'A repeated real root; the parabola touches the x-axis once at the vertex.',
  },
  {
    question: 'What does D < 0 mean?',
    answer:
      'No real roots — two complex conjugates. The parabola misses the x-axis.',
  },
  {
    question: 'How do you calculate the discriminant?',
    answer: 'Identify a, b, c then compute b² − 4ac.',
  },
  {
    question: 'Can a be zero?',
    answer:
      'No for a quadratic. If a = 0 the equation is linear (or constant), not quadratic.',
  },
  {
    question: 'How is the discriminant related to the quadratic formula?',
    answer:
      'The quadratic formula is x = (−b ± √D)/(2a); D is the expression under the square root.',
  },
  {
    question: 'Do higher-degree polynomials have discriminants?',
    answer:
      'Yes, but their formulas differ from b² − 4ac. The quadratic formula is special to degree 2.',
  },
];
