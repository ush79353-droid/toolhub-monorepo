import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const APACHE_II_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'introduction', label: 'APACHE II Calculator' },
  { id: 'what', label: 'What is the APACHE II score?' },
  { id: 'how', label: 'How to calculate APACHE II score?' },
  { id: 'apache-ii-faq', label: 'Frequently Asked Questions' },
];

export const APACHE_II_FAQS: readonly FAQItem[] = [
  {
    question: 'What does APACHE II measure?',
    answer:
      'It combines acute physiology, age, and chronic health points into a severity score originally described for ICU populations. It is educational here and not an individual prognosis.',
  },
  {
    question: 'When is A–a gradient used instead of PaO₂?',
    answer:
      'When FiO₂ is ≥50%, APACHE II scores the alveolar–arterial oxygen gradient. When FiO₂ is <50%, it scores PaO₂ bands.',
  },
  {
    question: 'Are values stored?',
    answer: 'No. Share uses the public page URL only.',
  },
];
