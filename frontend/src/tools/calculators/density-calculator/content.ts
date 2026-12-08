import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const DENSITY_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'density-explain', label: 'What is density?' },
  { id: 'density-units', label: 'Common Density Units' },
  { id: 'density-materials', label: 'Density of Common Materials' },
  { id: 'density-faq', label: 'FAQs' },
];

export const DENSITY_FAQS: readonly FAQItem[] = [
  {
    question: 'What is density?',
    answer:
      'Density ρ is mass per unit volume: ρ = m / V, commonly in kg/m³.',
  },
  {
    question: 'How many values do I enter?',
    answer:
      'Pick a mode (Find Density, Volume, or Mass), enter the two known values, and Calculate solves the third.',
  },
  {
    question: 'Example: 8900 kg and 1 m³?',
    answer: 'ρ = 8900 / 1 = 8900 kg/m³.',
  },
  {
    question: 'Where is the Mass Calculator?',
    answer: 'Open /tools/mass-calculator to compute mass from density and volume.',
  },
];
