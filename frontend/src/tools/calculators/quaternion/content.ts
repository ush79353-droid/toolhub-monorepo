import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const QQ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'qq-intro', label: 'Introduction' },
  { id: 'qq-what', label: 'What is a quaternion?' },
  { id: 'qq-ops', label: 'Arithmetic operations' },
  { id: 'qq-multiply', label: 'Multiplication' },
  { id: 'qq-norm', label: 'Conjugate, magnitude, inverse' },
  { id: 'qq-rotate', label: '3D rotations' },
  { id: 'qq-faq', label: 'FAQs' },
];

export const QQ_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a quaternion?',
    answer:
      'A four-component number q = a + bi + cj + dk extending complex numbers with units i, j, k.',
  },
  {
    question: 'How many components does a quaternion have?',
    answer: 'Four: one real (scalar) and three imaginary (vector) components.',
  },
  {
    question: 'What are the basic quaternion multiplication rules?',
    answer:
      'i² = j² = k² = −1, ij = k, jk = i, ki = j, and the opposite products reverse sign.',
  },
  {
    question: 'Is quaternion multiplication commutative?',
    answer: 'No. In general pq ≠ qp.',
  },
  {
    question: 'How do you calculate the quaternion magnitude?',
    answer: '|q| = √(a² + b² + c² + d²).',
  },
  {
    question: 'What is a quaternion conjugate?',
    answer: 'q̄ = a − bi − cj − dk (imaginary signs flipped).',
  },
  {
    question: 'How do you find a quaternion inverse?',
    answer: 'For nonzero q, q⁻¹ = q̄ / |q|².',
  },
  {
    question: 'What is a unit quaternion?',
    answer: 'A quaternion with magnitude 1, used to represent 3D rotations.',
  },
  {
    question: 'How are quaternions used in 3D rotations?',
    answer:
      'A unit quaternion encodes axis and half-angle; vectors rotate via v′ = q v q⁻¹.',
  },
  {
    question: 'Can a zero quaternion have an inverse?',
    answer: 'No. The zero quaternion has no multiplicative inverse.',
  },
  {
    question: 'Why are quaternions preferred for 3D orientation?',
    answer:
      'They compose smoothly and avoid gimbal lock that can affect Euler angles.',
  },
  {
    question: 'Are quaternions related to complex numbers?',
    answer:
      'Yes. Complex numbers are the special case with j = k = 0.',
  },
];
