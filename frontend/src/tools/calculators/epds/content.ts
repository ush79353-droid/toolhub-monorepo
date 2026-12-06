import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const EPDS_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the EPDS?' },
  { id: 'scoring', label: 'Scoring' },
  { id: 'interpretation', label: 'Cut-offs & safety' },
  { id: 'faq', label: 'FAQ' },
];

export const EPDS_FAQS = [
  {
    question: 'What is the Edinburgh Postnatal Depression Scale?',
    answer:
      'The EPDS is a 10-item questionnaire designed to screen for postnatal depression. It asks how you have felt during the past seven days. It estimates risk and severity of depressive symptoms; it does not diagnose depression.',
  },
  {
    question: 'What EPDS score suggests further assessment?',
    answer:
      'A total of 13 or more is widely used to suggest probable depression and the need for clinical follow-up (Cox et al., 1987). Scores of 10–12 may indicate possible depression. Some programs use slightly different thresholds; always follow local clinical guidance.',
  },
  {
    question: 'Why does item 10 matter even if my total score is low?',
    answer:
      'Item 10 asks about thoughts of self-harm. Any answer other than “Never” should prompt urgent discussion with a clinician or crisis services, regardless of the total score. This tool cannot assess suicide risk.',
  },
  {
    question: 'Are my answers saved or shared in the link?',
    answer:
      'No. Responses stay in your browser for this session. Share and copy actions include only the page URL and, after completion, a summary total without your item-level answers.',
  },
] as const;