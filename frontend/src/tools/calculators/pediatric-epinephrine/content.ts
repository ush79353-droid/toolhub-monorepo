import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const PEDIATRIC_EPI_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What This Tool Covers' },
  { id: 'sources', label: 'Verified Sources' },
  { id: 'concentrations', label: '1:1,000 vs 1:10,000' },
  { id: 'limits', label: 'Limits' },
  { id: 'faq', label: 'FAQ' },
];

export const PEDIATRIC_EPI_FAQS = [
  {
    question: 'Why is IV/IO max 1 mg here when some calculators show 0.5 mg?',
    answer:
      'The AHA/AAP PALS 2025 Pediatric Cardiac Arrest Algorithm lists epinephrine 0.01 mg/kg IV/IO with a maximum dose of 1 mg. This tool follows that official algorithm rather than conflicting consumer-site maxima.',
  },
  {
    question: 'Are anaphylaxis and cardiac-arrest doses the same?',
    answer:
      'Both often use 0.01 mg/kg, but concentration, route, and maxima differ. Arrest IV/IO uses 0.1 mg/mL (1:10,000) with max 1 mg. Anaphylaxis IM uses 1 mg/mL (1:1,000) with a pediatric educational max of 0.3 mg per AAAAI 2023.',
  },
  {
    question: 'Is this an emergency protocol?',
    answer:
      'No. It is an educational volume worksheet. Use current institutional cards and live clinical judgment for emergencies.',
  },
] as const;
