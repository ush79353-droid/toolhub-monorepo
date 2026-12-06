import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const ALZ_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is This Lookup?' },
  { id: 'stages', label: 'GDS Stages' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const ALZ_FAQS = [
  {
    question: 'How are the ranges determined?',
    answer:
      'They are educational Global Deterioration Scale (GDS) stage-duration and life-expectancy ranges matching the reference calculator table. They are not outputs of a patient-specific survival model.',
  },
  {
    question: 'Why is stage 1 “not applicable”?',
    answer:
      'Stage 1 means no cognitive impairment on the GDS. The reference tool shows duration and life expectancy as not applicable for that selection.',
  },
  {
    question: 'Is this medical advice?',
    answer:
      'No. Individual prognosis depends on many factors. Speak with a qualified clinician about diagnosis, staging, and care planning.',
  },
] as const;
