import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PIPE_VOLUME_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Pipe volume' },
  { id: 'formula', label: 'Formula' },
  { id: 'faq', label: 'FAQ' },
];

export const PIPE_VOLUME_FAQS = [
  {
    question: 'Volume of a 15 cm ID pipe that is 6 m long?',
    answer:
      'V = π×(7.5 cm)²×600 cm ≈ 106.03 L (0.106 m³). Water mass at 997 kg/m³ ≈ 105.71 kg.',
  },
] as const;
