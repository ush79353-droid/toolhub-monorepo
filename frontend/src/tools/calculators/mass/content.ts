import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MASS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'mass-what', label: 'What is mass?' },
  { id: 'mass-vs-weight', label: 'Mass vs. Weight' },
  { id: 'mass-density-volume', label: 'Mass from Density and Volume' },
  { id: 'mass-faq', label: 'FAQs' },
];

export const MASS_FAQS: readonly FAQItem[] = [
  {
    question: 'How is mass calculated here?',
    answer: 'Mass = density × volume (m = ρ × V), after converting to kg/m³ and m³.',
  },
  {
    question: 'Example: 8900 kg/m³ and 1 m³?',
    answer: 'm = 8900 × 1 = 8900 kg.',
  },
  {
    question: 'Is mass the same as weight?',
    answer:
      'No. Mass is constant; weight depends on gravity (W = m × g). On the Moon, weight is about one-sixth of Earth weight for the same mass.',
  },
  {
    question: 'Which density tool should I use?',
    answer:
      'Use Density Conversion for unit changes. The Density Calculator catalog page is linked when available.',
  },
];
