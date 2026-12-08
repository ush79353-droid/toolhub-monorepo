import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const COLLEGE_GPA_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'cgpa-what', label: 'What is GPA?' },
  { id: 'cgpa-scale', label: 'College GPA scale (4.0 GPA scale)' },
  {
    id: 'cgpa-formula',
    label: 'How to calculate college GPA? College GPA formula',
  },
  {
    id: 'cgpa-cumulative',
    label: 'Use our tool as a college cumulative GPA calculator',
  },
  { id: 'cgpa-average', label: 'Average college GPA' },
  { id: 'cgpa-good', label: 'What is a good GPA in college?' },
];

export const COLLEGE_GPA_FAQS: readonly FAQItem[] = [];
