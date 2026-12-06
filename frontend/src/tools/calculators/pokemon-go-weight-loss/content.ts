import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const POGO_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How It Works' },
  { id: 'calories', label: 'Calorie Model' },
  { id: 'faq', label: 'FAQ' },
];

export const POGO_FAQS = [
  {
    question: 'How is walking distance calculated?',
    answer:
      'Distance (km) = egg distance (2, 5, or 10 km) × number of eggs. Time = distance ÷ walking speed.',
  },
  {
    question: 'Where do the calorie numbers come from?',
    answer:
      'Flat-terrain ShapeSense walking equation (0% grade) using speed, body weight, and time. Weight loss uses the common 7,700 kcal ≈ 1 kg fat heuristic as an entertainment estimate.',
  },
] as const;
