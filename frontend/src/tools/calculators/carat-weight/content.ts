import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CW_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'how-to-use',
    label: 'How to use this carat weight calculator for diamonds',
  },
  { id: 'carat-to-gram', label: 'Carat-to-gram conversion' },
  { id: 'related-tools', label: 'Other similar tools' },
  { id: 'carat-weight-faq', label: 'FAQs' },
];

export const CW_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the weight in carat of a 1.5 mm diamond?',
    answer:
      'Diameter alone is not enough. Weight depends on shape and depth (and optional girdle/culet factors). For a round stone, enter diameter 1.5 mm and the measured depth to get an estimate. Without depth, any carat figure would be guesswork.',
  },
  {
    question: 'What is the weight in carat of a 9 × 7 mm diamond?',
    answer:
      'Length and width alone are insufficient. You also need depth, shape, and proportions. Enter shape, 9 mm length, 7 mm width, and depth here to estimate carats and grams.',
  },
  {
    question: 'How many grams is one carat?',
    answer: 'Exactly 0.2 grams (200 milligrams). Grams = carats × 0.2.',
  },
  {
    question: 'Is estimated weight the same as a lab weigh-in?',
    answer:
      'No. This tool uses trade volumetric formulas. Laboratory or scale weight can differ because of cut proportions, girdle, and density variations.',
  },
];
