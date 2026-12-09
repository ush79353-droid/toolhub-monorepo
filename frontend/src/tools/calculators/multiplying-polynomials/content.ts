import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mp-intro', label: 'Introduction' },
  { id: 'mp-terms', label: 'Polynomials, monomials, binomials' },
  { id: 'mp-monomials', label: 'Multiplying monomials' },
  { id: 'mp-mono-poly', label: 'Polynomial × monomial' },
  { id: 'mp-multiply', label: 'Multiplication of polynomials' },
  { id: 'mp-example', label: 'Example: using this calculator' },
  { id: 'mp-faq', label: 'FAQs' },
];

export const MP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the degree of a product of two polynomials?',
    answer:
      'If neither factor is the zero polynomial, deg(P₁·P₂) = deg(P₁) + deg(P₂). Leading zeros in the inputs do not raise the true degree.',
  },
  {
    question: 'Can the two polynomials have different degrees?',
    answer:
      'Yes. Choose each degree independently (0–10). Missing higher powers are treated as coefficient 0.',
  },
  {
    question: 'How does the calculator multiply?',
    answer:
      'It multiplies every term of P₁ by every term of P₂ (distributive property), then adds coefficients of like powers — the same process as coefficient convolution.',
  },
  {
    question: 'What happens to zero coefficients?',
    answer:
      'Blank fields count as 0. Zero product terms are omitted from the expanded display, and leading zeros are dropped from the simplified result.',
  },
  {
    question: 'Is (x−2)(x+2) handled correctly?',
    answer:
      'Yes. Outer and inner terms cancel, leaving x² − 4 (a difference of squares).',
  },
];
