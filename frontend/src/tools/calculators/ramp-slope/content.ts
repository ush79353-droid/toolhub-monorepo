import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const RAMP_SLOPE_TOC: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'Ramp Slope Basics' },
  { id: 'formula', label: 'Geometry Formulas' },
  { id: 'faq', label: 'FAQ' },
];

export const RAMP_SLOPE_FAQS = [
  {
    question: 'What does 1:12 mean?',
    answer:
      'For every 1 unit of rise you need 12 units of horizontal run. That is about 4.76° or an 8.33% grade — a common ADA maximum for unassisted wheelchair ramps.',
  },
  {
    question: 'Does this certify ADA compliance?',
    answer:
      'No. It calculates geometry and shows reference ratios and landing notes. Full compliance also covers width, handrails, edge protection, and local code.',
  },
] as const;
