import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IV_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'iv-intro', label: 'Introduction' },
  { id: 'iv-eq', label: 'Inverse variation equation' },
  { id: 'iv-graph', label: 'Graph of inverse variation' },
  { id: 'iv-k', label: 'Finding the constant k' },
  { id: 'iv-examples', label: 'Examples' },
  { id: 'iv-use', label: 'How to use this calculator' },
  { id: 'iv-faq', label: 'FAQs' },
];

export const IV_FAQS: readonly FAQItem[] = [
  {
    question: 'How do you recognize inverse variation?',
    answer:
      'Two variables vary inversely when their product is constant: xy = k for every paired observation.',
  },
  {
    question: 'What is y = 14/x at x = 4?',
    answer: 'y = 14/4 = 3.5.',
  },
  {
    question: 'What is the difference between direct and inverse variation?',
    answer:
      'Direct: y = kx (product with x grows together). Inverse: y = k/x (product xy stays constant).',
  },
  {
    question: 'What is the inverse variation constant?',
    answer: 'k = xy. It sets the scale of the hyperbola y = k/x.',
  },
  {
    question: 'Can inverse variation have negative values?',
    answer:
      'Yes. Negative k places the branches in Q2 and Q4; negative x or y flips signs accordingly.',
  },
  {
    question: 'What happens when x equals zero?',
    answer:
      'y = k/x is undefined at x = 0 — the y-axis is a vertical asymptote.',
  },
];
