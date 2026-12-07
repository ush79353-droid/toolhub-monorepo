import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const GAMBREL_ROOF_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Gambrel roof' },
  { id: 'formula', label: 'Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const GAMBREL_ROOF_FAQS = [
  {
    question: 'What is the half-circle method?',
    answer:
      'The knuckle and ridge lie on a semicircle of radius W/2, so H = W/2 and the lower pitch is exactly 45° steeper than the upper pitch (θ = Φ + 45°).',
  },
  {
    question: 'How is attic volume estimated?',
    answer:
      'Omni’s prism formula: V = 2L × (x₁y₁/2 + x₂y₂/2 + x₂y₁), excluding overhangs and framing.',
  },
] as const;
