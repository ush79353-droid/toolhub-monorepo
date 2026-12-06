import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const IQ_PERCENTILE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'IQ Percentile Calculator' },
  { id: 'formula', label: 'Formula' },
  { id: 'standard-deviations', label: 'Standard Deviations' },
  { id: 'how-to-use', label: 'How to Use' },
  { id: 'iq-percentile-faq', label: 'Frequently Asked Questions' },
];

export const IQ_PERCENTILE_FAQS: readonly FAQItem[] = [
  {
    question: 'What formula does this calculator use?',
    answer:
      'On a normal IQ model with mean μ = 100, z = (IQ − μ) / σ and percentile = 100 × Φ(z), where Φ is the standard normal cumulative distribution function. Display values are rounded; the underlying z-score uses full precision.',
  },
  {
    question: 'Why offer SD 15 and SD 16?',
    answer:
      'Many Wechsler-family and Stanford-Binet style scales use a standard deviation of 15 around a mean of 100. The Cattell Culture Fair III scale commonly uses σ = 16. The mean stays 100; the spread changes how far a given score sits from average.',
  },
  {
    question: 'Does this measure my intelligence?',
    answer:
      'No. This tool maps a number you enter onto a theoretical bell curve. It does not administer a test, apply instrument-specific norms, or diagnose any condition.',
  },
  {
    question: 'Is my IQ score stored?',
    answer:
      'No. The score stays in your browser for this session. Share uses only the public page URL.',
  },
];