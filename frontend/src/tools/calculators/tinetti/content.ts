import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const TINETTI_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is POMA?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Fall risk bands' },
  { id: 'faq', label: 'FAQ' },
];

export const TINETTI_FAQS = [
  {
    question: 'Who should complete the Tinetti assessment?',
    answer:
      'A clinician or therapist trained in POMA should observe the patient performing standardized balance and gait tasks. This worksheet only sums scores you enter — it does not replace an in-person exam.',
  },
  {
    question: 'Why start with no items selected?',
    answer:
      'Preselected answers would fabricate a clinical result. Choose each radio option only after you have observed the corresponding task.',
  },
  {
    question: 'Are my selections saved in the URL?',
    answer:
      'No. Item scores stay in your browser for this session. Share copies only the page URL and an optional summary total without your observations.',
  },
] as const;