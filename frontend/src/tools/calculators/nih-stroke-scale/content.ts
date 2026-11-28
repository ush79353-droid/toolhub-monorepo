import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NIHSS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what', label: 'What is the NIH Stroke Scale?' },
  { id: 'scoring', label: 'How is NIHSS scored?' },
  { id: 'bands', label: 'Severity bands' },
  { id: 'nihss-faq', label: 'FAQs' },
];

export const NIHSS_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the maximum NIHSS?',
    answer:
      'A fully assessable examination totals at most 42. Untestable amputated limbs or intubated dysarthria (UN) are excluded from the sum.',
  },
  {
    question: 'What does a score of 0 mean?',
    answer: 'All scored items at 0 — no stroke symptoms on this scale.',
  },
];
