import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const CDAI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is CDAI?' },
  { id: 'formula', label: 'Formula' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const CDAI_FAQS = [
  {
    question: 'How is the CDAI calculated?',
    answer:
      'Eight weighted components: 7-day liquid stools ×2; average abdominal pain (0–3) ×5; average well-being (0–4) ×7; complication count ×20; antidiarrheal use ×30; abdominal mass code (0/2/5) ×10; hematocrit deficit ×6; and percent weight deviation from ideal. This UI uses one average rating for pain/well-being (screenshot convention).',
  },
  {
    question: 'What do CDAI ranges mean?',
    answer:
      '<150 remission; 150–450 active disease; >450 severe disease. A decrease >70 points over time is often described as clinical response.',
  },
  {
    question: 'Does CDAI diagnose Crohn’s disease?',
    answer:
      'No. It is an activity index for people already evaluated for Crohn’s disease and must be interpreted by a clinician.',
  },
] as const;
