import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const FP_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'fp-how', label: 'How to use the floating-point calculator' },
  { id: 'fp-what', label: 'What is a floating-point number?' },
  { id: 'fp-works', label: 'How floating-point representation works' },
  { id: 'fp-ieee', label: 'IEEE 754 floating-point standard' },
  { id: 'fp-example', label: '32-bit floating-point example' },
  { id: 'fp-errors', label: 'Precision and rounding errors' },
  { id: 'fp-special', label: 'Normalized and subnormal numbers' },
  { id: 'fp-formulas', label: 'Floating-point formulas' },
  { id: 'fp-compare', label: 'Comparison of floating-point formats' },
  { id: 'fp-faq', label: 'FAQs' },
];

export const FP_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a floating-point number?',
    answer:
      'A floating-point value represents a real number using a sign, a significand (mantissa), and an exponent—typically in base 2 under IEEE 754—so computers can store a wide dynamic range in fixed bit widths.',
  },
  {
    question: 'What is IEEE 754?',
    answer:
      'IEEE 754 is the widely adopted standard for binary floating-point arithmetic. It defines formats (e.g. binary16/32/64), rounding, and special values such as ±Infinity, NaN, and signed zero.',
  },
  {
    question: 'What is the difference between float32 and float64?',
    answer:
      'Float32 uses 32 bits (8 exp + 23 frac, bias 127); float64 uses 64 bits (11 exp + 52 frac, bias 1023). Double offers wider range and about 15–16 decimal digits versus ~7 for single.',
  },
  {
    question: 'Why are floating-point numbers inaccurate sometimes?',
    answer:
      'Many decimal fractions (like 0.1) have no finite binary expansion. Finite formats round to the nearest representable value, which introduces small representation errors.',
  },
  {
    question: 'What is machine epsilon?',
    answer:
      'Machine epsilon is the gap between 1 and the next representable number above 1 in a given format—about 2^-23 for float32 and 2^-52 for float64.',
  },
  {
    question: 'What is a mantissa?',
    answer:
      'Mantissa is a traditional name for the significand—the fractional part of the floating-point encoding. In normalized IEEE binary formats the leading 1 is implicit.',
  },
  {
    question: 'What is a subnormal number?',
    answer:
      'Subnormals (exp field all zeros, nonzero fraction) fill the gap near zero below the smallest normal, with a leading 0 instead of 1, gradually underflowing toward zero.',
  },
  {
    question: 'Can floating-point numbers represent infinity?',
    answer:
      'Yes. An all-ones exponent with a zero fraction encodes ±Infinity in IEEE 754 binary formats.',
  },
  {
    question: 'What does NaN mean?',
    answer:
      'NaN (Not a Number) signals an invalid or undefined result (e.g. 0/0). It uses an all-ones exponent with a nonzero fraction payload.',
  },
  {
    question: 'Why does 0.1 + 0.2 sometimes not equal 0.3?',
    answer:
      '0.1 and 0.2 are rounded binary approximations. Their sum is the floating-point sum of those approximations, which may differ slightly from the rounded representation of 0.3—expected IEEE behavior, not necessarily a calculator bug.',
  },
];
