import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const METABOLIC_SYNDROME_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What is metabolic syndrome?' },
  { id: 'criteria', label: 'ATP III / AHA criteria' },
  { id: 'how-to', label: 'How to use this tool' },
  { id: 'faq', label: 'FAQ' },
];

export const METABOLIC_SYNDROME_FAQS = [
  {
    question: 'How many criteria define metabolic syndrome?',
    answer:
      'Under the harmonized NCEP ATP III / AHA–NHLBI screening definition, meeting three or more of the five listed risk factors qualifies. This tool counts checked factors only — it does not replace fasting labs, waist measurement, or clinical judgment.',
  },
  {
    question: 'Do blood-pressure medicines count?',
    answer:
      'Yes. Consensus criteria treat pharmacologic therapy for an abnormality the same as an untreated abnormal value when the factor is already being treated. Check the box if you meet the numeric cutoff or take relevant medication.',
  },
  {
    question: 'Why are waist cutoffs different for men and women?',
    answer:
      'U.S. ATP III teaching cutoffs use >40 inches (>101 cm) for men and >35 inches (>88 cm) for women. Ethnic-specific cutoffs exist in other guidelines; this worksheet uses the U.S. harmonized screening values cited in the article copy.',
  },
] as const;