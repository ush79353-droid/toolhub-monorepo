import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'ef-what', label: 'What is the error function?' },
  { id: 'ef-erfc', label: 'Complementary error function' },
  { id: 'ef-erfinv', label: 'Inverse error function' },
  { id: 'ef-erfcinv', label: 'Inverse complementary erf' },
  { id: 'ef-use', label: 'Using this calculator' },
  { id: 'ef-hand', label: 'Calculate erf by hand' },
  { id: 'ef-table', label: 'Error function table' },
  { id: 'ef-faq', label: 'FAQs' },
];

export const EF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is erf(x)?',
    answer:
      'The error function erf(x) = (2/√π) ∫₀ˣ e^(−t²) dt. It is odd, erf(0) = 0, and approaches ±1 as x → ±∞.',
  },
  {
    question: 'How is erfc related to erf?',
    answer: 'erfc(x) = 1 − erf(x). It is useful for Gaussian tail probabilities.',
  },
  {
    question: 'What is the domain of erf⁻¹?',
    answer:
      'Open interval (−1, 1). Values ±1 are undefined (would require infinite arguments).',
  },
  {
    question: 'What is the domain of erfc⁻¹?',
    answer:
      'Open interval (0, 2). erfc⁻¹(x) = erf⁻¹(1 − x), and erfc⁻¹(1) = 0.',
  },
  {
    question: 'How is erf related to the normal CDF?',
    answer:
      'Φ(x) = ½ [1 + erf(x/√2)]. The standard normal CDF is a scaled and shifted error function.',
  },
  {
    question: 'Can I compute erf by hand?',
    answer:
      'Yes for small x via the Maclaurin series. Larger |x| need numerical methods (as this calculator uses).',
  },
];
