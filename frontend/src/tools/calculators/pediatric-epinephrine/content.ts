import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_EPI_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'how', label: 'How Dosing Works' },
  { id: 'routes', label: 'Routes and Maxima' },
  { id: 'concentrations', label: '1:1,000 vs 1:10,000' },
  { id: 'faq', label: 'FAQ' },
];

export const PEDIATRIC_EPI_FAQS = [
  {
    question: 'What IV dose does this tool use for infants and children?',
    answer:
      '0.01 mg/kg using a 1:10,000 (0.1 mg/mL) solution, with a 1 mg single-dose ceiling aligned to AHA PALS cardiac-arrest teaching summaries.',
  },
  {
    question: 'Why is the ET maximum 2.5 mg instead of 10 mg?',
    answer:
      'AHA PALS materials cite an endotracheal single-dose maximum of 2.5 mg. Omni’s article lists 10 mg; this calculator follows AHA and documents the discrepancy.',
  },
  {
    question: 'Is this for emergency use?',
    answer:
      'No. It is an educational volume worksheet. Live resuscitation and anaphylaxis care must follow current institutional protocols with bedside double-checks.',
  },
] as const;
