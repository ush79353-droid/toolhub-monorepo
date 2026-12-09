import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GF_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'gf-what', label: 'What is the Gamma function?' },
  { id: 'gf-factorial', label: 'Gamma and factorials' },
  { id: 'gf-integral', label: 'Integral formula' },
  { id: 'gf-graphs', label: 'Gamma graphs' },
  { id: 'gf-calc', label: 'How to calculate Γ' },
  { id: 'gf-use', label: 'Using this calculator' },
  { id: 'gf-faq', label: 'FAQs' },
];

export const GF_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the Gamma function?',
    answer:
      'Γ(z) extends the factorial to real and complex numbers (except poles at 0, −1, −2, …). It appears in probability, analysis, and physics.',
  },
  {
    question: 'What is the Gamma function formula?',
    answer:
      'For Re(z) > 0, Γ(z) = ∫₀^∞ t^(z−1) e^(−t) dt. Elsewhere use analytic continuation (reflection / recurrence).',
  },
  {
    question: 'What is the relationship between Gamma and factorial?',
    answer: 'For positive integers n, Γ(n) = (n − 1)!. So Γ(5) = 4! = 24, not 5!.',
  },
  {
    question: 'What is Gamma of 1/2?',
    answer: 'Γ(1/2) = √π ≈ 1.772454.',
  },
  {
    question: 'What is Gamma of 5?',
    answer: 'Γ(5) = 4! = 24.',
  },
  {
    question: 'Is the Gamma function defined for negative numbers?',
    answer:
      'Yes for negative non-integers via analytic continuation. It has poles at non-positive integers.',
  },
  {
    question: 'What is the Gamma function recurrence formula?',
    answer: 'Γ(z + 1) = z Γ(z) wherever both sides are defined.',
  },
  {
    question: 'What is the reflection formula?',
    answer: 'Γ(z) Γ(1 − z) = π / sin(πz), where defined.',
  },
  {
    question: 'Can the Gamma function accept complex numbers?',
    answer:
      'Yes. This calculator’s Complex mode evaluates Γ(a + bi) with the Lanczos method.',
  },
  {
    question: 'Where is the Gamma function used?',
    answer:
      'In calculus, probability (gamma/beta distributions), statistics, physics, and engineering special functions.',
  },
];
