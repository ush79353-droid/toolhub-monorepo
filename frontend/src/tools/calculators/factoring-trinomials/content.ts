import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ft-what', label: 'What is a quadratic trinomial?' },
  { id: 'ft-use', label: 'Using this calculator' },
  { id: 'ft-how', label: 'How to factor trinomials' },
  { id: 'ft-steps', label: 'Factoring steps' },
  { id: 'ft-grouping', label: 'Grouping tips' },
  { id: 'ft-examples', label: 'Examples' },
  { id: 'ft-faq', label: 'FAQs' },
];

export const FT_FAQS: readonly FAQItem[] = [
  {
    question: 'How do I factor a trinomial?',
    answer:
      'For x² + bx + c, find two numbers with sum b and product c. For ax² + bx + c with a ≠ 1, use the AC method.',
  },
  {
    question: 'What is the AC method?',
    answer:
      'Multiply a·c, find m and n with m + n = b and m·n = ac, split bx into mx + nx, then factor by grouping.',
  },
  {
    question: 'How do you factor trinomials with a leading coefficient greater than 1?',
    answer:
      'Use the AC / middle-term splitting method, then grouping to extract a common binomial.',
  },
  {
    question: 'How do you factor a perfect square trinomial?',
    answer:
      'a² + 2ab + b² = (a + b)² and a² − 2ab + b² = (a − b)².',
  },
  {
    question: 'What is another name for the AC method?',
    answer: 'Middle-term splitting (then factoring by grouping).',
  },
  {
    question: 'Can all trinomials be factored?',
    answer:
      'Not over the integers or rationals. Some factor over the reals or only over the complex numbers.',
  },
  {
    question: 'Can an irreducible trinomial be factored?',
    answer:
      '“Irreducible” depends on the domain. Over the complexes every quadratic factors into linears.',
  },
  {
    question: 'How do I check whether my factoring is correct?',
    answer:
      'Expand the factors and compare coefficients with the original polynomial.',
  },
];
