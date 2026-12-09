import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const HYP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'hyp-what', label: 'What are hyperbolic functions?' },
  { id: 'hyp-calc', label: 'How to calculate sinh, cosh, tanh' },
  { id: 'hyp-inv', label: 'Inverse hyperbolic functions' },
  { id: 'hyp-id', label: 'Important identities' },
  { id: 'hyp-props', label: 'Properties' },
  { id: 'hyp-use', label: 'How to use this calculator' },
  { id: 'hyp-faq', label: 'FAQs' },
];

export const HYP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a hyperbolic function?',
    answer:
      'A function built from exponentials that mirrors trig identities on the unit hyperbola x² − y² = 1. The primaries are sinh, cosh, and tanh.',
  },
  {
    question: 'What is the parity of sinh, cosh, and tanh?',
    answer: 'sinh and tanh are odd; cosh is even. Likewise csch/coth odd, sech even.',
  },
  {
    question: 'How do I calculate sinh, cosh, and tanh?',
    answer:
      'sinh(x)=(eˣ−e⁻ˣ)/2, cosh(x)=(eˣ+e⁻ˣ)/2, tanh(x)=sinh/cosh (or the equivalent exp ratio).',
  },
  {
    question: 'What are sinh(0) and cosh(0)?',
    answer: 'sinh(0)=0 and cosh(0)=1. coth(0) and csch(0) are undefined.',
  },
  {
    question: 'What is the difference between hyperbolic and trigonometric functions?',
    answer:
      'Trig uses the unit circle; hyperbolic functions use the unit hyperbola and exponential definitions, with analogous but not identical identities.',
  },
  {
    question: 'What is the main hyperbolic identity?',
    answer: 'cosh²(x) − sinh²(x) = 1.',
  },
  {
    question: 'Are hyperbolic functions defined for negative numbers?',
    answer:
      'Yes for sinh, cosh, tanh, and sech on all reals. coth and csch require x ≠ 0.',
  },
  {
    question: 'What are inverse hyperbolic functions?',
    answer:
      'They undo sinh…csch on suitable domains — written asinh/arsinh, acosh/arcosh, and so on.',
  },
  {
    question: 'Where are hyperbolic functions used?',
    answer:
      'Catenary curves, special relativity rapidity, heat transfer, and many engineering ODEs.',
  },
];
