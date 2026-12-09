import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cc-complex', label: 'Complex numbers' },
  { id: 'cc-what', label: 'What is a complex conjugate?' },
  { id: 'cc-geometry', label: 'Geometrical representation' },
  { id: 'cc-props', label: 'Complex conjugate properties' },
  { id: 'cc-pairs', label: 'Complex conjugate pairs' },
  { id: 'cc-examples', label: 'Examples' },
  { id: 'cc-use', label: 'Using this calculator' },
  { id: 'cc-apps', label: 'Applications' },
  { id: 'cc-faq', label: 'FAQs' },
];

export const CC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the complex conjugate of a number?',
    answer:
      'It has the same real part and the opposite imaginary part: if z = a + bi then z̄ = a − bi.',
  },
  {
    question: 'How do you find the complex conjugate of 3 + 4i?',
    answer: 'Keep 3 and flip the sign of 4i → z̄ = 3 − 4i.',
  },
  {
    question: 'What is the complex conjugate of a real number?',
    answer:
      'A real number equals its conjugate because the imaginary part is already zero.',
  },
  {
    question: 'What is the complex conjugate of 5 − 7i?',
    answer: 'z̄ = 5 + 7i.',
  },
  {
    question: 'What happens when you multiply a complex number by its conjugate?',
    answer:
      '(a + bi)(a − bi) = a² + b², a real nonnegative number equal to |z|².',
  },
  {
    question: 'Are complex conjugates reflections across the real axis?',
    answer:
      'Yes. The point (a, b) maps to (a, −b) — a mirror image across the real axis.',
  },
  {
    question: 'Can a complex number equal its conjugate?',
    answer: 'Yes, exactly when the imaginary part is zero (z is real).',
  },
  {
    question: 'What is the conjugate of a conjugate?',
    answer: 'Applying the conjugate twice returns the original: z̄̄ = z.',
  },
  {
    question: 'Why are complex conjugates useful?',
    answer:
      'They simplify division, compute moduli, and appear throughout engineering and physics calculations with complex quantities.',
  },
];
