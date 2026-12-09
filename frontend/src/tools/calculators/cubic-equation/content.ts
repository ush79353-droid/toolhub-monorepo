import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CU_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cu-what', label: 'What is a cubic equation?' },
  { id: 'cu-solve', label: 'How to solve a cubic equation' },
  { id: 'cu-formula', label: 'Cubic equation formula' },
  { id: 'cu-hand', label: 'Solve by hand' },
  { id: 'cu-cardano', label: 'What is the cubic formula?' },
  { id: 'cu-disc', label: 'Discriminant' },
  { id: 'cu-examples', label: 'Examples' },
  { id: 'cu-faq', label: 'FAQs' },
];

export const CU_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a cubic equation?',
    answer:
      'A degree-three polynomial equation ax³ + bx² + cx + d = 0 with a ≠ 0.',
  },
  {
    question: 'How many roots does a cubic equation have?',
    answer:
      'Three roots over the complex numbers, counting multiplicities. With real coefficients, non-real roots appear as conjugate pairs.',
  },
  {
    question: 'Can a cubic equation have three real roots?',
    answer:
      'Yes. When the depressed-cubic discriminant Δ > 0, there are three distinct real roots.',
  },
  {
    question: 'Can a cubic equation have complex roots?',
    answer:
      'Yes. When Δ < 0 there is one real root and two complex conjugate roots.',
  },
  {
    question: 'How do I solve a cubic equation manually?',
    answer:
      'Try the rational root theorem and factoring; otherwise depress the cubic and use Cardano’s formula or the trigonometric identity.',
  },
  {
    question: 'What is Cardano’s formula?',
    answer:
      'A closed-form solution for t³ + pt + q = 0 using cube roots of −q/2 ± √D, then shifting back by A/3.',
  },
  {
    question: 'What is the discriminant of a cubic equation?',
    answer:
      'For the depressed form, Δ = −4p³ − 27q². Its sign classifies three real roots, multiples, or one real + two complex.',
  },
  {
    question: 'Can a cubic equation have repeated roots?',
    answer:
      'Yes. When Δ = 0 there is a multiple root (double or triple).',
  },
  {
    question: 'What happens if the leading coefficient is zero?',
    answer:
      'The equation is no longer cubic — it drops to quadratic or lower degree.',
  },
  {
    question: 'How accurate is the cubic equation calculator?',
    answer:
      'It uses stable trig/Cardano branches and reports substitution residuals. Tiny floating-point noise can remain near multiple roots.',
  },
];
