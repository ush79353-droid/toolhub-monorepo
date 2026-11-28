import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SIR_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'introduction',
    label: 'What is the infectious disease and epidemic calculator?',
  },
  {
    id: 'how-to',
    label: 'How to simulate an infection epidemic (SIR model and more)?',
  },
  {
    id: 'pandemics',
    label: 'SARS-CoV-2, influenza… pandemics vs epidemics',
  },
  { id: 'fighting', label: 'Fighting the infection' },
  { id: 'limits', label: 'Limitations of the SIR model' },
  { id: 'sir-faq', label: 'Frequently Asked Questions' },
];

export const SIR_FAQS: readonly FAQItem[] = [
  {
    question: 'What does R₀ mean in the presets?',
    answer:
      'R₀ = β/γ for this closed SIR teaching model. Presets document β and γ (e.g., common cold R₀=2.8 with a 5-day infectious period).',
  },
  {
    question: 'Is this a COVID forecast?',
    answer:
      'No. It is an aggregate educational SIR simulation with optional disease-shaped rate presets.',
  },
];
