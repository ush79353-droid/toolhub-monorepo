import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CN_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cn-what', label: 'What is a complex number?' },
  { id: 'cn-polar', label: 'Polar form' },
  { id: 'cn-sum', label: 'Sum and difference' },
  { id: 'cn-mul', label: 'Multiply and divide' },
  { id: 'cn-power', label: 'Power and logarithm' },
  { id: 'cn-use', label: 'Using this calculator' },
  { id: 'cn-props', label: 'Properties' },
  { id: 'cn-apps', label: 'Real-life uses' },
  { id: 'cn-faq', label: 'FAQs' },
];

export const CN_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a complex number?',
    answer:
      'A number z = a + bi with real part a, imaginary coefficient b, and i² = −1.',
  },
  {
    question: 'How do you add complex numbers?',
    answer:
      'Add real parts together and imaginary parts together: (a+bi)+(c+di)=(a+c)+(b+d)i.',
  },
  {
    question: 'How do you multiply complex numbers?',
    answer:
      'Distribute and use i² = −1: (a+bi)(c+di)=(ac−bd)+(ad+bc)i.',
  },
  {
    question: 'How do you divide complex numbers?',
    answer:
      'Multiply numerator and denominator by the conjugate of the denominator so the denominator becomes real.',
  },
  {
    question: 'What is the modulus of a complex number?',
    answer: '|z| = √(a² + b²), the distance from the origin in the complex plane.',
  },
  {
    question: 'What is the polar form of a complex number?',
    answer:
      'z = r(cos θ + i sin θ) with r = |z| and θ = arg(z). Also z = r e^(iθ).',
  },
  {
    question: 'Can complex numbers be negative?',
    answer:
      'Real and imaginary parts can each be negative; “negative complex” is not a single ordered idea like for reals.',
  },
  {
    question: 'What happens when you multiply a complex number by its conjugate?',
    answer: '(a+bi)(a−bi) = a² + b² = |z|², a real nonnegative value.',
  },
  {
    question: 'What is the difference between real and imaginary numbers?',
    answer:
      'Reals have b = 0. Pure imaginaries have a = 0 and b ≠ 0. General complexes may have both nonzero.',
  },
  {
    question: 'Why are complex numbers important?',
    answer:
      'They model magnitude and phase in AC circuits, signals, quantum mechanics, and algebra (roots of polynomials).',
  },
];
