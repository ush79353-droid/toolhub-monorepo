import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const SB_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is STOP-Bang?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'faq', label: 'FAQ' },
];

export const SB_FAQS = [
  {
    question: 'What does my STOP-Bang score mean?',
    answer:
      'For the general population: 0–2 low risk, 3–4 intermediate, 5–8 high. Additional high-risk rules apply when ≥2 STOP items combine with male sex, BMI > 35, or large neck. Screening only — not a diagnosis.',
  },
  {
    question: 'What neck size counts?',
    answer:
      'The official STOP-Bang item is a shirt collar 16 inches / 40 cm or larger (around the Adam’s apple).',
  },
] as const;
