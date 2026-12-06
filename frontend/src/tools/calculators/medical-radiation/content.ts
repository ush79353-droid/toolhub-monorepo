import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const MEDICAL_RADIATION_TOC: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is Medical Radiation?' },
  { id: 'formula', label: 'Formulas and References' },
  { id: 'dose-table', label: 'Typical Effective Doses' },
  { id: 'faq', label: 'FAQ' },
];

export const MEDICAL_RADIATION_FAQS = [
  {
    question: 'How is total effective dose calculated?',
    answer:
      'Multiply the typical effective dose for one exam (mSv) by the number of identical exams: Total = dose per exam × count. Comparisons express that total as a percentage of a 6.2 mSv/year US average and 3.1 mSv/year natural background reference.',
  },
  {
    question: 'Where do the dose values come from?',
    answer:
      'Preset doses follow the xrayrisk.com catalog cited by Omni Calculator’s Medical Radiation tool — population averages that vary with protocol, equipment, and patient size.',
  },
  {
    question: 'Should I avoid imaging because of these numbers?',
    answer:
      'No. These are teaching averages, not individualized risk predictions. Medically indicated imaging follows ALARA (as low as reasonably achievable). Discuss benefits and risks with your clinician.',
  },
] as const;