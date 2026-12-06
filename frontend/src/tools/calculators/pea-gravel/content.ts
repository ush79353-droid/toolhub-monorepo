import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEA_GRAVEL_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'How to Calculate Pea Gravel' },
  { id: 'formula', label: 'Volume and Weight' },
  { id: 'faq', label: 'FAQ' },
];

export const PEA_GRAVEL_FAQS = [
  {
    question: 'How much does pea gravel weigh?',
    answer:
      'Omni uses about 111.6 lb/ft³ (1,788 kg/m³). Five cubic feet weigh about 558 lb.',
  },
] as const;
