import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NEWBORN_BILI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'why', label: 'Why measure hyperbilirubinemia?' },
  { id: 'edition', label: 'Which guideline edition is this?' },
  { id: 'how', label: 'How to use this calculator' },
  { id: 'bili-faq', label: 'FAQs' },
];

export const NEWBORN_BILI_FAQS: readonly FAQItem[] = [
  {
    question: 'Is this the 2022 AAP guideline?',
    answer:
      'No. This tool implements historical AAP 2004 Figs 3–4 via the open Biligram digitization. AAP 2022 uses different week-specific curves and must not be mixed silently.',
  },
  {
    question: 'Why might 45 h show ~14.78 instead of Omni’s 14.61?',
    answer:
      'Both are digitizations of the same 2004 approximation curves. Biligram 12-hour knots interpolate to ~14.78 / ~21.78 mg/dL; Omni’s pictured 14.61 / 21.66 differ by <0.2 mg/dL.',
  },
];
