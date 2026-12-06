import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PACE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'pace-vs-speed', label: 'Pace vs Speed' },
  { id: 'riegel', label: 'Race Prediction' },
  { id: 'comparison', label: 'Comparison Levels' },
  { id: 'faq', label: 'FAQ' },
];

export const PACE_FAQS = [
  {
    question: 'How do you calculate pace?',
    answer:
      'Pace is time divided by distance (for example minutes per kilometer). Speed is the inverse: distance divided by time (for example km/h).',
  },
  {
    question: 'How is the next-race finish predicted?',
    answer:
      'This tool uses Riegel’s formula T₂ = T₁ × (D₂/D₁)^1.06, the same exponent used by many race predictors including Omni’s race-predictor article. The prompt default 5 km in 25:00 predicts about 52:07 for 10 km.',
  },
  {
    question: 'What do the comparison levels mean?',
    answer:
      'Six educational bands from World Record to Beginner. Elite and Fast anchors follow Omni FAQ km/h figures; other bands are spaced illustratively. They are not official rankings or Omni proprietary percentile tables.',
  },
] as const;
