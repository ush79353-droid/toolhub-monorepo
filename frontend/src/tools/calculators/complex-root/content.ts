import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cr-what', label: 'What is a complex root?' },
  { id: 'cr-finding', label: 'Finding roots of complex numbers' },
  { id: 'cr-use', label: 'How to use this calculator' },
  { id: 'cr-hand', label: 'How to find roots by hand' },
  { id: 'cr-unity', label: 'Roots of unity' },
  { id: 'cr-faq', label: 'FAQs' },
];

export const CR_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a complex root?',
    answer:
      'An nth root of z is any w such that wⁿ = z. Every nonzero complex z has exactly n distinct nth roots.',
  },
  {
    question: 'How do you find the nth roots of a complex number?',
    answer:
      'Write z = r(cos θ + i sin θ), then w_k = ⁿ√r [cos((θ+2πk)/n) + i sin((θ+2πk)/n)] for k = 0…n−1.',
  },
  {
    question: 'What are the square roots of −1?',
    answer: 'i and −i.',
  },
  {
    question: 'What are the fourth roots of 16?',
    answer: '2, 2i, −2, and −2i.',
  },
  {
    question: 'What are roots of unity?',
    answer:
      'Solutions of zⁿ = 1. They lie on the unit circle, equally spaced by 360°/n.',
  },
  {
    question: 'Do all nth roots have the same magnitude?',
    answer:
      'Yes for nonzero z: every root has magnitude ⁿ√|z| and they differ only by argument.',
  },
  {
    question: 'What is the nth root of 0?',
    answer: 'Only 0. The calculator shows one unique root with multiplicity n.',
  },
  {
    question: 'Can I enter polar form?',
    answer:
      'Yes. Choose polar input, enter r and θ in degrees or radians, then pick n and an output format.',
  },
];
