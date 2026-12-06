import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MORSE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the Morse Fall Scale?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Interpretation' },
  { id: 'faq', label: 'FAQ' },
];

export const MORSE_FAQS = [
  {
    question: 'What is the Morse Fall Scale score range?',
    answer:
      'Totals run from 0 to 125. Six scored items cover fall history, secondary diagnosis, ambulatory aid, IV therapy, gait, and mental status.',
  },
  {
    question: 'What risk bands does this calculator use?',
    answer:
      'Educational bands follow common AHRQ teaching cutoffs: 0–24 low, 25–45 medium (moderate), and scores above 45 high. Facilities may adopt different thresholds — confirm with local protocol.',
  },
  {
    question: 'Does this tool replace clinical fall-risk assessment?',
    answer:
      'No. It is a structured screening aid for trained staff. Observe the patient, document per policy, and follow facility fall-prevention protocols.',
  },
] as const;
